import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
  PracticeMarker,
  Dot,
  TakeawayCard,
  FormulaCard,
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
import { PowerBulb } from '../../components/diagrams/diagrams'

export const electricPower: Topic = {
  id: 'electric-power',
  chapterId: 'electricity',
  title: 'Electric Power',
  tagline: 'Energy per second · P = VI',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#facc15',
  slides: [
    {
      navTitle: 'What is Electric Power?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="ELECTRIC POWER"
          part="PART 01"
          diagram={<PowerBulb />}
          caption={<><Kw c="yellow">energy</Kw><Dot /><Kw c="cyan">per second</Kw></>}
          footnote="A 60 W bulb uses 60 joules of electrical energy every second"
        >
          <Hero eyebrow="HOW FAST ENERGY IS USED" compact>
            Electric power is the <Kw c="yellow">rate at which electrical energy is used</Kw> — the
            energy consumed per second.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">RATE OF ENERGY</Kw>}>
              Power = energy ÷ time — how quickly a device uses energy.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THE RATING</Kw>}>
              A device's <b>watt rating</b> tells you how much power it draws.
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
          title="P = V I"
          part="PART 02"
          main={
            <FormulaCard note="Power = voltage × current">
              P = V I
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="VOLTAGE × CURRENT" compact>
                The electric power consumed by a device is its{' '}
                <Kw c="yellow">voltage times the current</Kw> through it.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WHAT IT MEANS</Kw>}>
                  More voltage or more current → <b>more power</b> used.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">ENERGY USED</Kw>}>
                  Energy used = Power × time — that's what the bill charges for.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="P = VI · and energy consumed = P × t"
        />
      ),
    },
    {
      navTitle: 'Other Forms',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="OTHER FORMS"
          part="PART 03"
          main={
            <FormulaCard note="Use Ohm's law to rewrite P = VI">
              P = I² R = V² / R
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Three Ways" />
              <TakeawayCard title="SAME POWER, 3 FORMS">
                <div>
                  <Kw c="yellow">P = VI</Kw> — when you know V and I
                </div>
                <div>
                  <Kw c="cyan">P = I²R</Kw> — when you know I and R
                </div>
                <div>
                  <Kw c="emerald">P = V²/R</Kw> — when you know V and R
                </div>
              </TakeawayCard>
            </>
          }
          footnote="All three come from P = VI combined with V = IR"
        />
      ),
    },
    {
      navTitle: 'Watt & kWh',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Units"
          title="WATT & kWh"
          part="PART 04"
          main={
            <FormulaCard note="Commercial unit of electrical energy">
              1 kWh = 3.6 × 10⁶ J
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="The Units" />
              <TakeawayCard title="REMEMBER THESE">
                <div>
                  Power unit → <Kw c="yellow">watt (W)</Kw> · 1 W = 1 V × 1 A
                </div>
                <div>
                  <Kw c="cyan">1 kW = 1000 W</Kw>
                </div>
                <div>
                  Energy "unit" on the bill → <Kw c="emerald">kWh</Kw> (1 kWh = 3.6 × 10⁶ J)
                </div>
              </TakeawayCard>
            </>
          }
          footnote="1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J — this is one 'unit' of electricity"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use P = VI." />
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
            <FormulaCard note="Power from voltage and current">
              P = V I
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Voltage (V)</Kw>} value="220 V" />
                <GivenRow label={<Kw c="yellow">Current (I)</Kw>} value="0.50 A" />
                <Divider />
                <RevealPad>
                  <Calculation>P = V × I</Calculation>
                  <Calculation>= 220 × 0.50</Calculation>
                  <Calculation>
                    = <Kw c="emerald">110 W</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · NCERT Ex 11.12 · a bulb on 220 V drawing 0.5 A is 110 W"
        />
      ),
    },
  ],
}
