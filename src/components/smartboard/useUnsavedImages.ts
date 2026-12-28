import { useCallback, useEffect, useState } from 'react'
import { loadImages, saveImages, IMAGES_CHANGED_EVENT, type SlideImage } from './imageStore'
import { exportImagesToRepo, deckFileFor } from './exportImages'
import { IMAGE_MANIFEST } from '../../content/imageManifest'

/** Everything about an image except where its bytes live (data: vs /decks/). */
function placement(img: SlideImage): string {
  const { src: _src, ...rest } = img
  return JSON.stringify(rest)
}

/** A data: URL's raw bytes (to compare against a committed /decks/ file). */
function dataUrlBytes(dataUrl: string): Uint8Array {
  const bin = atob(dataUrl.slice(dataUrl.indexOf(',') + 1))
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes
}

/**
 * Is a local data: image byte-identical to the committed /decks/ file? If so the
 * local copy is just a leftover (e.g. the SAME image already saved from another
 * browser) — NOT real unsaved work. Only compares same-origin /decks/ paths;
 * anything else (e.g. an S3 URL) is treated conservatively (returns false).
 */
async function bytesAlreadyInRepo(dataUrl: string, committedSrc: string): Promise<boolean> {
  if (!committedSrc.startsWith('/decks/')) return false
  try {
    const local = dataUrlBytes(dataUrl)
    const res = await fetch(committedSrc)
    if (!res.ok) return false
    const repo = new Uint8Array(await res.arrayBuffer())
    if (local.length !== repo.length) return false
    for (let i = 0; i < local.length; i++) if (local[i] !== repo[i]) return false
    return true
  } catch {
    return false
  }
}

/** Is this one slide's image unsaved relative to the committed repo manifest? */
async function isUnsaved(key: string, local: SlideImage): Promise<boolean> {
  const committed = IMAGE_MANIFEST[key]
  if (local.deleted) return Boolean(committed) // deletion of a committed image, not yet saved
  if (/^https?:/.test(local.src)) return false // cloud-hosted (S3) — already persistent
  if (!committed) return true // never committed
  if (local.src.startsWith('data:')) {
    // Raw bytes held locally. Unsaved UNLESS they're byte-identical to the
    // committed /decks/ file AND placed the same — i.e. a redundant copy of an
    // image another browser already saved (the parallel-browser case).
    if (placement(local) !== placement(committed)) return true // moved/cropped since save
    return !(await bytesAlreadyInRepo(local.src, committed.src))
  }
  return placement(local) !== placement(committed) // /decks/ src → only moved/cropped counts
}

/**
 * How many centre images are not yet committed to the repo?
 *
 * "unsaved" = a local (IndexedDB) image with no committed manifest entry (a
 * fresh upload), raw `data:` bytes the repo doesn't already have (a new or
 * replaced image), or a placement/crop that differs from the committed one.
 * A data: copy whose bytes already match the committed /decks/ file is treated
 * as saved — so a leftover copy from another browser no longer shows a false
 * "unsaved" count after the real author has saved + committed.
 */
async function countUnsaved(store: Record<string, SlideImage>): Promise<number> {
  const flags = await Promise.all(
    Object.entries(store).map(([key, local]) => isUnsaved(key, local)),
  )
  return flags.filter(Boolean).length
}

/** Shared across Home, Chapter and the deck toolbar — stays in sync via an event. */
export function useUnsavedImages() {
  const [count, setCount] = useState(0)
  const [saving, setSaving] = useState(false)

  const refresh = useCallback(async () => {
    try {
      setCount(await countUnsaved(await loadImages()))
    } catch {
      /* ignore — storage unavailable */
    }
  }, [])

  useEffect(() => {
    refresh()
    const onEvt = () => refresh()
    window.addEventListener(IMAGES_CHANGED_EVENT, onEvt)
    window.addEventListener('focus', onEvt)
    return () => {
      window.removeEventListener(IMAGES_CHANGED_EVENT, onEvt)
      window.removeEventListener('focus', onEvt)
    }
  }, [refresh])

  const saveNow = useCallback(async () => {
    if (saving) return
    setSaving(true)
    try {
      const store = await loadImages()
      const ok = await exportImagesToRepo({ ...IMAGE_MANIFEST, ...store })
      if (ok) {
        // Repo is now the source of truth — rewrite data: URLs to their /decks/
        // paths so the count drops to 0 without discarding anything.
        const rewritten: Record<string, SlideImage> = {}
        for (const [k, v] of Object.entries(store)) {
          if (v.deleted) continue // deletion committed on the server → drop the tombstone
          rewritten[k] = v.src.startsWith('data:') ? { ...v, src: `/decks/${deckFileFor(k, v.src)}` } : v
        }
        await saveImages(rewritten) // dispatches the change event → refresh
      }
    } finally {
      setSaving(false)
      refresh()
    }
  }, [saving, refresh])

  return { count, saving, saveNow }
}
