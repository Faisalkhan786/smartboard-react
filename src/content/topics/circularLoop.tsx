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
import { CircularLoopField, CircularCoilField } from '../../components/diagrams/diagrams'

export const circularLoop: Topic = {
  id: 'circular-loop',
  chapterId: 'magnetic-effects',
  title: 'Field due to a Circular Loop',
  tagline: 'Loop & coil · n turns add up',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'force',
  accent: '#2dd4bf',
  slides: [
    {
      navTitle: 'Field due to a Loop',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FIELD DUE TO A CIRCULAR LOOP"
          part="PART 01"
          diagram={<CircularLoopField />}
          caption={<><Kw c="yellow">current loop</Kw><Dot /><Kw c="cyan">acts like a bar magnet</Kw></>}
          footnote="A current loop behaves like a tiny bar magnet — field straight through the centre, looping N to S"
        >
          <Hero eyebrow="BEND THE WIRE INTO A LOOP" compact>
            Bend a current wire into a <Kw c="yellow">circular loop</Kw> — near the wire the field is
            still circles, but at the <Kw c="cyan">centre they straighten out</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CIRCLES AT THE WIRE</Kw>}>
              Every point of the loop makes its own <b>concentric circles</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">STRAIGHT AT CENTRE</Kw>}>
              At the loop's centre these arcs look like <b>straight lines</b> through it.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Field at the Centre',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FIELD AT THE CENTRE"
          part="PART 02"
          footnote="By the right-hand rule, every section of the loop pushes the field the same way inside"
        >
          <Hero eyebrow="WHY IS THE CENTRE SPECIAL?" compact>
            Every section of the loop sends its field through the centre in the{' '}
            <Kw c="yellow">same direction</Kw> — so they all <Kw c="cyan">add up</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">ALL ADD UP</Kw>}>
              Each part's field points the same way at the centre → the field there is <b>strongest</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">MORE CURRENT, MORE FIELD</Kw>}>
              The field is <b>directly proportional to the current</b> in the loop.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
    {
      navTitle: 'A Coil of n Turns',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="A COIL OF n TURNS"
          part="PART 03"
          diagram={<CircularCoilField />}
          caption={<><Kw c="yellow">n turns</Kw><Dot /><Kw c="cyan">field × n</Kw></>}
          footnote="A coil of n turns acts like a stronger bar magnet — n times the field of a single turn"
        >
          <Hero eyebrow="MORE TURNS, MORE FIELD" compact>
            Use a coil of <Kw c="yellow">n turns</Kw> instead of one — the field at the centre becomes{' '}
            <Kw c="cyan">n times</Kw> as strong.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SAME DIRECTION</Kw>}>
              Current in every turn flows the same way, so their fields <b>just add</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">FIELD = n × ONE TURN</Kw>}>
              n turns → the field is <b>n times</b> that of a single turn.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Apply the Rule —',
      render: () => (
        <PracticeMarker sub="Concept done — now find the field direction of a loop." />
      ),
    },
    {
      navTitle: 'Apply It',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="FIND THE FIELD"
          part="PART 04"
          main={
            <TakeawayCard title="THE SET-UP">
              <div>
                A circular loop lies <Kw c="yellow">flat on the table</Kw>
              </div>
              <div>
                Current flows <Kw c="cyan">clockwise</Kw> (seen from above) — which way is the field{' '}
                <Kw c="coral">inside</Kw> the loop?
              </div>
            </TakeawayCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Apply Right-Hand Rule" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Current</Kw>} value="Clockwise" />
                <GivenRow label={<Kw c="coral">Rule</Kw>} value="Right-hand" />
                <Divider />
                <RevealPad>
                  <Calculation>Fingers curl clockwise → thumb points down</Calculation>
                  <Calculation>
                    Inside the loop → <Kw c="emerald">into the table</Kw>
                  </Calculation>
                  <Calculation>
                    Outside → it comes back <Kw c="emerald">up</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · reverse the current and the field flips too"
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
          footnote="Next: wrap many turns into a cylinder — the solenoid and the electromagnet"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">LOOP FIELD</Kw>}>
              A loop's field is straight and strongest at the centre · every section adds up · B ∝ I.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">n TURNS → n×</Kw>}>
              A coil of n turns gives n times the field of a single turn.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
