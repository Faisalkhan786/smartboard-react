import type { Topic } from '../types'
import {
  Hero,
  Dot,
  FormulaCard,
  DefinitionStack,
  DefinitionCard,
  PracticeMarker,
  SectionHead,
  WorkedExample,
  GivenRow,
  Divider,
  RevealPad,
  Calculation,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide, SplitSlide } from '../../components/slide/templates'
import {
  ElevationDepressionDiagram,
  HeightDistanceDiagram,
  BrokenTreeQuestionDiagram,
  TreeHeightDiagram,
} from '../../components/diagrams/diagrams'

const DIAGRAM_CARD_STYLE = {
  height: 240,
  flex: '0 0 240px',
  boxSizing: 'border-box' as const,
  display: 'flex',
  flexDirection: 'column' as const,
  justifyContent: 'center',
}

export const heightAndDistance: Topic = {
  id: 'height-and-distance',
  chapterId: 'height-and-distance',
  title: 'Height and Distance',
  tagline: 'Angles of elevation, depression & right-triangle problems',
  kicker: 'Class 9 Math · Height and Distance',
  icon: 'incline',
  accent: '#a78bfa',
  slides: [
    {
      navTitle: 'The Basic Idea',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Math · Trigonometry"
          title="HEIGHT & DISTANCE"
          part="PART 01"
          diagram={<HeightDistanceDiagram />}
          caption={
            <>
              <Kw c="yellow">h = height</Kw>
              <Dot />
              <Kw c="emerald">d = horizontal distance</Kw>
            </>
          }
          diagramStyle={DIAGRAM_CARD_STYLE}
          footnote="Model shown: level ground, with the observer's eye height ignored."
        >
          <Hero eyebrow="HOW CAN WE MEASURE THE UNREACHABLE?" compact>
            We can find the <Kw c="yellow">height</Kw> of a tower or tree without climbing it:
            measure how far away we stand and the <Kw c="coral">angle</Kw> at which we look up.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="load" title={<Kw c="cyan">RIGHT TRIANGLE</Kw>}>
              The height, horizontal distance and line of sight form a right-angled triangle.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Elevation and Depression',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Math · Angles"
          title="LOOKING UP OR DOWN"
          part="PART 02"
          diagram={<ElevationDepressionDiagram />}
          caption={
            <>
              <Kw c="cyan">Both angles are measured from the horizontal</Kw>
            </>
          }
          diagramStyle={DIAGRAM_CARD_STYLE}
          footnote="When horizontal lines are parallel, the angle of depression equals the corresponding angle of elevation."
        >
          <DefinitionStack>
            <DefinitionCard index="↑" variant="effort" title={<Kw c="cyan">ANGLE OF ELEVATION</Kw>}>
              The angle measured <b>upward</b> from the horizontal when looking at an object above us.
            </DefinitionCard>
            <DefinitionCard index="↓" variant="load" title={<Kw c="coral">ANGLE OF DEPRESSION</Kw>}>
              The angle measured <b>downward</b> from the horizontal when looking at an object below us.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'The Tangent Relation',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Math · Right Triangles"
          title="CONNECT THE SIDES"
          part="PART 03"
          diagram={<HeightDistanceDiagram />}
          caption={
            <>
              <Kw c="coral">θ = angle of elevation</Kw>
            </>
          }
          diagramStyle={DIAGRAM_CARD_STYLE}
          footnote="Here h is the vertical height and d is the horizontal distance from the object's base."
        >
          <Hero eyebrow="USE THE TANGENT RATIO" compact>
            For angle <Kw c="coral">θ</Kw>, tangent compares the side opposite the angle with the
            side next to it.
          </Hero>
          <FormulaCard label="HEIGHT AND HORIZONTAL DISTANCE">
            tan θ = <Kw c="yellow">h</Kw> ÷ <Kw c="emerald">d</Kw>
          </FormulaCard>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Broken Tree · Will It Touch the Car?',
      imageSlot: 'diagram',
      hidden: true,
      render: () => (
        <DiagramSlide
          kicker="Class 9 Math · Apply It"
          title="WILL IT TOUCH THE CAR?"
          part="PART 04"
          diagram={<BrokenTreeQuestionDiagram />}
          caption={
            <>
              <Kw c="yellow">Tree shown upright · break point marked</Kw>
            </>
          }
          diagramStyle={DIAGRAM_CARD_STYLE}
          footnote="Assume the tree falls toward the car. The diagram does not show the broken part fallen."
        >
          <Hero eyebrow="THINK ABOUT THE FALL" compact>
            A tree is <Kw c="yellow">25 m</Kw> tall. It breaks <Kw c="coral">8 m</Kw> above the
            ground. The broken part makes an angle of approximately <Kw c="cyan">28.1°</Kw> with
            the ground. A car is parked <Kw c="emerald">15 m</Kw> from the tree's base. Will the
            broken part touch the car?
          </Hero>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Worked Example · 45°',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 9 Math · Worked Example"
          title="FIND THE TREE'S HEIGHT"
          part="PART 04"
          diagram={<TreeHeightDiagram />}
          caption={
            <>
              <Kw c="cyan">tan 45° = height (h) ÷ distance (d)</Kw>
            </>
          }
          diagramStyle={DIAGRAM_CARD_STYLE}
          footnote="Assume level ground and ignore the observer's eye height."
        >
          <SectionHead num="01" title="A 45° View" />
          <WorkedExample>
            <GivenRow label={<Kw c="coral">Angle (θ)</Kw>} value="45°" />
            <GivenRow label={<Kw c="emerald">Distance (d)</Kw>} value="12 m" />
            <GivenRow label={<Kw c="yellow">Height (h)</Kw>} value="?" />
            <Divider />
            <RevealPad>
              <Calculation>tan 45° = h ÷ 12</Calculation>
              <Calculation>1 = h ÷ 12</Calculation>
              <Calculation>h = <Kw c="yellow">12 m</Kw></Calculation>
            </RevealPad>
          </WorkedExample>
        </DiagramSlide>
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Use tan θ = height ÷ horizontal distance to solve the next problem." />
      ),
    },
    {
      navTitle: 'Your Turn · 30°',
      render: () => (
        <SplitSlide
          kicker="Class 9 Math · Solve It"
          title="YOUR TURN"
          part="PART 05"
          main={
            <FormulaCard label="USE THIS VALUE">
              tan 30° = <Kw c="yellow">1</Kw> ÷ <Kw c="emerald">√3</Kw>
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="02" title="Find the Height" />
              <WorkedExample>
                <GivenRow label={<Kw c="coral">Angle (θ)</Kw>} value="30°" />
                <GivenRow label={<Kw c="emerald">Distance (d)</Kw>} value="10√3 m" />
                <GivenRow label={<Kw c="yellow">Height (h)</Kw>} value="?" />
                <Divider />
                <RevealPad>
                  <Calculation>tan 30° = h ÷ 10√3</Calculation>
                  <Calculation>1 ÷ √3 = h ÷ 10√3</Calculation>
                  <Calculation>h = <Kw c="yellow">10 m</Kw></Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap Reveal Solution to check your working."
        />
      ),
    },
  ],
}
