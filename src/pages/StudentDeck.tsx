import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, Navigate, useNavigate } from 'react-router-dom'
import { loadTopic } from '../content/topics'
import type { Topic } from '../content/types'
import { FORMATS } from '../config/formats'
import Smartboard from '../components/smartboard/Smartboard'
import { hidePreviousExplanation, revealNextExplanation } from '../components/slide/explanationReveal'
import { loadImages, imgKey, type SlideImage } from '../components/smartboard/imageStore'
import { loadCloudImages } from '../components/smartboard/imageCloud'
import { IMAGE_MANIFEST } from '../content/imageManifest'
import { staticKey } from '../components/smartboard/deckStore'
import type { PenSettings } from '../components/smartboard/usePenEngine'
import './student-deck.css'

// Students don't annotate — a dummy settings object just satisfies Smartboard.
const VIEW_SETTINGS: PenSettings = { mode: 'pen', color: '#facc15', size: 2 }

/**
 * Student deck — a clean, VIEW-ONLY, responsive reader of a topic's slides.
 * No pen / format toggle / slides panel / export. Just read, navigate and
 * reveal solutions. Slides are keyed the same as the authoring deck, so any
 * uploaded images show here too. The Studio deck is untouched.
 */
function StudentDeckView({ topic }: { topic: Topic }) {
  const navigate = useNavigate()
  const [slide, setSlide] = useState(0)
  const [images, setImages] = useState<Record<string, SlideImage>>({})
  const [scale, setScale] = useState(0.5)
  const [portrait, setPortrait] = useState(true)
  const [solved, setSolved] = useState(false)

  const boardRef = useRef<HTMLDivElement>(null)
  const inkRef = useRef<HTMLCanvasElement>(null)
  const laserRef = useRef<HTMLCanvasElement>(null)

  const slides = useMemo(
    () => topic.slides.map((sd, i) => ({ sd, key: staticKey(i) })).filter(({ sd }) => !sd.hidden),
    [topic],
  )
  const count = slides.length
  const safe = Math.min(slide, Math.max(0, count - 1))
  const active = slides[safe]
  const activeKey = active?.key ?? staticKey(0)
  const format = portrait ? FORMATS.portrait : FORMATS.landscape

  useEffect(() => {
    let on = true
    // students have no local uploads → cloud (content.json) is what makes teacher uploads show
    Promise.all([loadImages(), loadCloudImages()])
      .then(([s, cloud]) => { if (on) setImages({ ...IMAGE_MANIFEST, ...cloud, ...s }) })
      .catch(() => {})
    return () => { on = false }
  }, [])

  // Responsive: portrait on narrow / portrait-orientation, else 16:9
  useEffect(() => {
    const pick = () => setPortrait(window.innerWidth < window.innerHeight || window.innerWidth < 760)
    pick()
    window.addEventListener('resize', pick)
    return () => window.removeEventListener('resize', pick)
  }, [])

  // Fit the board (below the 54px top bar)
  useEffect(() => {
    const fit = () => {
      const availH = window.innerHeight - 66
      const availW = window.innerWidth - 12
      setScale(Math.min(availH / format.boardH, availW / format.boardW) * 0.97)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [format])

  // Reset the reveal when the slide changes
  useEffect(() => { setSolved(false) }, [activeKey])

  const go = (dir: -1 | 1) => {
    if (dir === 1 && revealNextExplanation(boardRef.current)) return
    setSlide((s) => Math.min(count - 1, Math.max(0, s + dir)))
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft' && !hidePreviousExplanation(boardRef.current)) setSlide((s) => Math.max(0, s - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [count])

  // Swipe navigation
  const touchX = useRef<number | null>(null)
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0]?.clientX ?? null }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  const imgK = imgKey(topic.id, activeKey)
  const rawImage = images[imgK]
  const currentImage = rawImage && !rawImage.deleted ? rawImage : undefined

  return (
    <div className="sd-shell" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="sd-top">
        <button className="sd-back" onClick={() => navigate(-1)} aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          <span>Back</span>
        </button>
        <div className="sd-title">{topic.title}</div>
        <div className="sd-count">{safe + 1} / {count}</div>
      </header>

      <div className="sd-stage">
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
          inkInteractive={false}
          settings={VIEW_SETTINGS}
          image={currentImage}
          imageSlot={active?.sd.imageSlot}
          imageEditing={false}
          cropEditing={false}
          onImageChange={() => {}}
        >
          {active?.sd.render()}
        </Smartboard>
      </div>

      <button className="sd-arrow sd-prev" onClick={() => go(-1)} disabled={safe === 0} aria-label="Previous slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button className="sd-arrow sd-next" onClick={() => setSlide((s) => Math.min(count - 1, s + 1))} disabled={safe >= count - 1} aria-label="Next slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      <button className="sd-reveal" onClick={() => setSolved((v) => !v)}>
        ✨ {solved ? 'Hide' : 'Reveal'} Solution
      </button>
    </div>
  )
}

function StudentDeckLoading() {
  return (
    <div className="sd-shell sd-loading" role="status" aria-live="polite">
      <div className="sd-loading-ring" aria-hidden="true" />
    </div>
  )
}

export default function StudentDeck() {
  const { topicId } = useParams()
  const [topic, setTopic] = useState<Topic | null | undefined>(undefined)

  useEffect(() => {
    let on = true
    setTopic(undefined)
    loadTopic(topicId).then((t) => { if (on) setTopic(t) })
    return () => { on = false }
  }, [topicId])

  if (topic === undefined) return <StudentDeckLoading />
  if (topic === null) return <Navigate to="/learn" replace />
  return <StudentDeckView topic={topic} />
}
