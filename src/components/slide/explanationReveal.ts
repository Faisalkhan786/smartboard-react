const REVEAL_BOXES = '.split-aside [data-explanation-reveal]'

/** Keep every explanation box in its authored position and show only the first initially. */
export function resetExplanationReveal(board: HTMLElement | null) {
  const slide = board?.querySelector('.slide.active')
  if (!slide) return
  const boxes = slide.querySelectorAll<HTMLElement>(REVEAL_BOXES)
  boxes.forEach((box, index) => {
    box.dataset.explanationVisible = index === 0 ? 'true' : 'false'
    box.setAttribute('aria-hidden', index === 0 ? 'false' : 'true')
  })
}

/** Reveal the next explanation box; return false when the slide has no more steps. */
export function revealNextExplanation(board: HTMLElement | null): boolean {
  const slide = board?.querySelector('.slide.active')
  if (!slide) return false
  const next = Array.from(slide.querySelectorAll<HTMLElement>(REVEAL_BOXES))
    .find((box) => box.dataset.explanationVisible !== 'true')
  if (!next) return false
  next.dataset.explanationVisible = 'true'
  next.setAttribute('aria-hidden', 'false')
  return true
}

/** Hide the most recently revealed box; keep the first box as the teaching anchor. */
export function hidePreviousExplanation(board: HTMLElement | null): boolean {
  const slide = board?.querySelector('.slide.active')
  if (!slide) return false
  const visible = Array.from(slide.querySelectorAll<HTMLElement>(REVEAL_BOXES))
    .filter((box) => box.dataset.explanationVisible === 'true')
  if (visible.length <= 1) return false
  const previous = visible[visible.length - 1]
  previous.dataset.explanationVisible = 'false'
  previous.setAttribute('aria-hidden', 'true')
  return true
}
