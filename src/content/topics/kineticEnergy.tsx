import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
  WritePad,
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
import { MovingBallKE, WindmillKE } from '../../components/diagrams/diagrams'

export const kineticEnergy: Topic = {
  id: 'kinetic-energy',
  chapterId: 'work-energy',
  title: 'Kinetic Energy',
  tagline: 'Energy of motion · KE = ½mv²',
  kicker: 'Class 9 Physics · Work & Energy',
  icon: 'motion',
  accent: '#34d399',
  slides: [
    {
      navTitle: 'What is Kinetic Energy?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Physics · Work & Energy"
          title="KINETIC ENERGY"
          part="PART 01"
          diagram={<MovingBallKE />}
          caption={<><Kw c="cyan">moving mass m</Kw><Dot /><Kw c="yellow">speed v</Kw></>}
          footnote="Flowing water · blowing wind · a moving hammer — all have kinetic energy"
        >
          <Hero eyebrow="ENERGY OF MOTION" compact>
            A moving object can do work — a moving ball knocks a wicket, wind turns a windmill.
            This energy of motion is its <Kw c="yellow">kinetic energy</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">EVERY MOVING OBJECT HAS IT</Kw>}>
              A body in motion can push, break or move other things — so it <b>carries energy</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">FASTER = MORE ENERGY</Kw>}>
              The <b>faster</b> an object moves, the more work it can do.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'The Formula',
      render: () => (
        <SplitSlide
          kicker="Class 9 Physics · Derivation"
          title="THE FORMULA"
          part="PART 02"
          main={<WritePad label="Derive: KE = ½ m v²" minHeight={260} />}
          aside={
            <>
              <Hero eyebrow="KINETIC ENERGY" compact>
                An object of mass <i>m</i> moving at speed <i>v</i> has kinetic energy{' '}
                <Kw c="yellow" big>KE = ½ m v²</Kw>.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WORK BECOMES ENERGY</Kw>}>
                  It equals the <b>work done</b> to bring the object from rest up to speed <i>v</i>.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">MEASURED IN JOULES</Kw>}>
                  KE is energy, so its unit is the <b>joule (J)</b> — the same as work.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="From W = ½ m (v² − u²) with u = 0 → KE = ½ m v²"
        />
      ),
    },
    {
      navTitle: 'Mass vs Speed',
      render: () => (
        <SplitSlide
          kicker="Class 9 Physics · What It Depends On"
          title="MASS vs SPEED"
          part="PART 03"
          main={
            <FormulaCard note="Speed is squared — it matters more">
              KE = <Fraction num="1" den="2" /> m v²
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="How KE Changes" />
              <TakeawayCard title="WHAT KE DEPENDS ON">
                <div>
                  <Kw c="cyan">Double the mass</Kw> → <b>2× the KE</b>
                </div>
                <div>
                  <Kw c="yellow">Double the speed</Kw> → <b>4× the KE</b> (v is squared!)
                </div>
                <div>
                  <Kw c="coral">Zero speed</Kw> → <b>KE = 0</b>
                </div>
              </TakeawayCard>
            </>
          }
          footnote="This is why a fast vehicle is so much harder to stop"
        />
      ),
    },
    {
      navTitle: 'Energy At Work',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Physics · In the Real World"
          title="ENERGY AT WORK"
          part="PART 04"
          diagram={<WindmillKE />}
          caption={<><Kw c="cyan">wind</Kw><Dot /><Kw c="emerald">spins the blades</Kw></>}
          footnote="The object slows down as it gives its kinetic energy away"
        >
          <Hero eyebrow="MOTION THAT WORKS FOR US" compact>
            Because moving things carry energy, we put that <Kw c="yellow">motion to work</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WIND & WATER</Kw>}>
              Moving air turns a <b>windmill</b>; flowing water spins a <b>turbine</b> to make
              electricity.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">A MOVING HAMMER</Kw>}>
              A fast hammer drives a nail — its <b>kinetic energy</b> does the work.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use KE = ½ m v²." />
      ),
    },
    {
      navTitle: 'Numerical',
      render: () => (
        <SplitSlide
          kicker="Class 9 Physics · Solve It"
          title="NUMERICAL"
          part="PART 05"
          main={
            <FormulaCard note="Kinetic energy of a moving object">
              KE = <Fraction num="1" den="2" /> m v²
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="coral">Mass (m)</Kw>} value="2 kg" />
                <GivenRow label={<Kw c="cyan">Speed (v)</Kw>} value="4 m/s" />
                <Divider />
                <RevealPad>
                  <Calculation>KE = ½ × 2 × 4²</Calculation>
                  <Calculation>= 1 × 16</Calculation>
                  <Calculation>
                    = <Kw c="emerald">16 J</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · the object carries 16 J of kinetic energy"
        />
      ),
    },
  ],
}
