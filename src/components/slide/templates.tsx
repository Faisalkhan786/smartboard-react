import type { CSSProperties, ReactNode } from 'react'
import {
  Header,
  SlideSplit,
  SplitMain,
  SplitAside,
  DiagramCard,
  DiagramCaption,
  Footnote,
} from './primitives'

interface SplitSlideProps {
  kicker: string
  title: string
  part: string
  /** left/top column content (diagram, formula card, write-pad, …) */
  main: ReactNode
  /** right/below column content (hero + definitions / takeaway / worked example…) */
  aside: ReactNode
  footnote?: ReactNode
}

/**
 * **SplitSlide** — the outer layout EVERY two-column content slide shares:
 * `Header → SlideSplit(SplitMain | SplitAside) → Footnote`.
 *
 * Single source for that structure. A change here updates every slide built on
 * it. Specific templates (DiagramSlide, formula/numerical) compose this and just
 * decide what goes in `main` / `aside`.
 */
export function SplitSlide({ kicker, title, part, main, aside, footnote }: SplitSlideProps) {
  return (
    <>
      <Header kicker={kicker} title={title} part={part} />
      <SlideSplit>
        <SplitMain>{main}</SplitMain>
        <SplitAside>{aside}</SplitAside>
      </SlideSplit>
      {footnote && <Footnote>{footnote}</Footnote>}
    </>
  )
}

interface DiagramSlideProps {
  kicker: string
  title: string
  part: string
  /** the diagram component / SVG (omit when an uploaded image fills the slot) */
  diagram?: ReactNode
  /** optional caption line under the diagram */
  caption?: ReactNode
  /** optional override for the diagram card (e.g. custom padding) */
  diagramStyle?: CSSProperties
  /** explanation column — Hero + DefinitionStack / TakeawayCard / SectionHead etc. */
  children: ReactNode
  footnote?: ReactNode
}

/**
 * **DiagramSlide** — the dominant template: a diagram box + explanation column.
 * Composes SplitSlide with the main column fixed to a DiagramCard.
 */
export function DiagramSlide({
  kicker,
  title,
  part,
  diagram,
  caption,
  diagramStyle,
  children,
  footnote,
}: DiagramSlideProps) {
  return (
    <SplitSlide
      kicker={kicker}
      title={title}
      part={part}
      main={
        <DiagramCard style={diagramStyle}>
          {diagram}
          {caption && <DiagramCaption>{caption}</DiagramCaption>}
        </DiagramCard>
      }
      aside={children}
      footnote={footnote}
    />
  )
}

interface FullStackSlideProps {
  kicker: string
  title: string
  part: string
  /** full-width vertical stack of content (Hero, SectionHead, cards, …) */
  children: ReactNode
  footnote?: ReactNode
}

/**
 * **FullStackSlide** — Header + a full-width vertical stack + Footnote.
 * For slides that are NOT two-column (comparison grids, class lists, stacked
 * cards). Single source for the `Header → stack → Footnote` shell.
 */
export function FullStackSlide({ kicker, title, part, children, footnote }: FullStackSlideProps) {
  return (
    <>
      <Header kicker={kicker} title={title} part={part} />
      {children}
      {footnote && <Footnote>{footnote}</Footnote>}
    </>
  )
}

interface HeroSplitSlideProps {
  kicker: string
  title: string
  part: string
  /** full-width Hero element shown above the split */
  hero: ReactNode
  main: ReactNode
  aside: ReactNode
  footnote?: ReactNode
}

/**
 * **HeroSplitSlide** — Header + a full-width Hero + a two-column split + Footnote.
 * For slides that lead with an intro line above the diagram/explanation split.
 */
export function HeroSplitSlide({ kicker, title, part, hero, main, aside, footnote }: HeroSplitSlideProps) {
  return (
    <>
      <Header kicker={kicker} title={title} part={part} />
      {hero}
      <SlideSplit>
        <SplitMain>{main}</SplitMain>
        <SplitAside>{aside}</SplitAside>
      </SlideSplit>
      {footnote && <Footnote>{footnote}</Footnote>}
    </>
  )
}
