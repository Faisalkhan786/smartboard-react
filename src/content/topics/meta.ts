/**
 * Lightweight topic list for the Home / Chapter pages.
 *
 * This is always loaded, but it is tiny (just labels — no slide code). The heavy
 * part of a topic (its slides, render functions and diagrams) lives in
 * ./<id>.tsx and is lazy-loaded only when its deck opens — see `loadTopic` in
 * ./index.ts.
 *
 * Keep one entry here for every topic. `slideCount` is shown on the chapter
 * list, so bump it when you add or remove slides in the topic file.
 */
export interface TopicMeta {
  id: string
  chapterId: string
  title: string
  /** short prose description — one consistent line per topic */
  tagline: string
  /** optional key formula / fact, shown as a mono chip on the chapter list */
  formula?: string
  kicker: string
  icon: string
  accent: string
  slideCount: number
}

export const TOPICS_META: TopicMeta[] = [
  { id: 'work', chapterId: 'work-energy', title: 'Work', tagline: 'Force applied over a distance', formula: 'W = F·s', kicker: 'Class 9 Physics · Work & Energy', icon: 'force', accent: '#818cf8', slideCount: 6 },
  { id: 'work-energy-theorem', chapterId: 'work-energy', title: 'Work-Energy Theorem', tagline: 'Work done changes energy', formula: 'W = ΔKE', kicker: 'Class 9 Physics · Work & Energy', icon: 'bolt', accent: '#f97316', slideCount: 6 },
  { id: 'kinetic-energy', chapterId: 'work-energy', title: 'Kinetic Energy', tagline: 'Energy of a moving body', formula: 'KE = ½mv²', kicker: 'Class 9 Physics · Work & Energy', icon: 'motion', accent: '#34d399', slideCount: 6 },
  { id: 'potential-energy', chapterId: 'work-energy', title: 'Potential Energy', tagline: 'Energy stored by height', formula: 'PE = mgh', kicker: 'Class 9 Physics · Work & Energy', icon: 'gravity', accent: '#a78bfa', slideCount: 6 },
  { id: 'conservation-energy', chapterId: 'work-energy', title: 'Conservation of Energy', tagline: 'Total energy stays constant', formula: 'KE + PE = const', kicker: 'Class 9 Physics · Work & Energy', icon: 'bolt', accent: '#2dd4bf', slideCount: 6 },
  { id: 'simple-machine', chapterId: 'work-energy', title: 'Simple Machines', tagline: 'Tools that multiply effort', formula: 'MA = L / E', kicker: 'Class 9 Physics · Work & Energy', icon: 'gear', accent: '#38bdf8', slideCount: 3 },
  { id: 'pulley', chapterId: 'work-energy', title: 'Pulley', tagline: 'Changes force & direction', formula: 'MA = 1–2', kicker: 'Class 9 Physics · Work & Energy', icon: 'pulley', accent: '#facc15', slideCount: 5 },
  { id: 'inclined-plane', chapterId: 'work-energy', title: 'Inclined Plane', tagline: 'A ramp reduces effort', formula: 'MA = l / h', kicker: 'Class 9 Physics · Work & Energy', icon: 'incline', accent: '#34d399', slideCount: 5 },
  { id: 'lever', chapterId: 'work-energy', title: 'Lever', tagline: 'Turns about a fulcrum', formula: 'M = F·d', kicker: 'Class 9 Physics · Work & Energy', icon: 'lever', accent: '#a78bfa', slideCount: 5 },
  { id: 'movable-pulley', chapterId: 'work-energy', title: 'Movable Pulley', tagline: 'Effort is half the load', formula: 'E = L / 2', kicker: 'Class 9 Physics · Work & Energy', icon: 'pulley', accent: '#f472b6', slideCount: 6 },
  { id: 'height-and-distance', chapterId: 'height-and-distance', title: 'Height and Distance', tagline: 'Angles of elevation & depression', formula: 'tan θ = h / d', kicker: 'Class 9 Math · Height and Distance', icon: 'incline', accent: '#a78bfa', slideCount: 6 },
  // ---------------- Class 10 Physics · Electricity ----------------
  { id: 'electric-current', chapterId: 'electricity', title: 'Electric Current & Circuit', tagline: 'Flow of charge through a conductor', formula: 'I = Q/t', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#facc15', slideCount: 7 },
  { id: 'potential-difference', chapterId: 'electricity', title: 'Potential Difference', tagline: 'What makes charge flow', formula: 'V = W/Q', kicker: 'Class 10 Physics · Electricity', icon: 'force', accent: '#a78bfa', slideCount: 6 },
  { id: 'circuit-symbols', chapterId: 'electricity', title: 'Circuit Symbols', tagline: 'Schematic diagram symbols', kicker: 'Class 10 Physics · Electricity', icon: 'grid', accent: '#94a3b8', slideCount: 3 },
  { id: 'ohms-law', chapterId: 'electricity', title: "Ohm's Law", tagline: 'Voltage, current & resistance', formula: 'V = IR', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#38bdf8', slideCount: 5 },
  { id: 'resistance', chapterId: 'electricity', title: 'Resistance & Resistivity', tagline: 'What resistance depends on', formula: 'R = ρl/A', kicker: 'Class 10 Physics · Electricity', icon: 'force', accent: '#fb7185', slideCount: 6 },
  { id: 'series-resistors', chapterId: 'electricity', title: 'Resistors in Series', tagline: 'End to end · same current', formula: 'Rₛ = R₁+R₂+R₃', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#38bdf8', slideCount: 5 },
  { id: 'parallel-resistors', chapterId: 'electricity', title: 'Resistors in Parallel', tagline: 'Same voltage · current splits', formula: '1/Rₚ = Σ 1/R', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#2dd4bf', slideCount: 6 },
  { id: 'heating-effect', chapterId: 'electricity', title: 'Heating Effect of Current', tagline: "Joule's law of heating", formula: 'H = I²Rt', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#fb923c', slideCount: 3 },
  { id: 'electric-power', chapterId: 'electricity', title: 'Electric Power', tagline: 'Rate of using energy', formula: 'P = VI', kicker: 'Class 10 Physics · Electricity', icon: 'bolt', accent: '#facc15', slideCount: 6 },
  // ---------------- Class 10 Physics · Magnetic Effects ----------------
  { id: 'magnetic-field', chapterId: 'magnetic-effects', title: 'Magnetic Field & Field Lines', tagline: 'Current makes magnetism', kicker: 'Class 10 Physics · Magnetic Effects', icon: 'force', accent: '#a78bfa', slideCount: 5 },
  { id: 'straight-wire-field', chapterId: 'magnetic-effects', title: 'Field due to a Straight Wire', tagline: 'Concentric circles & right-hand rule', formula: 'B ∝ I , 1/r', kicker: 'Class 10 Physics · Magnetic Effects', icon: 'force', accent: '#38bdf8', slideCount: 6 },
  { id: 'circular-loop', chapterId: 'magnetic-effects', title: 'Field due to a Circular Loop', tagline: 'Loop & coil · n turns add up', formula: 'n turns → n× field', kicker: 'Class 10 Physics · Magnetic Effects', icon: 'force', accent: '#2dd4bf', slideCount: 6 },
  { id: 'solenoid', chapterId: 'magnetic-effects', title: 'Solenoid & Electromagnet', tagline: 'Uniform field · soft iron core', formula: 'uniform field inside', kicker: 'Class 10 Physics · Magnetic Effects', icon: 'force', accent: '#818cf8', slideCount: 6 },
  { id: 'force-on-conductor', chapterId: 'magnetic-effects', title: 'Force on a Conductor', tagline: 'Current + field → force · Fleming', formula: "Fleming's left hand", kicker: 'Class 10 Physics · Magnetic Effects', icon: 'force', accent: '#34d399', slideCount: 6 },
  { id: 'domestic-circuits', chapterId: 'magnetic-effects', title: 'Domestic Electric Circuits', tagline: 'Live/neutral/earth · fuse · earthing', formula: '220 V · 50 Hz AC', kicker: 'Class 10 Physics · Magnetic Effects', icon: 'bolt', accent: '#fb7185', slideCount: 6 },
]
