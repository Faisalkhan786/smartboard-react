import type { RefObject } from 'react'
import type { SlideImage } from './imageStore'
import SlideMedia from '../slide/SlideMedia'

interface Props {
  data: SlideImage
  editing?: boolean
  cropEditing?: boolean
  boardRef?: RefObject<HTMLElement>
  onChange?: (next: SlideImage) => void
}

/**
 * A per-slide free-overlay image. Rendered as a positioned box with the SAME
 * Fit/Fill + crop-pan behaviour as slot images, so the toolbar controls are
 * identical on every slide. Position (left/top) + width come from the image
 * data; the box is 16:9 in Fill (crop, X/Y pan) and natural shape in Fit.
 */
export default function ImageLayer({ data }: Props) {
  const fit = data.fit ?? 'contain'
  const media = {
    objectFit: fit,
    objectPosition: `${data.cropX ?? 50}% ${data.cropY ?? 50}%`,
  } as const

  return (
    <div
      className="user-image"
      style={{ left: `${data.leftPct}%`, top: `${data.topPct}%`, width: `${data.widthPct}%` }}
    >
      <div className={'uimg-box' + (fit === 'contain' ? ' fit' : '')}>
        <SlideMedia
          className={'uimg-media' + (fit === 'contain' ? ' fit' : '')}
          src={data.src}
          style={media}
        />
      </div>
    </div>
  )
}
