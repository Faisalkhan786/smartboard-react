import { useEffect, useRef, useState } from 'react'
import { FORMATS } from '../config/formats'
import { SlideProvider } from './slide/SlideContext'
import { kineticEnergy } from '../content/topics/kineticEnergy'
import './smartboard/smartboard.css'

/**
 * A real, read-only slide rendered in a scaled 16:9 board — the landing
 * "live preview". Shows the actual Kinetic Energy slide (landscape), so the
 * preview is the real product, not a mockup.
 */
export default function BoardPreview() {
  const f = FORMATS.landscape
  const slide = kineticEnergy.slides[0]
  const wrapRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.4)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const fit = () => setScale(el.clientWidth / f.boardW)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [f.boardW])

  return (
    <div ref={wrapRef} className="board-preview">
      <div
        className="smartboard"
        style={{
          width: f.boardW,
          height: f.boardH,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <div className="slides-root">
          <SlideProvider value={{ solved: false, imageSlot: slide.imageSlot }}>
            <div
              className="slide active landscape"
              style={{
                paddingTop: f.safe.top,
                paddingRight: f.safe.right,
                paddingBottom: f.safe.bottom,
                paddingLeft: f.safe.left,
              }}
            >
              {slide.render()}
            </div>
          </SlideProvider>
        </div>
      </div>
    </div>
  )
}
