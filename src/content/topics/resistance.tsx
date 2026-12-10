import type { Topic } from '../types'
import {
  Hero,
  SectionHead,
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
import { ResistanceFactors } from '../../components/diagrams/diagrams'

export const resistance: Topic = {
  id: 'resistance',
  chapterId: 'electricity',
  title: 'Resistance & Resistivity',
  tagline: 'What resistance depends on · R = ρl/A',
  kicker: 'Class 10 Physics · Electricity',
  icon: 'force',
  accent: '#fb7185',
  slides: [
    {
      navTitle: 'Easy or Hard Path?',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="EASY OR HARD PATH?"
          part="PART 01"
          main={
            <FormulaCard note="Lower resistance = easier flow">
              low R → good conductor
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="WHY CURRENTS DIFFER" compact>
                Some materials give charge an <Kw c="cyan">easy path</Kw>; others{' '}
                <Kw c="coral">resist</Kw> it. That's why the same source gives different currents.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">CONDUCTOR vs RESISTOR</Kw>}>
                  Low resistance = <b>good conductor</b>; appreciable resistance = <b>resistor</b>.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">INSULATOR</Kw>}>
                  Very high resistance = <b>insulator</b> (barely any current).
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="Electrons are slowed by the atoms of the conductor — that opposition is its resistance"
        />
      ),
    },
    {
      navTitle: 'What Changes R?',
      imageSlot: 'diagram',
      render: () => (
        <DiagramSlide
          kicker="Class 10 Physics · Electricity"
          title="WHAT CHANGES R?"
          part="PART 02"
          diagram={<ResistanceFactors />}
          caption={<><Kw c="coral">long · thin → more R</Kw><Dot /><Kw c="emerald">short · thick → less R</Kw></>}
          footnote="R ∝ length (l) and R ∝ 1 / area (A) — and it also depends on the material"
        >
          <Hero eyebrow="THREE THINGS" compact>
            A conductor's resistance depends on its <Kw c="yellow">length, thickness and material</Kw>.
          </Hero>
          <DefinitionStack>
            <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">LONGER → MORE R</Kw>}>
              R is <b>directly proportional</b> to length: R ∝ l.
            </DefinitionCard>
            <DefinitionCard index="2" variant="load" title={<Kw c="coral">THICKER → LESS R</Kw>}>
              R is <b>inversely proportional</b> to area of cross-section: R ∝ 1/A.
            </DefinitionCard>
          </DefinitionStack>
        </DiagramSlide>
      ),
    },
    {
      navTitle: 'The Formula',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Electricity"
          title="R = ρ l / A"
          part="PART 03"
          main={
            <FormulaCard note="ρ (rho) = resistivity of the material">
              R = ρ <Fraction num="l" den="A" />
            </FormulaCard>
          }
          aside={
            <>
              <Hero eyebrow="PUTTING IT TOGETHER" compact>
                Combine R ∝ l and R ∝ 1/A to get <Kw c="yellow">R = ρ l / A</Kw>, where{' '}
                <Kw c="cyan">ρ</Kw> is the material's resistivity.
              </Hero>
              <DefinitionStack>
                <DefinitionCard index="1" variant="effort" title={<Kw c="cyan">RESISTIVITY ρ</Kw>}>
                  A property of the <b>material</b> only — unit <b>ohm·metre (Ω·m)</b>.
                </DefinitionCard>
                <DefinitionCard index="2" variant="load" title={<Kw c="coral">NOT ON SIZE</Kw>}>
                  ρ does <b>not</b> depend on length or thickness — only on what it's made of.
                </DefinitionCard>
              </DefinitionStack>
            </>
          }
          footnote="l = length, A = area of cross-section, ρ = resistivity (Ω·m)"
        />
      ),
    },
    {
      navTitle: 'Resistivity Values',
      render: () => (
        <SplitSlide
          kicker="Class 10 Physics · Materials"
          title="HIGH OR LOW ρ?"
          part="PART 04"
          main={
            <FormulaCard note="Lower ρ → better conductor">
              conductors: low ρ
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Resistivity Facts" />
              <TakeawayCard title="REMEMBER THESE">
                <div>
                  <Kw c="cyan">Conductors</Kw> (silver, copper) → very low ρ (~10⁻⁸ Ω·m)
                </div>
                <div>
                  <Kw c="coral">Insulators</Kw> (rubber, glass) → very high ρ (10¹²–10¹⁷ Ω·m)
                </div>
                <div>
                  <Kw c="yellow">Alloys</Kw> (nichrome) → heaters · tungsten → bulb · copper → wires
                </div>
              </TakeawayCard>
            </>
          }
          footnote="Alloys have higher ρ and don't oxidise at high temperature → used in heating devices"
        />
      ),
    },
    {
      navTitle: '— Practice Time —',
      render: () => (
        <PracticeMarker sub="Concept done — now let's use R = ρ l / A." />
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
            <FormulaCard note="Same material · ρ unchanged">
              R = ρ <Fraction num="l" den="A" />
            </FormulaCard>
          }
          aside={
            <>
              <SectionHead num="01" title="Try It" />
              <WorkedExample>
                <GivenRow label={<Kw c="cyan">First wire</Kw>} value="R = 4 Ω" />
                <GivenRow label={<Kw c="yellow">New wire</Kw>} value="length l/2, area 2A" />
                <Divider />
                <RevealPad>
                  <Calculation>R′ = ρ (l/2) ÷ (2A)</Calculation>
                  <Calculation>= ¼ × (ρ l/A) = ¼ R</Calculation>
                  <Calculation>
                    = <Kw c="emerald">1 Ω</Kw>
                  </Calculation>
                </RevealPad>
              </WorkedExample>
            </>
          }
          footnote="Tap ✨ Reveal / Hide Solution · half the length & double the area → R becomes ¼ (NCERT Ex 11.6)"
        />
      ),
    },
  ],
}
