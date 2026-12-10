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
import { SeriesCircuit } from '../../components/diagrams/diagrams'

export const seriesResistors: Topic = {
  id: 'series-resistors',
  chapterId: 'electricity',
  title: 'Resistors in Series',
  tagline: 'End to end · Rₛ = R₁+R₂+R₃',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#38bdf8',
  slides: [
    {
      navTitle: 'What is Series?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="RESISTORS IN SERIES"
          part="PART 01"
          diagram={<SeriesCircuit />}
          caption={<><Kw c="cyan">end to end</Kw><Dot /><Kw c="yellow">same current</Kw></>}
          footnote="One path only — so the same current flows through every resistor"
        >
          <Hero eyebrow="JOINED END TO END" compact>
            Resistors joined <Kw c="cyan">one after another</Kw> in a single path are connected in{' '}
            <Kw c="yellow">series</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SAME CURRENT</Kw>}>
              There is only one path, so the <b>same current I</b> flows through each resistor.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">VOLTAGE SPLITS</Kw>}>
              The battery's voltage is <b>shared</b> among the resistors.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Voltage Adds Up',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="VOLTAGE ADDS UP"
          part="PART 02"
          main={
            <FormulaCard note="Total voltage = sum of the parts">
              V = V₁ + V₂ + V₃
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="SHARED VOLTAGE" compact>
                The battery's voltage is <Kw c="yellow">divided</Kw> across the resistors — each takes a
                share, and together they add up to the total.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">EACH DROP = IR</Kw>}>
                  Across each resistor: V₁ = I R₁, V₂ = I R₂, V₃ = I R₃.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">BIGGER R, BIGGER DROP</Kw>}>
                  A larger resistor takes a <b>larger share</b> of the voltage.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="Same current I through all · V = V₁ + V₂ + V₃"
        />
      ),
    },
    {
      navTitle: 'The Formula',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="Rₛ = R₁ + R₂ + R₃"
          part="PART 03"
          main={
            <FormulaCard note="Equivalent resistance of a series combination">
              Rₛ = R₁ + R₂ + R₃
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Add Them Up" />
              <TakeawayCard title="SERIES RESISTANCE">
                <div>
                  Total resistance = <Kw c="cyan">simple sum</Kw> of all resistances
                </div>
                <div>
                  Rₛ is <Kw c="coral">bigger than any single</Kw> resistor
                </div>
                <div>
                  More resistors in series → <b>more total R</b>, less current
                </div>
              </TakeawayCard>
            </>
          }
          footnote="From V = V₁+V₂+V₃ and V = IR  →  Rₛ = R₁ + R₂ + R₃"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use Rₛ = R₁ + R₂ + R₃." />
      ),
    },
    {
      navTitle: 'Numerical',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="NUMERICAL"
          part="PART 04"
          main={
            <FormulaCard note="Series → add, then Ohm's law">
              I = <Fraction num="V" den="Rₛ" />
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Lamp + conductor</Kw>} value="20 Ω + 4 Ω" />
                <GivenRow label={<Kw c="yellow">Battery (V)</Kw>} value="6 V" />
                <Divider />
                <RevealPad>
                  <Calculation>Rₛ = 20 + 4 = 24 Ω</Calculation>
                  <Calculation>I = 6 ÷ 24</Calculation>
                  <Calculation>
                    = <Kw c="emerald">0.25 A</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · NCERT Ex 11.7 · the same 0.25 A flows through both"
        />
      ),
    },
  ],
}
