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
import { ForceOnConductor, FlemingLeftHand } from '../../components/diagrams/diagrams'

export const forceOnConductor: Topic = {
  id: 'force-on-conductor',
  chapterId: 'magnetic-effects',
  title: 'Force on a Conductor',
  tagline: 'Current + field → force · Fleming',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'force',
  accent: '#34d399',
  slides: [
    {
      navTitle: 'Force on a Conductor',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FORCE ON A CONDUCTOR"
          part="PART 01"
          diagram={<ForceOnConductor />}
          caption={<><Kw c="yellow">current</Kw> + <Kw c="cyan">field</Kw><Dot /><Kw c="emerald">force</Kw></>}
          footnote="Current, field and force are mutually perpendicular — reverse any one and the force flips"
        >
          <Hero eyebrow="MAGNETISM PUSHES BACK" compact>
            Place a <Kw c="yellow">current-carrying wire</Kw> in a <Kw c="cyan">magnetic field</Kw> and
            it feels a <Kw c="emerald">force</Kw> — the wire gets pushed.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">PERPENDICULAR PUSH</Kw>}>
              The force is <b>perpendicular to both</b> the current and the field.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THIS RUNS MOTORS</Kw>}>
              This push is what makes an <b>electric motor</b> turn.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'What the Force Depends On',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="WHAT THE FORCE DEPENDS ON"
          part="PART 02"
          footnote="Reverse the current or the field and the push flips to the opposite direction"
        >
          <Hero eyebrow="BIGGEST AND WHICH WAY?" compact>
            The force is <Kw c="yellow">largest</Kw> when the current is at{' '}
            <Kw c="cyan">right angles</Kw> to the field — and it <Kw c="coral">flips</Kw> if you
            reverse either one.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">MAX AT 90°</Kw>}>
              Force is greatest when current is <b>perpendicular</b> to the field.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">REVERSE → FLIP</Kw>}>
              Reverse the <b>current</b> or the <b>field</b> → the force reverses too.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
    {
      navTitle: "Fleming's Left-Hand Rule",
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FLEMING'S LEFT-HAND RULE"
          part="PART 03"
          diagram={<FlemingLeftHand />}
          caption={<><Kw c="cyan">Field</Kw><Dot /><Kw c="yellow">Current</Kw><Dot /><Kw c="emerald">Force</Kw></>}
          footnote="Stretch the thumb, first finger and second finger of your left hand mutually perpendicular"
        >
          <Hero eyebrow="WHICH WAY IS THE FORCE?" compact>
            Hold your <Kw c="yellow">left hand</Kw> with three fingers at right angles — they point to
            field, current and force.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">FIRST FINGER = FIELD</Kw>}>
              Fore<b>F</b>inger → <b>F</b>ield, se<b>C</b>ond finger → <b>C</b>urrent.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THUMB = FORCE</Kw>}>
              The <b>thumb</b> then points in the direction of the <b>force / motion</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Apply the Rule —',
      render: () => (
        <PracticeMarker sub="Concept done — apply Fleming's left-hand rule." />
      ),
    },
    {
      navTitle: 'Example 12.2',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="EXAMPLE 12.2"
          part="PART 04"
          main={
            <TakeawayCard title="THE SET-UP">
              <div>
                An <Kw c="yellow">electron</Kw> enters a magnetic field at <Kw c="cyan">right angles</Kw>
              </div>
              <div>
                Which way is the <Kw c="emerald">force</Kw> on it?
              </div>
            </TakeawayCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Apply Fleming" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Watch out</Kw>} value="electron!" />
                <GivenRow label={<Kw c="coral">Current</Kw>} value="opposite to electron" />
                <Divider />
                <RevealPad>
                  <Calculation>Current = opposite to the electron's motion</Calculation>
                  <Calculation>Apply Fleming's left-hand rule</Calculation>
                  <Calculation>
                    Force → <Kw c="emerald">into the page</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · current is always taken opposite to the electron flow"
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
          footnote="Motors, generators, loudspeakers and microphones all use this force"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">A FORCE APPEARS</Kw>}>
              A current wire in a field feels a force ⟂ to both · largest at 90° · reverses if either flips.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">FLEMING'S LEFT HAND</Kw>}>
              First finger = Field, second = Current, thumb = Force.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
