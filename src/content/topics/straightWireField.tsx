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
import { StraightWireField, RightHandThumbRule } from '../../components/diagrams/diagrams'

export const straightWireField: Topic = {
  id: 'straight-wire-field',
  chapterId: 'magnetic-effects',
  title: 'Field due to a Straight Wire',
  tagline: 'Concentric circles · right-hand rule',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'force',
  accent: '#38bdf8',
  slides: [
    {
      navTitle: 'Field Around a Wire',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FIELD AROUND A STRAIGHT WIRE"
          part="PART 01"
          diagram={<StraightWireField />}
          caption={<><Kw c="yellow">current wire</Kw><Dot /><Kw c="cyan">concentric circles</Kw></>}
          footnote="Sprinkle iron filings around a current wire and they settle into concentric circles"
        >
          <Hero eyebrow="WHAT DOES THE FIELD LOOK LIKE?" compact>
            A straight <Kw c="yellow">current-carrying wire</Kw> sets up a magnetic field of{' '}
            <Kw c="cyan">concentric circles</Kw> around it — centred on the wire.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CIRCLES, NOT LINES</Kw>}>
              The field lines are <b>closed circles</b> in a plane perpendicular to the wire.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">DIRECTION FLIPS</Kw>}>
              Reverse the current → the <b>field direction reverses</b> too.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'What It Depends On',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="WHAT THE FIELD DEPENDS ON"
          part="PART 02"
          footnote="More current → stronger field · farther from the wire → weaker field"
        >
          <Hero eyebrow="STRONGER OR WEAKER?" compact>
            The strength of the field around a straight wire depends on just{' '}
            <Kw c="yellow">two things</Kw> — the current, and how far you are.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">MORE CURRENT (B ∝ I)</Kw>}>
              Increase the current → the field gets <b>stronger</b> (the compass deflects more).
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">MORE DISTANCE (B ∝ 1/r)</Kw>}>
              Move away from the wire → the field gets <b>weaker</b>; the circles grow wider apart.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
    {
      navTitle: 'Right-Hand Thumb Rule',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="RIGHT-HAND THUMB RULE"
          part="PART 03"
          diagram={<RightHandThumbRule />}
          caption={<><Kw c="yellow">thumb = current</Kw><Dot /><Kw c="cyan">fingers = field</Kw></>}
          footnote="Also called Maxwell's corkscrew rule — turn a screw along the current to get the field"
        >
          <Hero eyebrow="WHICH WAY DOES THE FIELD POINT?" compact>
            Grip the wire in your <Kw c="yellow">right hand</Kw> with the thumb along the current —
            your <Kw c="cyan">curled fingers</Kw> show the field direction.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">THUMB → CURRENT</Kw>}>
              Point the <b>thumb</b> in the direction the current flows.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">FINGERS → FIELD</Kw>}>
              The way the <b>fingers wrap</b> is the direction of the field circles.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Apply the Rule —',
      render: () => (
        <PracticeMarker sub="Concept done — now apply the right-hand rule." />
      ),
    },
    {
      navTitle: 'Example 12.1',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Solve It"
          title="EXAMPLE 12.1"
          part="PART 04"
          main={
            <TakeawayCard title="THE SET-UP">
              <div>
                A horizontal <Kw c="yellow">power line</Kw> carries current from{' '}
                <Kw c="cyan">east → west</Kw>
              </div>
              <div>
                Find the <Kw c="coral">field direction</Kw> at a point just <b>below</b> and just{' '}
                <b>above</b> it
              </div>
            </TakeawayCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Apply Right-Hand Rule" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Current</Kw>} value="East → West" />
                <GivenRow label={<Kw c="coral">Rule</Kw>} value="Right-hand thumb" />
                <Divider />
                <RevealPad>
                  <Calculation>Thumb → west, fingers curl around</Calculation>
                  <Calculation>
                    From east end → <Kw c="emerald">clockwise</Kw>
                  </Calculation>
                  <Calculation>
                    From west end → <Kw c="emerald">anti-clockwise</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · the field circles the wire in a plane perpendicular to it"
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
          footnote="Next: what happens when the straight wire is bent into a circular loop"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CONCENTRIC CIRCLES</Kw>}>
              A straight current wire has a field of concentric circles · B ∝ I, B ∝ 1/distance.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">RIGHT-HAND RULE</Kw>}>
              Thumb = current, curled fingers = field direction.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
