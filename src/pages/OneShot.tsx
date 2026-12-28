import { useEffect, useRef, useState } from 'react'
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom'
import { loadOneShot, type OneShotDeck } from '../content/oneshot'
import { FORMATS } from '../config/formats'
import Smartboard from '../components/smartboard/Smartboard'
import { hidePreviousExplanation, revealNextExplanation } from '../components/slide/explanationReveal'
import { usePenEngine, type PenSettings, type PenMode } from '../components/smartboard/usePenEngine'
import {
  loadImages,
  saveImages,
  imgKey,
  fileToDataURL,
  compressImageFile,
  mediaNaturalSize,
  type SlideImage,
} from '../components/smartboard/imageStore'
import { IMAGE_MANIFEST } from '../content/imageManifest'
import { uploadImage, deleteImage } from '../lib/api'
import { loadCloudImages, queueCloudPush } from '../components/smartboard/imageCloud'
import Icon from '../components/icons/Icon'
import OneShotDock from '../components/oneshot/OneShotDock'
import './oneshot.css'

const COLORS = ['#facc15', '#38bdf8', '#fb7185', '#34d399', '#ffffff']

/**
 * OneShot deck — the whole chapter in one presentation/recording deck.
 * Responsive (16:9 on wide screens, portrait on mobile); navigate by arrows /
 * keyboard / swipe; annotate with a minimal auto-hiding bottom dock; fullscreen
 * + keyboard shortcuts + idle-fade for clean recording.
 */
function OneShotView({ deck }: { deck: OneShotDeck }) {
  const navigate = useNavigate()
  const [slide, setSlide] = useState(0)
  const [images, setImages] = useState<Record<string, SlideImage>>({})
  const [scale, setScale] = useState(0.5)
  const [portrait, setPortrait] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const [idle, setIdle] = useState(false)
  const [solved, setSolved] = useState(false)

  // pen tools
  const [penOn, setPenOn] = useState(false)
  const [mode, setMode] = useState<PenMode>('pen')
  const [color, setColor] = useState('#facc15')
  const [size] = useState(2)

  // topic jump menu
  const [menuOpen, setMenuOpen] = useState(false)

  const boardRef = useRef<HTMLDivElement>(null)
  const inkRef = useRef<HTMLCanvasElement>(null)
  const laserRef = useRef<HTMLCanvasElement>(null)
  const settings: PenSettings = { mode, color, size }
  const settingsRef = useRef<PenSettings>(settings)
  settingsRef.current = settings
  const engine = usePenEngine(inkRef, laserRef, settingsRef)

  const format = portrait ? FORMATS.portrait : FORMATS.landscape
  const count = deck.slides.length
  const safe = Math.min(slide, Math.max(0, count - 1))
  const active = deck.slides[safe]
  const activeKey = active?.key ?? 'os-intro'

  // topic sections (for the jump menu) — one per `os-sec-*` divider
  const topics = deck.slides
    .map((s, i) => ({ key: s.key, title: s.navTitle, i }))
    .filter((s) => s.key.startsWith('os-sec-'))
  const currentTopic = topics.filter((t) => t.i <= safe).pop()

  useEffect(() => {
    let on = true
    Promise.all([loadImages(), loadCloudImages()])
      .then(([s, cloud]) => { if (on) setImages({ ...IMAGE_MANIFEST, ...cloud, ...s }) })
      .catch(() => {})
    return () => { on = false }
  }, [])

  // Responsive format: portrait on narrow / portrait-orientation screens, else 16:9
  useEffect(() => {
    const pick = () => setPortrait(window.innerWidth < window.innerHeight || window.innerWidth < 760)
    pick()
    window.addEventListener('resize', pick)
    return () => window.removeEventListener('resize', pick)
  }, [])

  // Fit the board into the viewport (near full-screen)
  useEffect(() => {
    const fit = () => {
      const availH = window.innerHeight - 12
      const availW = window.innerWidth - 12
      setScale(Math.min(availH / format.boardH, availW / format.boardW) * 0.96)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [format])

  useEffect(() => { engine.setActiveSlide(activeKey) }, [activeKey, engine])
  useEffect(() => { setSolved(false) }, [activeKey])

  // Track real fullscreen state (Esc / F11 can change it too)
  useEffect(() => {
    const onFs = () => setIsFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  // Idle-fade: hide the chrome after 3s of no input → clean capture
  useEffect(() => {
    let t: number
    const wake = () => {
      setIdle(false)
      window.clearTimeout(t)
      t = window.setTimeout(() => setIdle(true), 3000)
    }
    wake()
    window.addEventListener('mousemove', wake)
    window.addEventListener('pointerdown', wake)
    window.addEventListener('touchstart', wake)
    window.addEventListener('keydown', wake)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('mousemove', wake)
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('touchstart', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [])

  const go = (dir: -1 | 1) => {
    if (dir === 1 && revealNextExplanation(boardRef.current)) return
    setSlide((s) => Math.min(count - 1, Math.max(0, s + dir)))
  }

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen?.()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }

  // ---- pen tool handlers (wired into the dock + shortcuts) ----
  const togglePen = () => {
    if (penOn && mode === 'pen') setPenOn(false)
    else { setMode('pen'); setPenOn(true) }
  }
  const pickEraser = () => { setMode('eraser'); setPenOn(true) }
  const pickColor = (c: string) => { setColor(c); setMode('pen'); setPenOn(true) }

  // Keyboard: nav + shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const target = e.target
      const isEditable = target instanceof HTMLElement && (
        target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      )
      if (e.code === 'Space' && !isEditable && !(target instanceof HTMLButtonElement)) {
        e.preventDefault()
        setSolved((v) => !v)
        return
      }
      if (e.key === 'ArrowRight') { go(1); return }
      if (e.key === 'ArrowLeft') {
        if (!hidePreviousExplanation(boardRef.current)) setSlide((s) => Math.max(0, s - 1))
        return
      }
      if (k === 'p') togglePen()
      else if (k === 'r') setSolved((v) => !v)
      else if (k === 'e') pickEraser()
      else if (k === 'c') engine.clear()
      else if (k === 'f') toggleFull()
      else if (k === 'escape') { if (!document.fullscreenElement) navigate(`/chapter/${deck.chapterId}`) }
      else if (k >= '1' && k <= '5' && COLORS[Number(k) - 1]) pickColor(COLORS[Number(k) - 1])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, penOn, mode, deck.chapterId, navigate, engine])

  // Swipe navigation (only when not drawing — pen off lets touches reach the shell)
  const touchX = useRef<number | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    if (penOn) return
    touchX.current = e.touches[0]?.clientX ?? null
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (penOn || touchX.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  // Topic-sourced slides carry the topic's own image key → image is shared with
  // the topic deck. Divider slides fall back to the one-shot deck key.
  const imgK = active?.imageKey ?? imgKey(deck.id, activeKey)
  const rawImage = images[imgK]
  const currentImage = rawImage && !rawImage.deleted ? rawImage : undefined

  const writeImages = (next: Record<string, SlideImage>) => {
    setImages(next)
    void saveImages(next).catch(() => {})
    queueCloudPush(next)
  }

  const onImageChange = (next: SlideImage) => {
    setImages((prev) => {
      const updated = { ...prev, [imgK]: next }
      void saveImages(updated).catch(() => {})
      queueCloudPush(updated)
      return updated
    })
  }

  const onImageFile = async (file: File) => {
    let src: string
    setUploading(true)
    try {
      const toUpload = await compressImageFile(file)
      src = await uploadImage(toUpload)
    } catch {
      src = await fileToDataURL(file)
    } finally {
      setUploading(false)
    }
    const prevRaw = images[imgK]
    const prev = prevRaw && !prevRaw.deleted ? prevRaw : undefined
    if (prev?.src && prev.src !== src) void deleteImage(prev.src)
    const { w, h } = await mediaNaturalSize(src)
    writeImages({
      ...images,
      [imgK]: {
        src,
        leftPct: prev?.leftPct ?? 22,
        topPct: prev?.topPct ?? 30,
        widthPct: prev?.widthPct ?? 55,
        heightPct: prev?.heightPct ?? Math.min(90, (prev?.widthPct ?? 55) * h * format.boardW / (w * format.boardH)),
        ratioLocked: prev?.ratioLocked ?? true,
        fit: prev?.fit ?? 'contain',
        cropX: prev?.cropX ?? 50,
        cropY: prev?.cropY ?? 50,
        cropZoom: prev?.cropZoom ?? 1,
        cropped: prev?.cropped ?? false,
      },
    })
  }

  const onRemoveImage = () => {
    const existing = images[imgK]
    if (!existing || existing.deleted) return
    if (existing.src) void deleteImage(existing.src)
    const next = { ...images }
    delete next[imgK]
    writeImages(next)
  }

  return (
    <div className={'oneshot-shell' + (idle ? ' os-idle' : '')} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <Link to={`/chapter/${deck.chapterId}`} className="os-icon-btn os-exit" aria-label="Exit one shot" data-tip="Exit (Esc)">
        <Icon name="back" size={18} />
      </Link>
      <button className="os-icon-btn os-full" onClick={toggleFull} aria-label="Toggle fullscreen" data-tip="Fullscreen (F)">
        {isFull ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3" /></svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
        )}
      </button>
      <button className="os-icon-btn os-topics-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Jump to topic" data-tip="Topics" aria-expanded={menuOpen}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>
      </button>
      {menuOpen && (
        <>
          <div className="os-menu-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="os-topics-menu" aria-label="Topics">
            <div className="os-topics-head">Jump to topic</div>
            {topics.map((t) => (
              <button
                key={t.i}
                className={'os-topic-row' + (currentTopic?.i === t.i ? ' current' : '')}
                onClick={() => { setSlide(t.i); setMenuOpen(false) }}
              >
                {t.title}
              </button>
            ))}
          </nav>
        </>
      )}

      <Smartboard
        format={format}
        scale={scale}
        solved={solved}
        onToggleSolved={() => setSolved((v) => !v)}
        safeZoneOn={false}
        boardRef={boardRef}
        inkRef={inkRef}
        laserRef={laserRef}
        slideKey={activeKey}
        inkInteractive={penOn}
        settings={settings}
        image={currentImage}
        imageSlot={active?.imageSlot}
        imageEditing={false}
        cropEditing={false}
        onImageChange={onImageChange}
        uploading={uploading}
      >
        {active?.render()}
      </Smartboard>

      <button className="os-arrow os-prev" onClick={() => go(-1)} disabled={safe === 0} aria-label="Previous slide">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button className="os-arrow os-next" onClick={() => setSlide((s) => Math.min(count - 1, s + 1))} disabled={safe >= count - 1} aria-label="Next slide">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      <div className="os-counter">{safe + 1} / {count}</div>

      <OneShotDock
        penOn={penOn}
        mode={mode}
        color={color}
        hasImage={Boolean(currentImage)}
        onTogglePen={togglePen}
        onEraser={pickEraser}
        onColor={pickColor}
        onUndo={engine.undo}
        onClear={engine.clear}
        onImageFile={onImageFile}
        onRemoveImage={onRemoveImage}
      />
    </div>
  )
}

function OneShotLoading() {
  return (
    <div className="oneshot-shell" role="status" aria-live="polite">
      <div className="os-loading-ring" aria-hidden="true" />
    </div>
  )
}

export default function OneShot() {
  const { chapterId } = useParams()
  const [deck, setDeck] = useState<OneShotDeck | null | undefined>(undefined)

  useEffect(() => {
    let on = true
    setDeck(undefined)
    loadOneShot(chapterId ?? '').then((d) => { if (on) setDeck(d) })
    return () => { on = false }
  }, [chapterId])

  if (deck === undefined) return <OneShotLoading />
  if (deck === null) return <Navigate to="/studio" replace />
  return <OneShotView deck={deck} />
}
