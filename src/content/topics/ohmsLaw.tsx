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
import { VIGraph } from '../../components/diagrams/diagrams'

export const ohmsLaw: Topic = {
  id: 'ohms-law',
  chapterId: 'electricity',
  title: "Ohm's Law",
  tagline: 'Voltage, current & resistance · V = IR',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#38bdf8',
  slides: [
    {
      navTitle: 'V and I',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="V AND I"
          part="PART 01"
          diagram={<VIGraph />}
          caption={<><Kw c="cyan">straight line</Kw><Dot /><Kw c="yellow">V / I = constant</Kw></>}
          footnote="A straight line through the origin — it holds only at a constant temperature"
        >
          <Hero eyebrow="HOW ARE THEY LINKED?" compact>
            Raise the voltage across a conductor and the <Kw c="cyan">current rises too</Kw>. Plot V
            against I and you get a <Kw c="yellow">straight line through the origin</Kw> — the ratio V/I
            stays constant.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">MORE V, MORE I</Kw>}>
              Double the potential difference → the current <b>doubles</b> too.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">SLOPE = RESISTANCE</Kw>}>
              That constant ratio — the slope of the line — is the conductor's <b>resistance R</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: "Ohm's Law",
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="OHM'S LAW"
          part="PART 02"
          main={
            <FormulaCard note="Potential difference = current × resistance">
              V = I R
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="V IS PROPORTIONAL TO I" compact>
                At constant temperature, the potential difference across a conductor is{' '}
                <Kw c="yellow">directly proportional to the current</Kw> through it — V ∝ I.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">GEORG OHM (1827)</Kw>}>
                  He found this relationship — so we call it <b>Ohm's law</b>.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">R IS THE CONSTANT</Kw>}>
                  The proportionality constant is the <b>resistance R</b> of the conductor.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="V ∝ I  →  V = IR, where R is constant for a given conductor at a fixed temperature"
        />
      ),
    },
    {
      navTitle: 'Resistance',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="RESISTANCE"
          part="PART 03"
          main={
            <FormulaCard note="Resistance opposes the flow of charge">
              R = <Fraction num="V" den="I" />
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="What Is Resistance?" />
              <TakeawayCard title="RESISTANCE (R)">
                <div>
                  It <Kw c="coral">opposes</Kw> the flow of charge in a conductor
                </div>
                <div>
                  Unit → <Kw c="yellow">ohm (Ω)</Kw> · <Kw c="cyan">1 Ω = 1 V / 1 A</Kw>
                </div>
                <div>
                  More resistance → <b>less current</b> for the same voltage
                </div>
              </TakeawayCard>
            </>
          }
          footnote="A rheostat (variable resistance) is used to change the current in a circuit"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use V = IR." />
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
            <FormulaCard note="Current from voltage and resistance">
              I = <Fraction num="V" den="R" />
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Voltage (V)</Kw>} value="220 V" />
                <GivenRow label={<Kw c="coral">Resistance (R)</Kw>} value="100 Ω" />
                <Divider />
                <RevealPad>
                  <Calculation>I = V ÷ R</Calculation>
                  <Calculation>= 220 ÷ 100</Calculation>
                  <Calculation>
                    = <Kw c="emerald">2.2 A</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · this is the current a 100 Ω heater coil draws from 220 V"
        />
      ),
    },
  ],
}
