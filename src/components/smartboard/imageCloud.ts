import { getContent, putContent } from '../../lib/api'
import type { SlideImage } from './imageStore'

/**
 * Cross-device image metadata sync.
 *
 * The image FILE already lives on S3 (public URL). The METADATA (which slide,
 * placement, which URL) used to live only in the uploader's IndexedDB — so other
 * devices (students) never saw it. These helpers mirror that metadata into the
 * backend `content.json` so EVERY device can read it.
 */

// Only push once we've successfully read the current cloud state — prevents a
// failed read (backend down) from later wiping content.json on a push.
let cloudReady = false

/** Read the shared image map from content.json. Never throws → {} on failure. */
export async function loadCloudImages(): Promise<Record<string, SlideImage>> {
  try {
    const content = await getContent<{ images?: Record<string, SlideImage> }>()
    cloudReady = true
    return content?.images ?? {}
  } catch {
    cloudReady = false
    return {}
  }
}

/** Push the S3-hosted images to content.json (keeps any other content keys intact). */
export async function pushCloudImages(images: Record<string, SlideImage>): Promise<void> {
  if (!cloudReady) return
  // Share only cloud (S3 http) images — never local data: fallbacks or repo assets.
  const shareable: Record<string, SlideImage> = {}
  for (const [k, v] of Object.entries(images)) {
    if (!v) continue
    if (typeof v.src === 'string' && /^https?:\/\//.test(v.src)) shareable[k] = v
  }
  try {
    let content: Record<string, unknown> = {}
    try {
      content = (await getContent<Record<string, unknown>>()) ?? {}
    } catch {
      content = {}
    }
    content.images = shareable
    await putContent(content)
  } catch {
    /* best-effort — a down/offline backend must not break authoring */
  }
}

let pushTimer: number | undefined
/** Debounced push — coalesces rapid edits (crop/drag/upload) into one write. */
export function queueCloudPush(images: Record<string, SlideImage>): void {
  window.clearTimeout(pushTimer)
  pushTimer = window.setTimeout(() => void pushCloudImages(images), 1200)
}
