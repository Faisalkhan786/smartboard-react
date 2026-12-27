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
import { ChargeFlowCircuit, ElectricCircuit } from '../../components/diagrams/diagrams'

export const electricCurrent: Topic = {
  id: 'electric-current',
  chapterId: 'electricity',
  title: 'Electric Current & Circuit',
  tagline: 'Flow of charge · I = Q/t',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#facc15',
  slides: [
    {
      navTitle: 'What is Electric Current?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="ELECTRIC CURRENT"
          part="PART 01"
          diagram={<ChargeFlowCircuit />}
          caption={<><Kw c="cyan">charge flows</Kw><Dot /><Kw c="yellow">through a conductor</Kw></>}
          footnote="Just like flowing water makes a water current — flowing charge makes an electric current"
        >
          <Hero eyebrow="FLOW OF CHARGE" compact>
            When electric charge flows through a conductor (like a metal wire), we say there is an{' '}
            <Kw c="yellow">electric current</Kw> in it.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">LIKE FLOWING WATER</Kw>}>
              Flowing water makes a <b>water current</b>; flowing <b>charge</b> makes an electric current.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">A TORCH</Kw>}>
              The cell pushes charge through the <b>bulb</b> — so it glows when the switch is on.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Electric Circuit',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="ELECTRIC CIRCUIT"
          part="PART 02"
          diagram={<ElectricCircuit />}
          caption={<><Kw c="cyan">closed path</Kw><Dot /><Kw c="emerald">switch ON</Kw></>}
          footnote="Break the circuit anywhere — or switch off — and the current stops, the bulb goes dark"
        >
          <Hero eyebrow="A CLOSED PATH" compact>
            A continuous, <Kw c="yellow">closed path</Kw> for electric current is called an{' '}
            <Kw c="cyan">electric circuit</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">THE SWITCH</Kw>}>
              A switch makes a <b>conducting link</b> — ON closes the path, OFF breaks it.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">BROKEN = NO CURRENT</Kw>}>
              If the circuit breaks anywhere, current <b>stops</b> and the bulb does not glow.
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
          title="THE FORMULA"
          part="PART 03"
          main={
            <FormulaCard note="Current = charge flowing per unit time">
              I = <Fraction num="Q" den="t" />
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="RATE OF FLOW OF CHARGE" compact>
                Electric current is the <Kw c="yellow">charge flowing per second</Kw> through a
                cross-section of the conductor.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WHAT THE SYMBOLS MEAN</Kw>}>
                  <b>Q</b> = charge (coulomb), <b>t</b> = time (second), <b>I</b> = current (ampere).
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">MORE CHARGE, MORE CURRENT</Kw>}>
                  In the same time, more charge flowing → a <b>bigger current</b>.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="I = Q / t  →  rearrange to Q = I t when you need the charge"
        />
      ),
    },
    {
      navTitle: 'Units',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Units"
          title="AMPERE & COULOMB"
          part="PART 04"
          main={
            <FormulaCard note="One ampere = one coulomb per second">
              1 A = 1 C / s
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="The Units" />
              <TakeawayCard title="REMEMBER THESE">
                <div>
                  <Kw c="cyan">Charge</Kw> is measured in coulombs (C); <Kw c="yellow">current</Kw> is measured in amperes (A).
                </div>
                <div><b>1 electron carries 1.6 × 10⁻¹⁹ C.</b></div>
                <div>
                  A charge of <Kw c="emerald">1 C</Kw> corresponds to about <b>6.25 × 10¹⁸ electrons</b>.
                </div>
                <div>
                  Small current units: <b>1 mA = 10⁻³ A</b> · <b>1 µA = 10⁻⁶ A</b>
                </div>
              </TakeawayCard>
            </>
          }
          footnote="Current is named after André-Marie Ampère · 1 electron carries 1.6 × 10⁻¹⁹ C"
        />
      ),
    },
    {
      navTitle: 'Direction & Ammeter',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="DIRECTION & AMMETER"
          part="PART 05"
          diagram={<ElectricCircuit />}
          caption={<><Kw c="cyan">current I</Kw><Dot /><Kw c="yellow">ammeter in series</Kw></>}
          footnote="Conventional current flows from + to − outside the cell — opposite to the electrons"
        >
          <Hero eyebrow="WHICH WAY & HOW TO MEASURE" compact>
            Current has a <Kw c="yellow">direction</Kw>, and we measure it with an{' '}
            <Kw c="cyan">ammeter</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CONVENTIONAL DIRECTION</Kw>}>
              Taken as the flow of <b>positive charge</b> — <b>opposite</b> to the electron flow.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THE AMMETER</Kw>}>
              Measures current and is always connected in <b>series</b> in the circuit.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use I = Q / t." />
      ),
    },
    {
      navTitle: 'Numerical',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="NUMERICAL"
          part="PART 06"
          main={
            <FormulaCard note="Charge from current and time">
              Q = I t
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Current (I)</Kw>} value="0.5 A" />
                <GivenRow label={<Kw c="yellow">Time (t)</Kw>} value="10 min = 600 s" />
                <Divider />
                <RevealPad>
                  <Calculation>Q = I × t</Calculation>
                  <Calculation>= 0.5 × 600</Calculation>
                  <Calculation>
                    = <Kw c="emerald">300 C</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · 300 coulomb of charge flows through the bulb"
        />
      ),
    },
  ],
}
