# Slide Templates — catalog

Single source for slide **layouts**. Every content slide is built from one of
these templates (in `src/components/slide/templates.tsx`); slides supply only
content, never raw layout. This catalog is the reference for authoring new slides
today and for the future SaaS / AI layer (where a slide becomes
`{ template, content }` data and AI fills the content).

> **Rule: no ad-hoc / custom slide layouts.** Every slide uses a template. If a
> slide doesn't fit any template, add a new template here — don't hand-roll a
> one-off.

## Templates (all live — every slide uses one)

### `SplitSlide` — generic two-column
Outer layout every two-column slide shares: `Header → SlideSplit(SplitMain |
SplitAside) → Footnote`. Props: `kicker, title, part, main, aside, footnote?`.
Used when the left/top column is **not** a plain diagram box (formula card,
write-pad, worked example, numerical).

### `DiagramSlide` — diagram + explanation  ⭐ most common
Composes `SplitSlide`; main column is a `DiagramCard` (16:9 image/diagram box).
Props: `kicker, title, part, diagram?, caption?, diagramStyle?, children (aside),
footnote?`. For "diagram/photo + explanation" slides.

### `FullStackSlide` — full-width vertical stack
`Header → {children stack} → Footnote`. Props: `kicker, title, part, children,
footnote?`. For non-two-column slides: comparison grids (`CompareGrid`), class
lists (`ClassGrid`), stacked cards.

### `HeroSplitSlide` — hero above a split
`Header → {hero} → SlideSplit(main | aside) → Footnote`. Props: `kicker, title,
part, hero, main, aside, footnote?`. For slides that lead with a full-width intro
line above the diagram/explanation split.

### `PracticeMarker` (primitive) — section / practice divider
Already a single reusable component (in `primitives.tsx`). Used as-is for
"— Practice Time —" style slides. Effectively the practice template.

## Slide type → template (100% coverage)

| Slide type | Template |
|---|---|
| Diagram + explanation | **DiagramSlide** |
| Formula / derivation | **SplitSlide** (main = `FormulaCard` / `WritePad`) |
| Worked example / numerical | **SplitSlide** (main = `FormulaCard`, aside = `WorkedExample` + `RevealPad`) |
| Comparison grid / class list / stacked cards | **FullStackSlide** |
| Intro line above a split | **HeroSplitSlide** |
| Practice / section marker | **PracticeMarker** |

Every one of the 61 slides across all 11 topics now maps to a template above —
no custom layouts remain.

## For the future SaaS / AI layer
When slides move from code → data, each becomes `{ template: <name>, content: {…} }`.
The template names above are the vocabulary; AI picks a template and fills its
content fields. New templates (added here first) expand what AI can generate.
