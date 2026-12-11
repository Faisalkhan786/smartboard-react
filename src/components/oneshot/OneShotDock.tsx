import { useEffect, useRef, useState } from 'react'
import type { PenMode } from '../smartboard/usePenEngine'
import './oneshot-dock.css'

const COLORS = ['#facc15', '#38bdf8', '#fb7185', '#34d399', '#ffffff']

interface Props {
  penOn: boolean
  mode: PenMode
  color: string
  hasImage: boolean
  onTogglePen: () => void
  onEraser: () => void
  onColor: (c: string) => void
  onUndo: () => void
  onClear: () => void
  onImageFile: (file: File) => void
  onRemoveImage: () => void
}

/**
 * Minimal recording toolbar: a slim handle at bottom-centre that slides up into a
 * dock with only pencil · colours · eraser · undo · clear · image add/delete.
 * Auto-collapses after a few seconds of no interaction → clean capture.
 */
export default function OneShotDock({
  penOn,
  mode,
  color,
  hasImage,
  onTogglePen,
  onEraser,
  onColor,
  onUndo,
  onClear,
  onImageFile,
  onRemoveImage,
}: Props) {
  const [open, setOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const fileRef = useRef<HTMLInputElement>(null)

  // reset the 5s auto-collapse timer on any interaction
  const bump = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), 5000)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const openDock = () => { setOpen(true); bump() }

  if (!open) {
    return (
      <button className="osd-handle" onClick={openDock} aria-label="Show tools" data-tip="Tools">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </button>
    )
  }

  const act = (fn: () => void) => () => { fn(); bump() }

  return (
    <div className="osd-dock" onPointerDown={bump} onPointerMove={bump} role="toolbar" aria-label="Annotation tools">
      {/* Pencil */}
      <button className={`osd-btn${penOn && mode === 'pen' ? ' on' : ''}`} onClick={act(onTogglePen)} aria-label="Pen" data-tip="Pen">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </button>

      {/* Colours */}
      <div className="osd-colors">
        {COLORS.map((c) => (
          <button
            key={c}
            className={`osd-swatch${color === c && penOn && mode === 'pen' ? ' sel' : ''}`}
            style={{ background: c }}
            onClick={act(() => onColor(c))}
            aria-label={`Colour ${c}`}
          />
        ))}
      </div>

      {/* Eraser */}
      <button className={`osd-btn${mode === 'eraser' && penOn ? ' on' : ''}`} onClick={act(onEraser)} aria-label="Eraser" data-tip="Eraser">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14l6-6 8 8-4 4H8z" /><line x1="3" y1="21" x2="21" y2="21" />
        </svg>
      </button>

      {/* Undo */}
      <button className="osd-btn" onClick={act(onUndo)} aria-label="Undo" data-tip="Undo">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 14 4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 0 10h-4" />
        </svg>
      </button>

      {/* Clear */}
      <button className="osd-btn" onClick={act(onClear)} aria-label="Clear all ink" data-tip="Clear">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M6 6l1 14h10l1-14" />
        </svg>
      </button>

      <span className="osd-sep" />

      {/* Image upload */}
      <button className="osd-btn" onClick={act(() => fileRef.current?.click())} aria-label="Add image" data-tip="Add image">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M21 16l-5-5L5 21" />
        </svg>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*,.gif"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onImageFile(f)
          e.currentTarget.value = ''
          bump()
        }}
      />

      {/* Image delete */}
      <button className="osd-btn osd-danger" onClick={act(onRemoveImage)} disabled={!hasImage} aria-label="Delete image" data-tip="Delete image">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 8l8 8M16 8l-8 8" />
        </svg>
      </button>

      <span className="osd-sep" />

      {/* Collapse */}
      <button className="osd-btn osd-collapse" onClick={() => setOpen(false)} aria-label="Hide tools" data-tip="Hide">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  )
}
