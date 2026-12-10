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
import { WaterAnalogy, CircuitVoltmeter } from '../../components/diagrams/diagrams'

export const potentialDifference: Topic = {
  id: 'potential-difference',
  chapterId: 'electricity',
  title: 'Potential Difference',
  tagline: 'What makes charge flow · V = W/Q',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'force',
  accent: '#a78bfa',
  slides: [
    {
      navTitle: 'What Makes Charge Flow?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="WHAT MAKES CHARGE FLOW?"
          part="PART 01"
          diagram={<WaterAnalogy />}
          caption={<><Kw c="cyan">high → low</Kw><Dot /><Kw c="yellow">water flows</Kw></>}
          footnote="No pressure difference → no water flow · no potential difference → no current"
        >
          <Hero eyebrow="LIKE WATER PRESSURE" compact>
            Water flows only when there is a <Kw c="cyan">pressure difference</Kw>. Similarly, charge
            flows only when there is a <Kw c="yellow">potential difference</Kw> across the conductor.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">THE BATTERY DOES IT</Kw>}>
              A <b>cell / battery</b> sets up the potential difference by its <b>chemical action</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">IT KEEPS CURRENT GOING</Kw>}>
              To keep the current flowing, the cell <b>spends its chemical energy</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'The Formula',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="POTENTIAL DIFFERENCE"
          part="PART 02"
          main={
            <FormulaCard note="Work done per unit charge moved">
              V = <Fraction num="W" den="Q" />
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="WORK PER UNIT CHARGE" compact>
                Potential difference between two points is the{' '}
                <Kw c="yellow">work done to move a unit charge</Kw> from one point to the other.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WHAT THE SYMBOLS MEAN</Kw>}>
                  <b>W</b> = work done (joule), <b>Q</b> = charge (coulomb), <b>V</b> = potential difference (volt).
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">DRIVES THE CHARGE</Kw>}>
                  This <b>“electric pressure”</b> is what pushes the charge through the conductor.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="V = W / Q  →  rearrange to W = Q V when you need the work"
        />
      ),
    },
    {
      navTitle: 'The Volt',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Units"
          title="THE VOLT"
          part="PART 03"
          main={
            <FormulaCard note="One volt = one joule per coulomb">
              1 V = 1 J / C
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="The Unit" />
              <TakeawayCard title="REMEMBER THIS">
                <div>
                  Unit of potential difference → <Kw c="yellow">volt (V)</Kw>, named after Alessandro{' '}
                  <b>Volta</b>
                </div>
                <div>
                  <Kw c="cyan">1 V</Kw> = 1 joule of work to move 1 coulomb of charge
                </div>
                <div>
                  <Kw c="emerald">1 V = 1 J C⁻¹</Kw>
                </div>
              </TakeawayCard>
            </>
          }
          footnote="So a 6 V battery gives 6 J of energy to each coulomb of charge"
        />
      ),
    },
    {
      navTitle: 'The Voltmeter',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="THE VOLTMETER"
          part="PART 04"
          diagram={<CircuitVoltmeter />}
          caption={<><Kw c="cyan">voltmeter</Kw><Dot /><Kw c="yellow">in parallel</Kw></>}
          footnote="Ammeter goes in series · voltmeter goes in parallel — don't mix them up"
        >
          <Hero eyebrow="HOW WE MEASURE IT" compact>
            A <Kw c="cyan">voltmeter</Kw> measures the potential difference between two points.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">ALWAYS IN PARALLEL</Kw>}>
              Connect it <b>in parallel</b>, across the two points whose PD you want.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">VS THE AMMETER</Kw>}>
              Remember: ammeter → <b>series</b>, voltmeter → <b>parallel</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use V = W / Q." />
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
            <FormulaCard note="Work from charge and potential difference">
              W = Q V
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Charge (Q)</Kw>} value="2 C" />
                <GivenRow label={<Kw c="yellow">Potential diff (V)</Kw>} value="12 V" />
                <Divider />
                <RevealPad>
                  <Calculation>W = Q × V</Calculation>
                  <Calculation>= 2 × 12</Calculation>
                  <Calculation>
                    = <Kw c="emerald">24 J</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · 24 joule of work moves the charge"
        />
      ),
    },
  ],
}
