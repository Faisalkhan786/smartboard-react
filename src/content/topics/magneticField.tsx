import type { Topic } from '../types'
import {
  Hero,
  Dot,
  TakeawayCard,
  DefinitionStack,
  DefinitionCard,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide, FullStackSlide } from '../../components/slide/templates'
import { OerstedExperiment, BarMagnetField, MagneticFieldLines } from '../../components/diagrams/diagrams'

export const magneticField: Topic = {
  id: 'magnetic-field',
  chapterId: 'magnetic-effects',
  title: 'Magnetic Field & Field Lines',
  tagline: 'Current makes magnetism · field lines',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'force',
  accent: '#a78bfa',
  slides: [
    {
      navTitle: 'Current Makes Magnetism',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="CURRENT MAKES MAGNETISM"
          part="PART 01"
          diagram={<OerstedExperiment />}
          caption={<><Kw c="cyan">current flows</Kw><Dot /><Kw c="coral">needle deflects</Kw></>}
          footnote="Oersted (1820) — one accident linked electricity and magnetism forever"
        >
          <Hero eyebrow="ELECTRICITY ↔ MAGNETISM" compact>
            A <Kw c="cyan">current-carrying wire</Kw> deflects a nearby compass needle — so a current
            produces a <Kw c="yellow">magnetic effect</Kw> around it.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">OERSTED'S DISCOVERY</Kw>}>
              In 1820 Hans Christian Oersted saw a compass <b>deflect</b> near a current wire.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THEY ARE LINKED</Kw>}>
              Electricity and magnetism are <b>two sides of the same coin</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Magnet & Its Field',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="MAGNET & ITS FIELD"
          part="PART 02"
          diagram={<BarMagnetField />}
          caption={<><Kw c="coral">poles N / S</Kw><Dot /><Kw c="yellow">field region</Kw></>}
          footnote="Iron filings line up along the field — showing where the magnet's force reaches"
        >
          <Hero eyebrow="THE REGION OF FORCE" compact>
            The space around a magnet where its <Kw c="yellow">force can be felt</Kw> is its{' '}
            <Kw c="cyan">magnetic field</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">TWO POLES</Kw>}>
              Every magnet has a <b>North (N)</b> and a <b>South (S)</b> pole.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">LIKE vs UNLIKE</Kw>}>
              Like poles <b>repel</b>; unlike poles <b>attract</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Magnetic Field Lines',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="MAGNETIC FIELD LINES"
          part="PART 03"
          diagram={<MagneticFieldLines />}
          caption={<><Kw c="coral">N to S</Kw><Dot /><Kw c="yellow">closed curves</Kw></>}
          footnote="Inside the magnet the lines run S → N, so every field line is a closed loop"
        >
          <Hero eyebrow="DRAWING THE FIELD" compact>
            <Kw c="yellow">Field lines</Kw> show the field's shape — the path a free{' '}
            <Kw c="coral">north pole</Kw> would take.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">N TO S OUTSIDE</Kw>}>
              Outside the magnet lines go <b>N → S</b>; inside, <b>S → N</b> — so they are <b>closed curves</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">ARROWS = DIRECTION</Kw>}>
              The arrow on a line gives the <b>field direction</b> at that point.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Properties of Field Lines',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="PROPERTIES OF FIELD LINES"
          part="PART 04"
          diagram={<MagneticFieldLines />}
          caption={<><Kw c="cyan">closer = stronger</Kw><Dot /><Kw c="coral">never cross</Kw></>}
          footnote="Magnetic field is a vector — it has both a direction and a magnitude"
        >
          <Hero eyebrow="THREE RULES THAT ALWAYS HOLD" compact>
            Every magnetic field line obeys the same three rules — no exceptions.
          </Hero>
          <TakeawayCard title="FIELD LINES ALWAYS">
            <div>
              <Kw c="cyan">Closer lines = stronger field</Kw> (crowded → more force)
            </div>
            <div>
              <Kw c="coral">Never cross</Kw> — else the needle would point two ways at once (impossible)
            </div>
            <div>
              <Kw c="yellow">Closed curves</Kw> — N → S outside, S → N inside the magnet
            </div>
          </TakeawayCard>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Key Takeaways',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Recap"
          title="KEY TAKEAWAYS"
          part="PART 05"
          footnote="Next: what the magnetic field of a current-carrying wire actually looks like"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CURRENT → MAGNETISM</Kw>}>
              A current produces a magnetic field (Oersted) — electricity and magnetism are linked.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">FIELD LINES</Kw>}>
              N → S outside · closed curves · never cross · closeness = strength.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
