import { useEffect, useMemo, useRef, type RefObject, type MutableRefObject } from 'react'

export type PenMode = 'pen' | 'highlighter' | 'laser' | 'eraser'

export interface PenSettings {
  mode: PenMode
  color: string
  size: number
}

interface Pt {
  x: number
  y: number
  pressure: number
  time: number
}
interface Stroke {
  mode: PenMode
  color: string
  size: number
  points: Pt[]
}

export interface PenEngine {
  undo: () => void
  clear: () => void
  setActiveSlide: (key: string) => void
}

/**
 * Canvas ink engine — calligraphy pen, highlighter, laser, eraser.
 * Ported from the vanilla smartboard; strokes are kept per slide KEY
 * (stable string), so inserting/deleting slides never shifts another
 * slide's ink.
 */
export function usePenEngine(
  inkRef: RefObject<HTMLCanvasElement>,
  laserRef: RefObject<HTMLCanvasElement>,
  settingsRef: MutableRefObject<PenSettings>,
): PenEngine {
  const strokes = useRef<Record<string, Stroke[]>>({})
  const activeSlide = useRef<string>('s0')
  const drawing = useRef(false)
  const activeStroke = useRef<Stroke | null>(null)
  const laserPoints = useRef<Pt[]>([])
  const engineRef = useRef<PenEngine | null>(null)

  useEffect(() => {
    const ink = inkRef.current
    const laser = laserRef.current
    if (!ink || !laser) return
    const inkCtx = ink.getContext('2d')!
    const laserCtx = laser.getContext('2d')!
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2.5)
    const inkLogicalWidth = ink.clientWidth || ink.width
    const inkLogicalHeight = ink.clientHeight || ink.height
    const laserLogicalWidth = laser.clientWidth || laser.width
    const laserLogicalHeight = laser.clientHeight || laser.height
    ink.width = Math.round(inkLogicalWidth * pixelRatio)
    ink.height = Math.round(inkLogicalHeight * pixelRatio)
    laser.width = Math.round(laserLogicalWidth * pixelRatio)
    laser.height = Math.round(laserLogicalHeight * pixelRatio)
    inkCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    laserCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    inkCtx.imageSmoothingEnabled = true
    laserCtx.imageSmoothingEnabled = true

    const slideBucket = (k: string) => (strokes.current[k] ??= [])

    function coords(e: PointerEvent): Pt {
      const r = ink!.getBoundingClientRect()
      return {
        x: (e.clientX - r.left) * (inkLogicalWidth / r.width),
        y: (e.clientY - r.top) * (inkLogicalHeight / r.height),
        pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5,
        time: performance.now(),
      }
    }

    function drawSmoothPath(ctx: CanvasRenderingContext2D, pts: Pt[]) {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length - 2; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2
        const yc = (pts[i].y + pts[i + 1].y) / 2
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc)
      }
      if (pts.length > 2) {
        const n = pts.length
        ctx.quadraticCurveTo(pts[n - 2].x, pts[n - 2].y, pts[n - 1].x, pts[n - 1].y)
      } else if (pts.length === 2) {
        ctx.lineTo(pts[1].x, pts[1].y)
      }
    }

    function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
      const pts = stroke.points
      if (pts.length === 0) return
      ctx.save()
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      if (stroke.mode === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.lineWidth = stroke.size
        drawSmoothPath(ctx, pts)
        ctx.stroke()
      } else if (stroke.mode === 'highlighter') {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = stroke.color
        ctx.globalAlpha = 0.28
        ctx.lineWidth = stroke.size
        drawSmoothPath(ctx, pts)
        ctx.stroke()
      } else {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = stroke.color
        ctx.fillStyle = stroke.color
        ctx.globalAlpha = 1
        if (pts.length < 3) {
          ctx.beginPath()
          ctx.arc(pts[0].x, pts[0].y, stroke.size * 0.45, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.lineWidth = stroke.size * 0.88
          drawSmoothPath(ctx, pts)
          ctx.stroke()
        }
      }
      ctx.restore()
    }

    function renderAll() {
      inkCtx.clearRect(0, 0, inkLogicalWidth, inkLogicalHeight)
      slideBucket(activeSlide.current).forEach((s) => drawStroke(inkCtx, s))
    }

    function onDown(e: PointerEvent) {
      ink!.setPointerCapture(e.pointerId)
      drawing.current = true
      const pt = coords(e)
      const s = settingsRef.current
      if (s.mode === 'laser') {
        laserPoints.current.push(pt)
        return
      }
      activeStroke.current = {
        mode: s.mode,
        color: s.color,
        size:
          s.mode === 'eraser'
            ? s.size * 6.5
            : s.mode === 'highlighter'
              ? s.size * 5
              : s.size,
        points: [pt],
      }
    }

    function onMove(e: PointerEvent) {
      if (!drawing.current) return
      const samples = e.getCoalescedEvents?.() ?? [e]
      if (settingsRef.current.mode === 'laser') {
        laserPoints.current.push(...samples.map(coords))
        return
      }
      if (activeStroke.current) {
        activeStroke.current.points.push(...samples.map(coords))
        renderAll()
        drawStroke(inkCtx, activeStroke.current)
      }
    }

    function onUp() {
      if (!drawing.current) return
      drawing.current = false
      if (activeStroke.current && activeStroke.current.points.length > 0) {
        slideBucket(activeSlide.current).push(activeStroke.current)
        activeStroke.current = null
        renderAll()
      }
    }

    let raf = 0
    function animateLaser() {
      laserCtx.clearRect(0, 0, laserLogicalWidth, laserLogicalHeight)
      const now = performance.now()
      laserPoints.current = laserPoints.current.filter((p) => now - p.time < 420)
      const lp = laserPoints.current
      if (lp.length > 1) {
        laserCtx.save()
        laserCtx.lineCap = 'round'
        laserCtx.lineJoin = 'round'
        for (let i = 1; i < lp.length; i++) {
          const age = (now - lp[i].time) / 420
          laserCtx.beginPath()
          laserCtx.moveTo(lp[i - 1].x, lp[i - 1].y)
          laserCtx.lineTo(lp[i].x, lp[i].y)
          laserCtx.strokeStyle = `rgba(255, 30, 86, ${1 - age})`
          laserCtx.lineWidth = 6 * (1 - age * 0.5)
          laserCtx.shadowColor = '#ff1e56'
          laserCtx.shadowBlur = 14
          laserCtx.stroke()
        }
        laserCtx.restore()
      }
      raf = requestAnimationFrame(animateLaser)
    }
    raf = requestAnimationFrame(animateLaser)

    ink.addEventListener('pointerdown', onDown)
    ink.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    engineRef.current = {
      undo: () => {
        slideBucket(activeSlide.current).pop()
        renderAll()
      },
      clear: () => {
        strokes.current[activeSlide.current] = []
        renderAll()
      },
      setActiveSlide: (key: string) => {
        activeSlide.current = key
        renderAll()
      },
    }

    return () => {
      cancelAnimationFrame(raf)
      ink.removeEventListener('pointerdown', onDown)
      ink.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Stable API object so effects depending on it don't re-run every render.
  return useMemo<PenEngine>(
    () => ({
      undo: () => engineRef.current?.undo(),
      clear: () => engineRef.current?.clear(),
      setActiveSlide: (key: string) => engineRef.current?.setActiveSlide(key),
    }),
    [],
  )
}
