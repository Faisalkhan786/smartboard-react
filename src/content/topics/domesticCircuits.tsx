import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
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
import { DiagramSlide, SplitSlide, FullStackSlide } from '../../components/slide/templates'
import { DomesticCircuit, Earthing, ThreePinPlug, FuseDiagram } from '../../components/diagrams/diagrams'

export const domesticCircuits: Topic = {
  id: 'domestic-circuits',
  chapterId: 'magnetic-effects',
  title: 'Domestic Electric Circuits',
  tagline: 'Live/neutral/earth · fuse · earthing',
  kicker: 'Class 10 Physics · Magnetic Effects',
  icon: 'bolt',
  accent: '#fb7185',
  slides: [
    {
      navTitle: 'Power to Our Homes',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="POWER TO OUR HOMES"
          part="PART 01"
          diagram={<DomesticCircuit />}
          caption={<><Kw c="yellow">220 V AC</Kw><Dot /><Kw c="cyan">appliances in parallel</Kw></>}
          footnote="Each appliance has its own switch and the same 220 V across it — so they run in parallel"
        >
          <Hero eyebrow="HOW ELECTRICITY REACHES US" compact>
            Homes get <Kw c="yellow">220 V, 50 Hz AC</Kw> through the mains. Appliances are wired in{' '}
            <Kw c="cyan">parallel</Kw> so each gets the full voltage.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">PARALLEL</Kw>}>
              Every appliance sits across live and neutral → <b>same 220 V</b> for all.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">OWN SWITCH</Kw>}>
              Each has a <b>separate switch</b>, so one can be off while others run.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Live, Neutral & Earth',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="LIVE, NEUTRAL & EARTH"
          part="PART 02"
          diagram={<ThreePinPlug />}
          caption={<><Kw c="coral">Live</Kw><Dot /><Kw c="cyan">Neutral</Kw><Dot /><Kw c="emerald">Earth</Kw></>}
          footnote="The potential difference between the live and neutral wires is 220 V"
        >
          <Hero eyebrow="THE THREE WIRES" compact>
            Every plug has <Kw c="yellow">three wires</Kw> — each with its own colour and job.
          </Hero>
          <TakeawayCard title="KNOW THE COLOURS">
            <div>
              <Kw c="coral">Live (red)</Kw> — brings the current in (at 220 V)
            </div>
            <div>
              <Kw c="cyan">Neutral (black)</Kw> — the return path
            </div>
            <div>
              <Kw c="emerald">Earth (green)</Kw> — safety wire to the ground
            </div>
          </TakeawayCard>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Earthing — Safety',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="EARTHING — SAFETY"
          part="PART 03"
          diagram={<Earthing />}
          caption={<><Kw c="emerald">earth wire</Kw><Dot /><Kw c="cyan">no shock</Kw></>}
          footnote="Used for metal-body appliances — electric press, toaster, refrigerator, table fan"
        >
          <Hero eyebrow="WHY THE GREEN WIRE?" compact>
            The <Kw c="emerald">earth wire</Kw> joins an appliance's metal body to a plate in the
            ground — so leaked current escapes instead of <Kw c="coral">shocking you</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">LOW-RESISTANCE PATH</Kw>}>
              Leakage current runs to earth through an <b>easy path</b>, not through you.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">METAL BODIES</Kw>}>
              Needed for <b>metal-body</b> appliances — press, toaster, fridge.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'Fuse & Overloading',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Magnetic Effects"
          title="FUSE, SHORT-CIRCUIT & OVERLOAD"
          part="PART 04"
          diagram={<FuseDiagram />}
          caption={<><Kw c="yellow">fuse</Kw><Dot /><Kw c="coral">melts on overload</Kw></>}
          footnote="The fuse melts by Joule heating and breaks the circuit before anything is damaged"
        >
          <Hero eyebrow="THE SAFETY DEVICE" compact>
            A <Kw c="yellow">fuse</Kw> has a thin wire that <Kw c="coral">melts and breaks</Kw> the
            circuit if the current gets too high.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">SHORT-CIRCUIT</Kw>}>
              Live and neutral touch → current <b>shoots up</b> suddenly.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">OVERLOADING</Kw>}>
              Too many appliances on one socket → <b>too much current</b> → fuse blows.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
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
            <FormulaCard note="Current drawn from power and voltage">
              I = <Fraction num="P" den="V" />
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Will the Fuse Blow?" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">Oven power (P)</Kw>} value="2 kW = 2000 W" />
                <GivenRow label={<Kw c="coral">Supply (V)</Kw>} value="220 V" />
                <GivenRow label={<Kw c="yellow">Circuit rating</Kw>} value="5 A" />
                <Divider />
                <RevealPad>
                  <Calculation>I = 2000 ÷ 220</Calculation>
                  <Calculation>
                    = <Kw c="emerald">9.1 A</Kw>
                  </Calculation>
                  <Calculation>
                    9.1 A &gt; 5 A → <Kw c="coral">fuse blows</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · a 2 kW oven overloads a 5 A circuit"
        />
      ),
    },
    {
      navTitle: 'Key Takeaways',
      render: () => (
        <FullStackSlide
          kicker="Class 10 Physics · Recap"
          title="KEY TAKEAWAYS"
          part="PART 06"
          footnote="That completes the magnetic effects of electric current — from fields to home wiring"
        >
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">THREE WIRES</Kw>}>
              Live (red) · Neutral (black) · Earth (green) · 220 V AC · appliances in parallel.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">STAY SAFE</Kw>}>
              Earthing stops shocks · the fuse breaks the circuit on short-circuit or overload.
            </DefinitionCard>
          </DefinitionStack>
        </FullStackSlide>
      ),
    },
  ],
}
