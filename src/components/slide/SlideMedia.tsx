import type { CSSProperties } from 'react'

/** Converted GIFs come back as .mp4; stills stay images. */
export function isVideoSrc(src: string): boolean {
  return /\.(mp4|webm|mov)(\?|#|$)/i.test(src)
}

interface Props {
  src: string
  className?: string
  style?: CSSProperties
  /** fires with natural pixel size once the media loads (for box sizing) */
  onReady?: (w: number, h: number) => void
}

/**
 * Renders an uploaded media src — a looping muted <video> for converted GIFs
 * (.mp4), a plain <img> otherwise. Same className/style apply to both, so the
 * object-fit / crop CSS works either way.
 */
export default function SlideMedia({ src, className, style, onReady }: Props) {
  if (isVideoSrc(src)) {
    return (
      <video
        className={className}
        style={style}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={
          onReady ? (e) => onReady(e.currentTarget.videoWidth, e.currentTarget.videoHeight) : undefined
        }
      />
    )
  }
  return (
    <img
      className={className}
      style={style}
      src={src}
      alt=""
      onLoad={onReady ? (e) => onReady(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight) : undefined}
    />
  )
}
