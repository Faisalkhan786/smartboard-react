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
            <FormulaCard note="Heat produced in a resistor">
              H = I² R t
            </FormulaCard>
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
          footnote="H = VIt and V = IR  →  H = I² R t"
        />
      ),
    },
    {
      navTitle: 'What Heat Depends On',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="WHAT HEAT DEPENDS ON"
          part="PART 03"
          main={
            <FormulaCard note="Current matters most — it is squared">
              H ∝ I²
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Joule's Law Says" />
              <TakeawayCard title="HEAT H IS PROPORTIONAL TO">
                <div>
                  <Kw c="yellow">I²</Kw> — double the current → <b>4× the heat</b>
                </div>
                <div>
                  <Kw c="cyan">R</Kw> — bigger resistance → more heat (same current)
                </div>
                <div>
                  <Kw c="emerald">t</Kw> — longer time → more heat
                </div>
              </TakeawayCard>
            </>
          }
          footnote="Because current is squared, a small rise in current gives a big rise in heat"
        />
      ),
    },
    {
      navTitle: 'Applications',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Everyday Use"
          title="WHERE IT'S USED"
          part="PART 04"
          main={
            <FormulaCard note="Joule heating at work">
              heat → warmth, light, safety
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Real Devices" />
              <TakeawayCard title="APPLICATIONS">
                <div>
                  <Kw c="coral">Heating</Kw> — iron, toaster, oven, kettle, room heater
                </div>
                <div>
                  <Kw c="yellow">Bulb</Kw> — tungsten filament glows white-hot → light
                </div>
                <div>
                  <Kw c="cyan">Fuse</Kw> — melts on high current → breaks the circuit (safety)
                </div>
              </TakeawayCard>
            </>
          }
          footnote="A fuse is connected in series · tungsten is chosen for its very high melting point"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use H = I² R t." />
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
