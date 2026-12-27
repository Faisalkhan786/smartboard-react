import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
  Dot,
  FormulaCard,
  WorkedExample,
  GivenRow,
  Divider,
  Calculation,
  RevealPad,
  DerivationBox,
  DefinitionStack,
  DefinitionCard,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide, SplitSlide } from '../../components/slide/templates'
import { HeatingCoil } from '../../components/diagrams/diagrams'

export const heatingEffect: Topic = {
  id: 'heating-effect',
  chapterId: 'electricity',
  title: 'Heating Effect of Current',
  tagline: "Joule's law · H = I²Rt",
  kicker: 'Class 10 Physics · Electricity',
  icon: 'bolt',
  accent: '#fb923c',
  slides: [
    {
      navTitle: 'What is the Heating Effect?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="HEATING EFFECT"
          part="PART 01"
          diagram={<HeatingCoil />}
          caption={<><Kw c="cyan">current flows</Kw><Dot /><Kw c="coral">coil heats up</Kw></>}
          footnote="In a purely resistive circuit, all the electrical energy is turned into heat"
        >
          <Hero eyebrow="CURRENT MAKES HEAT" compact>
            When current flows through a resistor, electrical energy turns into{' '}
            <Kw c="coral">heat</Kw>. This is the <Kw c="yellow">heating effect</Kw> of electric current.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WHERE IT COMES FROM</Kw>}>
              The source <b>spends energy</b> to push current against the resistance.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">USED IN DEVICES</Kw>}>
              Heaters, electric irons and toasters all work on this effect.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: "Joule's Law",
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="JOULE'S LAW"
          part="PART 02"
          main={
            <DerivationBox
              alwaysVisible
              goal="H = I² R t"
              givens={[
                { label: <Kw c="cyan">Potential diff</Kw>, value: 'V = W / Q' },
                { label: <Kw c="coral">Charge</Kw>, value: 'Q = I·t' },
                { label: <Kw c="yellow">Ohm's law</Kw>, value: 'V = I·R' },
              ]}
            >
              <Calculation>H = W = V·Q   (from V = W/Q)</Calculation>
              <Calculation>Q = I·t  →  H = V·I·t</Calculation>
              <Calculation>V = I·R  →  H = (I·R)(I·t) = <Kw c="emerald">I²·R·t</Kw></Calculation>
            </DerivationBox>
          }
          aside={
            <>
              <Hero eyebrow="HEAT PRODUCED" compact>
                The heat equals the energy supplied, H = VIt. Using V = IR this becomes{' '}
                <Kw c="yellow">H = I² R t</Kw> — Joule's law of heating.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">ENERGY SUPPLIED</Kw>}>
                  Energy = V × I × t — dissipated entirely as heat in a resistor.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">MEASURED IN JOULES</Kw>}>
                  Heat H is energy, so its unit is the <b>joule (J)</b>.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="H = W = VQ; substituting Q = It and V = IR gives H = I²Rt"
        />
      ),
    },
    {
      navTitle: 'Numerical',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="NUMERICAL"
          part="PART 03"
          main={
            <FormulaCard note="Joule's law of heating">
              H = I² R t
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Current (I)</Kw>} value="5 A" />
                <GivenRow label={<Kw c="coral">Resistance (R)</Kw>} value="20 Ω" />
                <GivenRow label={<Kw c="yellow">Time (t)</Kw>} value="30 s" />
                <Divider />
                <RevealPad>
                  <Calculation>H = 5² × 20 × 30</Calculation>
                  <Calculation>= 25 × 20 × 30</Calculation>
                  <Calculation>
                    = <Kw c="emerald">15000 J</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · an iron of 20 Ω drawing 5 A gives 15000 J in 30 s"
        />
      ),
    },
  ],
}
