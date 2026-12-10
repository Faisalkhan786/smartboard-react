import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
  PracticeMarker,
  Dot,
  TakeawayCard,
  FormulaCard,
  Fraction,
  WorkedExample,
  GivenRow,
  Divider,
  Calculation,
  RevealPad,
  DefinitionStack,
  DefinitionCard,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide, SplitSlide } from '../../components/slide/templates'
import { ParallelCircuit } from '../../components/diagrams/diagrams'

export const parallelResistors: Topic = {
  id: 'parallel-resistors',
  chapterId: 'electricity',
  title: 'Resistors in Parallel',
  tagline: 'Same voltage · 1/Rₚ = Σ 1/R',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#2dd4bf',
  slides: [
    {
      navTitle: 'What is Parallel?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="RESISTORS IN PARALLEL"
          part="PART 01"
          diagram={<ParallelCircuit />}
          caption={<><Kw c="cyan">same voltage</Kw><Dot /><Kw c="yellow">current splits</Kw></>}
          footnote="Every resistor is connected across the same two points — so each gets the full voltage"
        >
          <Hero eyebrow="SIDE BY SIDE" compact>
            Resistors connected across the <Kw c="cyan">same two points</Kw> — each on its own branch —
            are connected in <Kw c="yellow">parallel</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SAME VOLTAGE</Kw>}>
              Each resistor gets the <b>same voltage</b> (the full battery voltage).
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">CURRENT SPLITS</Kw>}>
              The total current <b>divides</b> among the branches.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Current Splits',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="CURRENT SPLITS"
          part="PART 02"
          main={
            <FormulaCard note="Total current = sum of branch currents">
              I = I₁ + I₂ + I₃
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="SHARED CURRENT" compact>
                The main current <Kw c="yellow">divides</Kw> into the branches and then re-joins — each
                branch carries its own current.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">EACH BRANCH = V/R</Kw>}>
                  I₁ = V/R₁, I₂ = V/R₂, I₃ = V/R₃ (same V across all).
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">SMALLER R, MORE CURRENT</Kw>}>
                  A smaller resistor carries a <b>larger current</b>.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="Same voltage V across all · I = I₁ + I₂ + I₃"
        />
      ),
    },
    {
      navTitle: 'The Formula',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="1/Rₚ = Σ 1/R"
          part="PART 03"
          main={
            <FormulaCard note="Reciprocals add in parallel">
              1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Reciprocals Add" />
              <TakeawayCard title="PARALLEL RESISTANCE">
                <div>
                  Add the <Kw c="cyan">reciprocals</Kw> (1/R), then flip to get Rₚ
                </div>
                <div>
                  Rₚ is <Kw c="coral">smaller than the smallest</Kw> resistor
                </div>
                <div>
                  More parallel paths → <b>less total R</b>, more current
                </div>
              </TakeawayCard>
            </>
          }
          footnote="From I = I₁+I₂+I₃ and I = V/R  →  1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃"
        />
      ),
    },
    {
      navTitle: 'Why Parallel?',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Everyday Use"
          title="WHY PARALLEL?"
          part="PART 04"
          main={
            <FormulaCard note="Home wiring uses parallel">
              each gadget → full voltage
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="The Advantages" />
              <TakeawayCard title="WHY HOMES USE PARALLEL">
                <div>
                  <Kw c="cyan">Full voltage</Kw> reaches every appliance (all get 220 V)
                </div>
                <div>
                  Each works <Kw c="emerald">independently</Kw> — one fails, the others keep running
                </div>
                <div>
                  Each gadget can draw the <b>current it needs</b>
                </div>
              </TakeawayCard>
            </>
          }
          footnote="In series, one broken component stops everything — so homes are wired in parallel"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃." />
      ),
    },
    {
      navTitle: 'Numerical',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="NUMERICAL"
          part="PART 05"
          main={
            <FormulaCard note="Add reciprocals, then flip">
              1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Resistors</Kw>} value="5, 10, 30 Ω" />
                <GivenRow label={<Kw c="yellow">Battery (V)</Kw>} value="12 V" />
                <Divider />
                <RevealPad>
                  <Calculation>1/Rₚ = 1/5 + 1/10 + 1/30 = 1/3</Calculation>
                  <Calculation>Rₚ = 3 Ω · I = 12 ÷ 3</Calculation>
                  <Calculation>
                    = <Kw c="emerald">4 A</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · NCERT Ex 11.8 · Rₚ = 3 Ω, total current 4 A"
        />
      ),
    },
  ],
}
