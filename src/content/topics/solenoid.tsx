import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
  PracticeMarker,
  Dot,
  TakeawayCard,
  WorkedExample,
  GivenRow,
  Divider,
  Calculation,
  RevealPad,
  DefinitionStack,
  DefinitionCard,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide, SplitSlide, FullStackSlide } from '../../components/slide/templates'
import { SolenoidField, Electromagnet } from '../../components/diagrams/diagrams'

export const solenoid: Topic = {
  id: 'solenoid',
  chapterId: 'magnetic-effects',
  title: 'Solenoid & Electromagnet',
  tagline: 'Uniform field · soft iron core',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'force',
  accent: '#818cf8',
  slides: [
    {
      navTitle: 'The Solenoid',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="THE SOLENOID"
          part="PART 01"
          diagram={<SolenoidField />}
          caption={<><Kw c="yellow">cylinder coil</Kw><Dot /><Kw c="cyan">acts like a bar magnet</Kw></>}
          footnote="A solenoid is many turns of insulated copper wire wound closely into a cylinder"
        >
          <Hero eyebrow="MANY TURNS IN A CYLINDER" compact>
            Wind a long coil of wire into a <Kw c="yellow">cylinder</Kw> — a solenoid — and it behaves
            just like a <Kw c="cyan">bar magnet</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">TWO POLES</Kw>}>
              One end becomes a <b>north pole (N)</b>, the other a <b>south pole (S)</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">N TO S OUTSIDE</Kw>}>
              Outside, the field loops <b>N → S</b> exactly like a bar magnet.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Uniform Field Inside',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="UNIFORM FIELD INSIDE"
          part="PART 02"
          diagram={<SolenoidField />}
          caption={<><Kw c="yellow">parallel lines</Kw><Dot /><Kw c="cyan">same everywhere</Kw></>}
          footnote="This steady, uniform field is what makes the solenoid so useful"
        >
          <Hero eyebrow="WHAT'S SPECIAL INSIDE?" compact>
            Inside the solenoid the field lines are <Kw c="yellow">parallel straight lines</Kw> — the
            field is the <Kw c="cyan">same at every point</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">PARALLEL LINES</Kw>}>
              Evenly spaced parallel lines mean a <b>uniform</b> magnetic field.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">SAME EVERYWHERE</Kw>}>
              Strength and direction stay the <b>same at all points</b> inside.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Electromagnet',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="ELECTROMAGNET"
          part="PART 03"
          diagram={<Electromagnet />}
          caption={<><Kw c="yellow">soft iron core</Kw><Dot /><Kw c="cyan">strong temporary magnet</Kw></>}
          footnote="Switch the current off and the magnetism disappears — that is why soft iron is used"
        >
          <Hero eyebrow="MAKE A MAGNET WITH CURRENT" compact>
            Put a piece of <Kw c="yellow">soft iron</Kw> inside the solenoid — the strong field
            magnetises it into an <Kw c="cyan">electromagnet</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SOFT IRON CORE</Kw>}>
              The solenoid's field turns the soft-iron core into a <b>strong magnet</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">ON / OFF</Kw>}>
              Magnetic only while current flows — <b>switch off → no magnet</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Quick Check —',
      render: () => (
        <PracticeMarker sub="Concept done — one quick question on the solenoid." />
      ),
    },
    {
      navTitle: 'Quick Check',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="QUICK CHECK"
          part="PART 04"
          main={
            <TakeawayCard title="THE QUESTION">
              <div>
                The field inside a long current-carrying <Kw c="yellow">solenoid</Kw> is:
              </div>
              <div>
                <Kw c="cyan">(a)</Kw> zero <Dot /> <Kw c="cyan">(b)</Kw> less at the ends
              </div>
              <div>
                <Kw c="cyan">(c)</Kw> more at the ends <Dot /> <Kw c="cyan">(d)</Kw> same everywhere
              </div>
            </TakeawayCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Pick One" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Inside field</Kw>} value="parallel lines" />
                <GivenRow label={<Kw c="coral">So it is</Kw>} value="uniform" />
                <Divider />
                <RevealPad>
                  <Calculation>Parallel + evenly spaced = uniform</Calculation>
                  <Calculation>
                    Answer → <Kw c="emerald">(d) same at all points</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · a uniform field means equal strength everywhere inside"
        />
      ),
    },
    {
      navTitle: 'Key Takeaways',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Recap"
          title="KEY TAKEAWAYS"
          part="PART 05"
          footnote="Next: the force a magnetic field exerts on a current-carrying conductor"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SOLENOID</Kw>}>
              A cylinder coil acts like a bar magnet — N/S outside, uniform field inside.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">ELECTROMAGNET</Kw>}>
              Add a soft-iron core → a strong magnet that works only while current flows.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
