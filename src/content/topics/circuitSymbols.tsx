import type { Topic } from '../types'
import {
  Hero,
  Dot,
  DefinitionStack,
  DefinitionCard,
  Kw,
} from '../../components/slide/primitives'
import { DiagramSlide } from '../../components/slide/templates'
import {
  ElectricCircuit,
  SymbolsSourcesSwitches,
  SymbolsComponentsMeters,
} from '../../components/diagrams/diagrams'

export const circuitSymbols: Topic = {
  id: 'circuit-symbols',
  chapterId: 'electricity',
  title: 'Circuit Symbols',
  tagline: 'Schematic diagram symbols',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'grid',
  accent: '#94a3b8',
  slides: [
    {
      navTitle: 'What is a Circuit Diagram?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="CIRCUIT DIAGRAM"
          part="PART 01"
          diagram={<ElectricCircuit />}
          caption={<><Kw c="cyan">real components</Kw><Dot /><Kw c="yellow">drawn as symbols</Kw></>}
          footnote="A schematic is quicker to draw and read than sketching real components"
        >
          <Hero eyebrow="A SCHEMATIC OF THE CIRCUIT" compact>
            A <Kw c="yellow">circuit diagram</Kw> shows how parts are connected, using simple{' '}
            <Kw c="cyan">symbols</Kw> instead of real pictures.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">WHAT'S IN A CIRCUIT</Kw>}>
              A cell/battery, a plug key, components (bulb, resistor…) and connecting wires.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">WHY SYMBOLS</Kw>}>
              Standard symbols make circuits <b>quick to draw</b> and <b>easy to read</b>.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Sources & Switches',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Symbols"
          title="SOURCES & SWITCHES"
          part="PART 02"
          diagram={<SymbolsSourcesSwitches />}
          caption={<><Kw c="cyan">cell · battery</Kw><Dot /><Kw c="yellow">switch · joints</Kw></>}
          footnote="A battery is simply several cells joined together"
        >
          <Hero eyebrow="POWER & CONNECTIONS" compact>
            The symbols for the <Kw c="yellow">power source</Kw> and the way wires{' '}
            <Kw c="cyan">connect</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CELL</Kw>}>
              Long thin line = <b>+</b> terminal, short thick line = <b>−</b> terminal.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">OPEN vs CLOSED</Kw>}>
              Open switch = gap (no current); closed = joined. A <b>dot</b> means wires join.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Components & Meters',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Symbols"
          title="COMPONENTS & METERS"
          part="PART 03"
          diagram={<SymbolsComponentsMeters />}
          caption={<><Kw c="cyan">bulb · resistor</Kw><Dot /><Kw c="yellow">A · V meters</Kw></>}
          footnote="Ammeter goes in series · voltmeter goes in parallel"
        >
          <Hero eyebrow="PARTS & MEASURING" compact>
            The symbols for a <Kw c="yellow">bulb, resistor, rheostat</Kw> and the two meters.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">RESISTOR vs RHEOSTAT</Kw>}>
              A resistor is a <b>zigzag</b>; a rheostat (variable R) adds an <b>arrow</b>.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THE METERS</Kw>}>
              <b>A</b> in a circle = ammeter, <b>V</b> in a circle = voltmeter.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
  ],
}
