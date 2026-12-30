/* Reusable SVG diagrams. Each takes no props yet but is a component so it
   can later accept load/effort values and be reused across decks. */
import './diagrams.css'

export const PulleyIllustration = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 168" role="img" aria-label="A pulley: a grooved wheel on a support with a rope lifting a load">
    <line x1="30" y1="20" x2="270" y2="20" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
    <line x1="150" y1="20" x2="150" y2="34" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="150" cy="52" r="18" fill="#0f172a" stroke="#facc15" strokeWidth="6" />
    <circle cx="150" cy="52" r="5" fill="#facc15" />
    <path d="M132 52 A18 18 0 0 1 168 52" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <line x1="132" y1="52" x2="132" y2="118" stroke="#e2e8f0" strokeWidth="4" />
    <line x1="168" y1="52" x2="168" y2="108" stroke="#e2e8f0" strokeWidth="4" />
    <rect x="108" y="118" width="48" height="38" rx="8" fill="#fb7185" />
    <text x="132" y="142" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="900">LOAD</text>
    <path d="M168 108 L168 140 M162 132 L168 142 L174 132" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="214" y="122" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">PULL</text>
  </svg>
)

export const PulleyFixed = () => (
  <svg className="labeled-pulley" style={{ height: 200 }} viewBox="0 0 210 190" role="img" aria-label="A fixed pulley with a 100 N load and 100 N downward effort">
    <line x1="15" y1="20" x2="195" y2="20" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
    <line x1="125" y1="20" x2="125" y2="36" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="125" cy="52" r="16" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
    <circle cx="125" cy="52" r="4" fill="#facc15" />
    <path d="M109 52 A16 16 0 0 1 141 52" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <line x1="109" y1="52" x2="109" y2="118" stroke="#e2e8f0" strokeWidth="4" />
    <line x1="141" y1="52" x2="141" y2="118" stroke="#e2e8f0" strokeWidth="4" />
    <rect x="85" y="120" width="48" height="40" rx="8" fill="#fb7185" />
    <text x="109" y="145" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="900">100 N</text>
    <text x="109" y="177" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="900">LOAD</text>
    <path d="M141 120 L141 150 M135 142 L141 151 L147 142" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="175" y="130" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">EFFORT</text>
    <text x="175" y="148" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="900">100 N</text>
  </svg>
)

export const PulleyMovableSystem = () => (
  <svg className="labeled-pulley" style={{ height: 215 }} viewBox="0 0 240 230" role="img" aria-label="A fixed pulley on top changes direction; a movable pulley holds the 100 N load lifted with 50 N effort">
    <line x1="20" y1="22" x2="220" y2="22" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
    <line x1="75" y1="22" x2="75" y2="30" stroke="#94a3b8" strokeWidth="4" />
    <line x1="130" y1="22" x2="130" y2="33" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="130" cy="48" r="15" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
    <circle cx="130" cy="48" r="4" fill="#38bdf8" />
    <circle cx="95" cy="140" r="20" fill="#0f172a" stroke="#facc15" strokeWidth="6" />
    <circle cx="95" cy="140" r="5" fill="#facc15" />
    <line x1="75" y1="30" x2="75" y2="140" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M75 140 A20 20 0 0 0 115 140" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <line x1="115" y1="140" x2="115" y2="48" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M115 48 A15 15 0 0 1 145 48" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <line x1="145" y1="48" x2="145" y2="148" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M139 138 L145 152 L151 138" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="184" y="118" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">EFFORT</text>
    <text x="184" y="136" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="900">50 N</text>
    <line x1="95" y1="160" x2="95" y2="168" stroke="#fb7185" strokeWidth="5" />
    <rect x="71" y="168" width="48" height="40" rx="8" fill="#fb7185" />
    <text x="95" y="193" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="900">100 N</text>
    <text x="150" y="40" textAnchor="start" fill="#38bdf8" fontSize="10" fontWeight="900">FIXED</text>
    <text x="40" y="145" textAnchor="middle" fill="#facc15" fontSize="10" fontWeight="900">MOVABLE</text>
  </svg>
)

export const DirectLift = () => (
  <svg className="compare-svg" viewBox="0 0 180 190" role="img" aria-label="Lifting a load directly">
    <line x1="34" y1="25" x2="146" y2="25" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
    <line x1="90" y1="28" x2="90" y2="118" stroke="#38bdf8" strokeWidth="5" />
    <path d="M80 105 L90 119 L100 105" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="58" y="124" width="64" height="48" rx="9" fill="#fb7185" />
    <text x="90" y="154" textAnchor="middle" fill="#111827" fontSize="16" fontWeight="900">LOAD</text>
  </svg>
)

export const FixedMovable = () => (
  <svg className="compare-svg" viewBox="0 0 180 190" role="img" aria-label="A fixed pulley redirects the rope around a movable pulley on the load">
    <line x1="26" y1="25" x2="154" y2="25" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
    <line x1="112" y1="25" x2="112" y2="36" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="112" cy="49" r="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
    <circle cx="112" cy="49" r="3" fill="#38bdf8" />
    <circle cx="77" cy="108" r="25" fill="#0f172a" stroke="#facc15" strokeWidth="5" />
    <circle cx="77" cy="108" r="5" fill="#facc15" />
    <path d="M52 25 L52 108 C52 122 63 133 77 133 C91 133 102 122 102 108 L100 49 C102 41 106 36 112 36 C118 36 122 41 124 49 L124 82" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M124 77 L124 91 M118 84 L124 92 L130 84" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="77" y1="133" x2="77" y2="140" stroke="#fb7185" strokeWidth="4" />
    <rect x="49" y="140" width="56" height="38" rx="8" fill="#fb7185" />
    <text x="77" y="164" textAnchor="middle" fill="#111827" fontSize="14" fontWeight="900">LOAD</text>
  </svg>
)

export const InclinedPlane = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 320 210" role="img" aria-label="An inclined plane: a load pushed up a ramp of slope length l and height h">
    {/* ground */}
    <line x1="20" y1="180" x2="306" y2="180" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* ramp */}
    <path d="M44 180 L284 180 L284 74 Z" fill="rgba(56,189,248,0.06)" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
    {/* slope highlight (length l) */}
    <line x1="44" y1="180" x2="284" y2="74" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
    {/* load box sitting on the slope */}
    <g transform="rotate(-23.8 140 137)">
      <rect x="120" y="120" width="40" height="34" rx="5" fill="#fb7185" />
      <text x="140" y="142" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="900">LOAD</text>
    </g>
    {/* effort — pushing up the slope */}
    <path d="M86 146 L125 129 M117.9 137.6 L125 129 L113.8 128.4" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="66" y="140" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">EFFORT</text>
    {/* height h (right side) */}
    <line x1="300" y1="74" x2="300" y2="180" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="295" y1="74" x2="305" y2="74" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="295" y1="180" x2="305" y2="180" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <text x="312" y="132" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="900">h</text>
    {/* length l label on slope */}
    <text x="210" y="100" textAnchor="middle" fill="#facc15" fontSize="15" fontWeight="900">l</text>
  </svg>
)

export const HeightDistanceDiagram = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 320 210" role="img" aria-label="A right triangle models a line of sight to the top of a tower, with height h, horizontal distance d, and angle of elevation theta">
    <path d="M48 178 L270 178 L270 48 Z" fill="rgba(56,189,248,0.06)" />
    <line x1="25" y1="178" x2="292" y2="178" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    <line x1="48" y1="178" x2="270" y2="48" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
    <line x1="270" y1="48" x2="270" y2="178" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
    <line x1="48" y1="178" x2="270" y2="178" stroke="#34d399" strokeWidth="3" strokeDasharray="7 6" />
    <path d="M82 178 A34 34 0 0 0 77 161" fill="none" stroke="#fb7185" strokeWidth="3" />
    <circle cx="48" cy="178" r="5" fill="#fb7185" />
    <text x="86" y="158" fill="#fb7185" fontSize="16" fontWeight="900">θ</text>
    <text x="156" y="199" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="900">distance (d)</text>
    <text x="286" y="116" fill="#facc15" fontSize="14" fontWeight="900">height (h)</text>
    <text x="163" y="99" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">line of sight</text>
    <text x="270" y="37" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="900">TOP</text>
  </svg>
)

export const ElevationDepressionDiagram = () => (
  <svg
    className="labeled-pulley"
    style={{ height: 170 }}
    viewBox="0 0 440 250"
    role="img"
    aria-label="An observer stands to the left of a building. The angle of elevation is at the observer's eye between the horizontal and the line of sight to the top. The angle of depression is at the top of the building between its horizontal and the same line of sight."
  >
    <line x1="30" y1="222" x2="420" y2="222" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

    <rect x="350" y="48" width="48" height="174" rx="3" fill="#172033" stroke="#facc15" strokeWidth="3" />
    <line x1="350" y1="48" x2="398" y2="48" stroke="#facc15" strokeWidth="4" />
    <rect x="361" y="83" width="10" height="16" rx="2" fill="#334155" />
    <rect x="378" y="83" width="10" height="16" rx="2" fill="#334155" />
    <rect x="361" y="113" width="10" height="16" rx="2" fill="#334155" />
    <rect x="378" y="113" width="10" height="16" rx="2" fill="#334155" />
    <text x="374" y="155" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">BUILDING</text>

    <line x1="78" y1="160" x2="350" y2="160" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="7 6" />
    <line x1="374" y1="48" x2="205" y2="48" stroke="#34d399" strokeWidth="2.5" strokeDasharray="7 6" />
    <line x1="78" y1="160" x2="374" y2="48" stroke="#e2e8f0" strokeWidth="3.5" />

    <path d="M112 160 A34 34 0 0 0 110 148" fill="none" stroke="#38bdf8" strokeWidth="3" />
    <text x="119" y="151" fill="#38bdf8" fontSize="13" fontWeight="900">ELEVATION</text>
    <text x="103" y="177" fill="#38bdf8" fontSize="14" fontWeight="900">θ</text>

    <path d="M340 48 A34 34 0 0 1 342 60" fill="none" stroke="#34d399" strokeWidth="3" />
    <text x="235" y="29" fill="#34d399" fontSize="13" fontWeight="900">DEPRESSION</text>
    <text x="335" y="83" fill="#34d399" fontSize="14" fontWeight="900">θ</text>

    <circle cx="78" cy="145" r="9" fill="#fb7185" />
    <line x1="78" y1="154" x2="78" y2="190" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
    <line x1="78" y1="165" x2="64" y2="180" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
    <line x1="78" y1="165" x2="91" y2="174" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
    <line x1="78" y1="190" x2="66" y2="216" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
    <line x1="78" y1="190" x2="90" y2="216" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
    <circle cx="81" cy="160" r="3" fill="#f8fafc" />
    <text x="78" y="240" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="900">OBSERVER</text>
  </svg>
)

export const TreeHeightDiagram = () => (
  <svg
    className="labeled-pulley"
    style={{ height: 170 }}
    viewBox="0 0 320 210"
    role="img"
    aria-label="A person observes the top of a tree at a 45 degree angle of elevation. The horizontal distance is 12 metres and the tree height is h."
  >
    <path d="M56 172 L196 172 L196 32 Z" fill="rgba(56,189,248,0.06)" />
    <line x1="25" y1="172" x2="286" y2="172" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

    <line x1="56" y1="172" x2="196" y2="172" stroke="#34d399" strokeWidth="3" strokeDasharray="7 6" />
    <line x1="56" y1="172" x2="196" y2="32" stroke="#38bdf8" strokeWidth="3.5" />
    <line x1="196" y1="32" x2="196" y2="172" stroke="#facc15" strokeWidth="4" />
    <path d="M83 172 A27 27 0 0 0 75 153" fill="none" stroke="#fb7185" strokeWidth="3" />
    <text x="88" y="152" fill="#fb7185" fontSize="14" fontWeight="900">45°</text>

    <line x1="196" y1="32" x2="196" y2="62" stroke="#34d399" strokeWidth="4" />
    <path d="M196 24 C171 34 174 49 151 55 C167 61 167 78 146 86 C163 92 163 108 143 118 C160 125 163 141 145 151 L147 172 L219 172 L218 151 C198 142 201 126 218 118 C198 108 198 92 215 86 C194 78 194 61 210 55 C187 49 190 34 196 24 Z" fill="#166534" stroke="#34d399" strokeWidth="2" />
    <rect x="190" y="132" width="12" height="40" rx="3" fill="#92400e" />

    <circle cx="56" cy="145" r="8" fill="#fb7185" />
    <line x1="56" y1="153" x2="56" y2="175" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
    <line x1="56" y1="160" x2="46" y2="170" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="160" x2="66" y2="166" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="175" x2="48" y2="190" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="175" x2="64" y2="190" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="59" cy="159" r="2.5" fill="#f8fafc" />

    <text x="125" y="194" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="900">12 m</text>
    <text x="210" y="105" fill="#facc15" fontSize="14" fontWeight="900">h</text>
    <text x="196" y="18" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="900">TREE TOP</text>
  </svg>
)

export const BrokenTreeQuestionDiagram = () => (
  <svg
    className="labeled-pulley"
    style={{ height: 170 }}
    viewBox="0 0 360 220"
    role="img"
    aria-label="An upright 25 metre tree with a marked break point 8 metres above the ground and a car parked 15 metres from its base. The broken part is not shown fallen."
  >
    <line x1="25" y1="190" x2="340" y2="190" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

    <path d="M92 190 L96 55 L104 38 L112 55 L116 190 Z" fill="#92400e" stroke="#d6a35c" strokeWidth="2" />
    <path d="M104 30 C82 39 78 57 88 68 C72 81 82 100 99 100 C101 115 124 113 128 98 C146 91 142 72 128 67 C136 48 124 32 104 30 Z" fill="#166534" stroke="#34d399" strokeWidth="2" />
    <path d="M92 145 L100 140 L106 147 L113 139 L119 145" fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="72" y1="145" x2="124" y2="145" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 4" />
    <text x="34" y="139" fill="#fb7185" fontSize="11" fontWeight="900">BREAK · 8 m</text>

    <line x1="57" y1="38" x2="57" y2="190" stroke="#facc15" strokeWidth="2" />
    <path d="M52 45 L57 37 L62 45 M52 183 L57 191 L62 183" fill="none" stroke="#facc15" strokeWidth="2" strokeLinejoin="round" />
    <text x="49" y="111" textAnchor="end" fill="#facc15" fontSize="11" fontWeight="900">25 m</text>

    <rect x="250" y="155" width="60" height="25" rx="8" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
    <path d="M260 155 L270 143 H294 L303 155 Z" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="2" />
    <circle cx="264" cy="183" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
    <circle cx="297" cy="183" r="6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
    <text x="280" y="171" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="900">CAR</text>

    <line x1="104" y1="207" x2="280" y2="207" stroke="#34d399" strokeWidth="2" />
    <path d="M111 202 L103 207 L111 212 M273 202 L281 207 L273 212" fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
    <text x="192" y="220" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">15 m</text>
  </svg>
)

export const Lever = () => (
  <svg className="labeled-pulley" style={{ height: 185 }} viewBox="0 0 330 195" role="img" aria-label="A lever: a rigid bar on a fulcrum, load on one side, effort on the other">
    {/* beam */}
    <line x1="40" y1="95" x2="292" y2="95" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
    {/* fulcrum */}
    <path d="M120 95 L104 130 L136 130 Z" fill="#0f172a" stroke="#facc15" strokeWidth="4" strokeLinejoin="round" />
    <text x="120" y="147" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">FULCRUM</text>
    {/* load hanging on the short side */}
    <line x1="48" y1="95" x2="48" y2="112" stroke="#e2e8f0" strokeWidth="3" />
    <rect x="26" y="112" width="44" height="30" rx="6" fill="#fb7185" />
    <text x="48" y="132" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="900">LOAD</text>
    {/* effort pushing down on the long side */}
    <path d="M285 58 L285 90 M278 81 L285 91 L292 81" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="285" y="48" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">EFFORT</text>
    {/* arm measurements */}
    <line x1="48" y1="162" x2="48" y2="170" stroke="#475569" strokeWidth="2" />
    <line x1="120" y1="162" x2="120" y2="170" stroke="#475569" strokeWidth="2" />
    <line x1="285" y1="162" x2="285" y2="170" stroke="#475569" strokeWidth="2" />
    <line x1="48" y1="166" x2="120" y2="166" stroke="#fb7185" strokeWidth="2.5" />
    <line x1="120" y1="166" x2="285" y2="166" stroke="#38bdf8" strokeWidth="2.5" />
    <text x="84" y="185" textAnchor="middle" fill="#fb7185" fontSize="10.5" fontWeight="900">LOAD ARM</text>
    <text x="202" y="185" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="900">EFFORT ARM</text>
  </svg>
)

/** A single rope over a fixed pulley — shows tension equals effort: T = E. */
export const SingleRopeTension = () => (
  <svg className="labeled-pulley" style={{ height: 200 }} viewBox="0 0 210 205" role="img" aria-label="A single rope over a fixed pulley: the tension equals the effort, T = E">
    {/* ceiling */}
    <line x1="25" y1="24" x2="185" y2="24" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
    {/* fixed pulley */}
    <line x1="105" y1="24" x2="105" y2="38" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="105" cy="54" r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
    <circle cx="105" cy="54" r="4" fill="#38bdf8" />
    {/* rope over the pulley */}
    <path d="M89 54 L89 118" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <path d="M89 54 A16 16 0 0 1 121 54" fill="none" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M121 54 L121 150" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    {/* load on the left */}
    <rect x="65" y="118" width="48" height="40" rx="8" fill="#fb7185" />
    <text x="89" y="143" textAnchor="middle" fill="#111827" fontSize="14" fontWeight="900">LOAD</text>
    {/* tension — same on both sides of the rope */}
    <path d="M89 108 L89 84 M84 91 L89 82 L94 91" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="74" y="100" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">T</text>
    <path d="M121 102 L121 84 M116 91 L121 82 L126 91" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="136" y="96" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">T</text>
    {/* effort — pull down on the free end (E = T) */}
    <path d="M121 122 L121 150 M116 142 L121 152 L126 142" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="139" y="140" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">E</text>
  </svg>
)

/** Force analysis of a movable pulley — two rope sections (each tension T) hold
 *  the load W; the free end runs over a fixed pulley where effort E is applied. */
export const MovablePulleyForces = () => (
  <svg className="labeled-pulley" style={{ height: 225 }} viewBox="0 0 260 245" role="img" aria-label="Movable pulley force analysis: two rope sections each with tension T hold load W, effort E at the free end">
    {/* ceiling */}
    <line x1="34" y1="26" x2="226" y2="26" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
    {/* fixed pulley */}
    <line x1="165" y1="26" x2="165" y2="40" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="165" cy="56" r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
    <circle cx="165" cy="56" r="4" fill="#38bdf8" />
    <text x="165" y="90" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="800">FIXED</text>
    {/* movable pulley */}
    <circle cx="118" cy="160" r="24" fill="#0f172a" stroke="#facc15" strokeWidth="7" />
    <circle cx="118" cy="160" r="6" fill="#facc15" />
    <text x="118" y="127" textAnchor="middle" fill="#facc15" fontSize="9" fontWeight="800">MOVABLE</text>
    {/* rope: anchor → down → under movable → up → over fixed → down to effort */}
    <path d="M94 26 L94 160" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <path d="M94 160 A24 24 0 0 0 142 160" fill="none" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M142 160 L149 56" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    <path d="M149 56 A16 16 0 0 1 181 56" fill="none" stroke="#e2e8f0" strokeWidth="4" />
    <path d="M181 56 L181 172" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
    {/* tension arrows (up) on the two sections holding the movable pulley */}
    <path d="M94 114 L94 88 M89 95 L94 85 L99 95" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="80" y="106" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="900">T</text>
    <path d="M146 118 L148 94 M143 101 L148 92 L153 101" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="162" y="112" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="900">T</text>
    {/* effort arrow (down) on the free end */}
    <path d="M181 124 L181 160 M176 152 L181 162 L186 152" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="199" y="118" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="900">E</text>
    {/* load */}
    <line x1="118" y1="184" x2="118" y2="192" stroke="#fb7185" strokeWidth="5" />
    <rect x="90" y="192" width="56" height="42" rx="8" fill="#fb7185" />
    <text x="118" y="219" textAnchor="middle" fill="#111827" fontSize="17" fontWeight="900">W</text>
  </svg>
)

/** Schematic for each lever class — shows the order of Fulcrum, Load, Effort. */
export const LeverClassDiagram = ({ kind }: { kind: 1 | 2 | 3 }) => {
  const LEFT = 40
  const MID = 100
  const RIGHT = 160
  let fulcrumX = MID
  let loadX = LEFT
  let effortX = RIGHT
  if (kind === 2) {
    fulcrumX = LEFT
    loadX = MID
    effortX = RIGHT
  }
  if (kind === 3) {
    fulcrumX = LEFT
    effortX = MID
    loadX = RIGHT
  }
  const effortUp = kind !== 1 // wheelbarrow / forearm: effort is applied upward

  const force = (x: number, color: string, label: string, up: boolean) => (
    <g>
      <path
        d={
          up
            ? `M${x} 40 L${x} 20 M${x - 5} 27 L${x} 19 L${x + 5} 27`
            : `M${x} 17 L${x} 40 M${x - 5} 32 L${x} 40 L${x + 5} 32`
        }
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={x} y="12" textAnchor="middle" fill={color} fontSize="13" fontWeight="900">
        {label}
      </text>
    </g>
  )

  return (
    <svg className="class-svg" viewBox="0 0 200 82" role="img" aria-label={`Class ${kind} lever`}>
      <line x1="22" y1="43" x2="178" y2="43" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      <path
        d={`M${fulcrumX} 43 L${fulcrumX - 13} 62 L${fulcrumX + 13} 62 Z`}
        fill="#0f172a"
        stroke="#facc15"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x={fulcrumX} y="76" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">F</text>
      {force(loadX, '#fb7185', 'L', false)}
      {force(effortX, '#38bdf8', 'E', effortUp)}
    </svg>
  )
}

export const LabeledMovablePulley = () => (
  <svg className="labeled-pulley" style={{ height: 250 }} viewBox="0 0 430 310" role="img" aria-label="Movable pulley with 100 N load and 50 N effort">
    <line x1="45" y1="28" x2="385" y2="28" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
    <line x1="285" y1="28" x2="285" y2="44" stroke="#94a3b8" strokeWidth="6" />
    <circle cx="285" cy="63" r="19" fill="#0f172a" stroke="#38bdf8" strokeWidth="6" />
    <circle cx="285" cy="63" r="5" fill="#38bdf8" />
    <circle cx="164" cy="165" r="48" fill="#0f172a" stroke="#facc15" strokeWidth="8" />
    <circle cx="164" cy="165" r="9" fill="#facc15" />
    <path d="M116 28 L116 165 C116 191 137 213 164 213 C191 213 212 191 212 165 L267 63 C271 52 277 44 285 44 C293 44 299 52 303 63 L303 111" fill="none" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="164" y1="213" x2="164" y2="235" stroke="#fb7185" strokeWidth="7" />
    <rect x="118" y="236" width="92" height="58" rx="12" fill="#fb7185" />
    <text x="164" y="271" textAnchor="middle" fill="#111827" fontSize="19" fontWeight="900">100 N</text>
    <path d="M303 101 L303 127 M294 117 L303 128 L312 117" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <text x="360" y="79" textAnchor="middle" fill="#38bdf8" fontSize="17" fontWeight="900">EFFORT (E)</text>
    <text x="360" y="106" textAnchor="middle" fill="#38bdf8" fontSize="20" fontWeight="900">50 N</text>
    <text x="164" y="304" textAnchor="middle" fill="#fb7185" fontSize="16" fontWeight="900">LOAD (L) = 100 N</text>
  </svg>
)

/* ---------------- Work-Energy Theorem ---------------- */

/** Hook for the work-energy theorem (NCERT Fig. 7.8): a moving cricket ball
 *  hits the wickets and knocks a bail off — it carries the energy the throw
 *  gave it. */
export const CricketBallWicket = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 300 180" role="img" aria-label="A moving cricket ball hits the wickets and knocks a bail off">
    {/* ground */}
    <line x1="18" y1="152" x2="282" y2="152" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* wickets — three stumps */}
    <line x1="232" y1="90" x2="232" y2="152" stroke="#e2b366" strokeWidth="6" strokeLinecap="round" />
    <line x1="248" y1="90" x2="248" y2="152" stroke="#e2b366" strokeWidth="6" strokeLinecap="round" />
    <line x1="264" y1="90" x2="264" y2="152" stroke="#e2b366" strokeWidth="6" strokeLinecap="round" />
    {/* a bail knocked flying off */}
    <line x1="266" y1="80" x2="286" y2="66" stroke="#e2b366" strokeWidth="5" strokeLinecap="round" />
    <path d="M276 58 l3 -5 M286 60 l5 -2" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
    {/* speed streaks behind the ball */}
    <line x1="30" y1="104" x2="52" y2="104" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    <line x1="24" y1="116" x2="50" y2="116" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    <line x1="30" y1="128" x2="52" y2="128" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    {/* cricket ball */}
    <circle cx="74" cy="116" r="17" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
    <path d="M64 108 A17 17 0 0 1 64 124" fill="none" stroke="#fee2e2" strokeWidth="2" />
    {/* motion arrow: ball → wickets */}
    <path d="M96 112 L214 98 M205 92 L215 98 L206 105" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Core work-energy picture (NCERT Fig. 7.11 style): a constant force F acts on
 *  a mass m over a displacement s, raising its speed from u to v. */
export const WorkEnergyMotion = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 330 205" role="img" aria-label="A constant force F pushes a mass m over a displacement s, raising its speed from u to v">
    {/* ground */}
    <line x1="18" y1="172" x2="312" y2="172" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* BEFORE — mass at speed u */}
    <rect x="40" y="124" width="48" height="48" rx="8" fill="#fb7185" />
    <text x="64" y="154" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="900">m</text>
    <path d="M92 106 L120 106 M113 101 L120 106 L113 111" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="104" y="97" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="900">u</text>
    {/* constant force F in the direction of motion */}
    <path d="M118 148 L174 148 M166 142 L175 148 L166 154" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="146" y="139" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="900">F</text>
    {/* AFTER — same mass at the larger speed v */}
    <rect x="232" y="124" width="48" height="48" rx="8" fill="#fb7185" />
    <text x="256" y="154" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="900">m</text>
    <path d="M248 106 L300 106 M292 100 L301 106 L292 112" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="274" y="97" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="900">v</text>
    {/* displacement s */}
    <line x1="64" y1="190" x2="256" y2="190" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="64" y1="184" x2="64" y2="196" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="256" y1="184" x2="256" y2="196" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <text x="160" y="186" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="900">s</text>
  </svg>
)

/** Energy transfer in a carrom shot (NCERT Example 7.3): the moving striker does
 *  positive work on the white coin, which in turn drives the black coin. */
export const CarromShot = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="A carrom striker hits the white coin which hits the black coin toward the pocket">
    {/* striker */}
    <circle cx="48" cy="70" r="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
    <circle cx="48" cy="70" r="5" fill="#38bdf8" />
    <text x="48" y="112" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">STRIKER</text>
    {/* striker → white */}
    <path d="M72 70 L104 70 M97 65 L105 70 L97 75" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* white coin */}
    <circle cx="132" cy="70" r="17" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />
    <text x="132" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="900">WHITE</text>
    {/* white → black */}
    <path d="M153 70 L185 70 M178 65 L186 70 L178 75" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* black coin */}
    <circle cx="213" cy="70" r="17" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
    <text x="213" y="110" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="900">BLACK</text>
    {/* black → pocket */}
    <path d="M234 70 L262 70 M255 65 L263 70 L255 75" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* pocket */}
    <circle cx="282" cy="70" r="12" fill="#0b1220" stroke="#475569" strokeWidth="2.5" />
  </svg>
)

/* ---------------- Work (done by a constant force) ---------------- */

/** A constant force F pushes a box through a displacement s (NCERT Fig. 7.3). */
export const WorkPushBox = () => (
  <svg className="labeled-pulley" style={{ height: 175 }} viewBox="0 0 300 195" role="img" aria-label="A force F pushes a box through a displacement s">
    {/* ground */}
    <line x1="16" y1="166" x2="284" y2="166" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* start position (solid box) */}
    <rect x="52" y="114" width="50" height="50" rx="8" fill="#fb7185" />
    {/* final position (dashed outline) */}
    <rect x="206" y="114" width="50" height="50" rx="8" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" />
    {/* applied force F */}
    <path d="M22 139 L50 139 M43 134 L51 139 L43 144" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="34" y="128" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="900">F</text>
    {/* displacement s */}
    <line x1="77" y1="182" x2="231" y2="182" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="77" y1="176" x2="77" y2="188" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="231" y1="176" x2="231" y2="188" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
    <text x="154" y="178" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="900">s</text>
  </svg>
)

/** A person pushes a wall — force acts but there is no displacement, so no
 *  work is done (NCERT Fig. 7.5). */
export const ZeroWorkWall = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 280 180" role="img" aria-label="A person pushes a wall but it does not move, so no work is done">
    {/* ground */}
    <line x1="16" y1="158" x2="264" y2="158" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* wall */}
    <rect x="236" y="38" width="14" height="120" fill="#475569" />
    <path d="M236 54 h14 M236 74 h14 M236 94 h14 M236 114 h14 M236 134 h14" stroke="#334155" strokeWidth="2" />
    {/* person (stick figure) leaning into the wall */}
    <g stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" fill="none">
      <circle cx="150" cy="82" r="12" />
      <path d="M118 122 L150 98" />
      <path d="M150 98 L206 104" />
      <path d="M118 122 L96 158" />
      <path d="M118 122 L138 158" />
    </g>
    {/* force pushing into the wall */}
    <path d="M206 104 L232 104 M224 99 L233 104 L224 109" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="190" y="92" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="900">F</text>
    {/* s = 0 */}
    <text x="214" y="176" textAnchor="middle" fill="#f87171" fontSize="13" fontWeight="900">s = 0</text>
  </svg>
)

/** Positive vs negative work shown with a football — force along the motion
 *  (+W) or opposing the motion (−W). */
export const PositiveNegativeWork = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 190" role="img" aria-label="A ball thrown up. Going up, displacement opposes gravity so work is negative. Coming down, displacement is along gravity so work is positive. Gravity is the same force throughout.">
    {/* ground */}
    <line x1="24" y1="176" x2="276" y2="176" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
    {/* trajectory arc */}
    <path d="M60 174 Q 150 14 240 174" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="5 6" />
    {/* apex ball (v = 0) */}
    <circle cx="150" cy="30" r="9" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
    <text x="150" y="19" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="800">v = 0</text>

    {/* ===== GOING UP (left) → −W ===== */}
    <circle cx="104" cy="104" r="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
    {/* displacement up (yellow) */}
    <path d="M82 128 L82 80 M76 88 L82 79 L88 88" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="82" y="72" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">s</text>
    {/* gravity down (cyan) */}
    <path d="M126 82 L126 126 M120 118 L126 127 L132 118" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="126" y="74" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">g</text>
    <text x="104" y="156" textAnchor="middle" fill="#fb7185" fontSize="17" fontWeight="900">−W</text>

    {/* ===== COMING DOWN (right) → +W ===== */}
    <circle cx="196" cy="104" r="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
    {/* displacement down (yellow) */}
    <path d="M218 80 L218 128 M212 120 L218 129 L224 120" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="218" y="72" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">s</text>
    {/* gravity down (cyan) */}
    <path d="M174 82 L174 126 M168 118 L174 127 L180 118" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="174" y="74" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">g</text>
    <text x="196" y="156" textAnchor="middle" fill="#34d399" fontSize="17" fontWeight="900">+W</text>
  </svg>
)

/* ---------------- Kinetic energy ---------------- */

/** A mass m moving to the right with speed v — the energy of motion. */
export const MovingBallKE = () => (
  <svg className="labeled-pulley" style={{ height: 165 }} viewBox="0 0 300 180" role="img" aria-label="A mass m moving to the right with speed v — its kinetic energy">
    {/* ground */}
    <line x1="18" y1="150" x2="282" y2="150" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* speed streaks behind the ball */}
    <g stroke="#64748b" strokeWidth="3" strokeLinecap="round">
      <path d="M38 80 H80" />
      <path d="M30 95 H78" />
      <path d="M38 110 H80" />
    </g>
    {/* the moving mass */}
    <circle cx="115" cy="95" r="22" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
    <text x="115" y="101" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">m</text>
    {/* velocity arrow */}
    <path d="M145 95 L216 95 M207 89 L217 95 L207 101" fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="182" y="83" textAnchor="middle" fill="#facc15" fontSize="17" fontWeight="900">v</text>
  </svg>
)

/** A windmill: moving air (wind) spins the blades — kinetic energy doing work. */
export const WindmillKE = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 260 190" role="img" aria-label="Wind spins a windmill — moving air does work">
    {/* ground */}
    <line x1="18" y1="168" x2="242" y2="168" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* tower */}
    <polygon points="117,168 131,168 127,74 121,74" fill="#64748b" />
    {/* blades */}
    <g stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round">
      <path d="M124 72 L124 30" />
      <path d="M124 72 L86 94" />
      <path d="M124 72 L162 94" />
    </g>
    <circle cx="124" cy="72" r="5" fill="#cbd5e1" />
    {/* rotation hint */}
    <path d="M150 40 A22 22 0 0 1 160 62 M156 54 L161 63 L166 55" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* wind arrows from the left */}
    <g stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M14 58 L74 58 M66 53 L75 58 L66 63" />
      <path d="M14 92 L62 92 M54 87 L63 92 L54 97" />
    </g>
    <text x="40" y="44" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">wind</text>
  </svg>
)

/* ---------------- Potential energy ---------------- */

/** A mass m raised to height h above the ground — gravitational PE. */
export const RaisedMassPE = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 300 185" role="img" aria-label="A mass m raised to height h above the ground stores gravitational potential energy">
    {/* ground */}
    <line x1="18" y1="160" x2="282" y2="160" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* starting position at the ground (dashed) */}
    <rect x="150" y="116" width="50" height="42" rx="8" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" />
    {/* raised mass */}
    <rect x="150" y="40" width="50" height="42" rx="8" fill="#a78bfa" />
    <text x="175" y="67" textAnchor="middle" fill="#1e1b4b" fontSize="16" fontWeight="900">m</text>
    {/* lift arrow */}
    <path d="M225 150 L225 66 M219 76 L225 64 L231 76" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="247" y="112" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">lift</text>
    {/* height measurement h */}
    <line x1="126" y1="82" x2="126" y2="158" stroke="#a78bfa" strokeWidth="2.5" strokeDasharray="5 4" />
    <line x1="120" y1="82" x2="132" y2="82" stroke="#a78bfa" strokeWidth="2.5" />
    <line x1="120" y1="158" x2="132" y2="158" stroke="#a78bfa" strokeWidth="2.5" />
    <text x="112" y="124" textAnchor="middle" fill="#a78bfa" fontSize="15" fontWeight="900">h</text>
  </svg>
)

/** A drawn bow storing elastic potential energy in its changed shape. */
export const ElasticBowPE = () => (
  <svg className="labeled-pulley" style={{ height: 160 }} viewBox="0 0 280 180" role="img" aria-label="A drawn bow stores elastic potential energy in its stretched shape">
    {/* bow limb */}
    <path d="M196 26 Q 108 95 196 164" fill="none" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" />
    {/* bowstring pulled back to the nock */}
    <path d="M196 26 L112 95 L196 164" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
    {/* arrow */}
    <path d="M112 95 L232 95 M224 89 L233 95 L224 101" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* feathers */}
    <path d="M112 95 L103 89 M112 95 L103 101" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    {/* pull-back indicator */}
    <path d="M150 128 L116 128 M124 123 L114 128 L124 133" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="138" y="120" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">pull</text>
  </svg>
)

/** A falling mass: high PE at the top converts to high KE at the bottom. */
export const PEtoKE = () => (
  <svg className="labeled-pulley" style={{ height: 170 }} viewBox="0 0 260 190" role="img" aria-label="A falling mass converts its potential energy at the top into kinetic energy at the bottom">
    {/* ground */}
    <line x1="18" y1="172" x2="242" y2="172" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* fall path */}
    <line x1="80" y1="62" x2="80" y2="128" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" />
    {/* top: high PE, at rest */}
    <circle cx="80" cy="44" r="16" fill="#a78bfa" stroke="#8b5cf6" strokeWidth="2.5" />
    <text x="80" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="800">v = 0</text>
    <text x="80" y="49" textAnchor="middle" fill="#1e1b4b" fontSize="12" fontWeight="900">PE</text>
    <text x="150" y="48" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="900">high PE</text>
    {/* fall arrow */}
    <path d="M80 64 L80 126 M74 118 L80 128 L86 118" fill="none" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="98" y="100" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">fall</text>
    {/* bottom: high KE, fast */}
    <g stroke="#64748b" strokeWidth="2.5" strokeLinecap="round">
      <path d="M34 150 H58" />
      <path d="M38 140 H58" />
      <path d="M38 160 H58" />
    </g>
    <circle cx="80" cy="150" r="16" fill="#34d399" stroke="#10b981" strokeWidth="2.5" />
    <text x="80" y="155" textAnchor="middle" fill="#064e3b" fontSize="12" fontWeight="900">KE</text>
    <text x="152" y="154" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="900">high KE</text>
  </svg>
)

/* ---------------- Conservation of mechanical energy ---------------- */

/** A falling ball: PE (violet) shrinks and KE (emerald) grows, but the total
 *  bar stays the same height at every stage. */
export const FreeFallEnergy = () => (
  <svg className="labeled-pulley" style={{ height: 175 }} viewBox="0 0 300 190" role="img" aria-label="As a ball falls, potential energy shrinks and kinetic energy grows, but their total stays constant">
    {/* legend */}
    <rect x="96" y="11" width="10" height="10" rx="2" fill="#a78bfa" />
    <text x="124" y="20" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="900">PE</text>
    <rect x="152" y="11" width="10" height="10" rx="2" fill="#34d399" />
    <text x="180" y="20" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">KE</text>
    {/* ground */}
    <line x1="18" y1="172" x2="282" y2="172" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    {/* fall trajectory */}
    <path d="M60 50 L150 90 L240 152" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" />
    {/* top — all PE */}
    <circle cx="60" cy="50" r="13" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
    <rect x="82" y="122" width="12" height="46" fill="#a78bfa" />
    {/* middle — half/half */}
    <circle cx="150" cy="90" r="13" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
    <rect x="172" y="122" width="12" height="23" fill="#a78bfa" />
    <rect x="172" y="145" width="12" height="23" fill="#34d399" />
    {/* bottom — all KE */}
    <circle cx="240" cy="152" r="13" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
    <rect x="262" y="122" width="12" height="46" fill="#34d399" />
  </svg>
)

/** A simple pendulum: PE is greatest at the extremes, KE greatest at the mean
 *  (lowest) position. */
export const PendulumSwing = () => (
  <svg className="labeled-pulley" style={{ height: 165 }} viewBox="0 0 260 185" role="img" aria-label="A pendulum: potential energy is greatest at the ends of the swing and kinetic energy greatest at the lowest point">
    {/* support */}
    <line x1="70" y1="24" x2="190" y2="24" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
    <circle cx="130" cy="26" r="3" fill="#94a3b8" />
    {/* swing arc */}
    <path d="M70 120 Q 130 178 190 120" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" />
    {/* left extreme — max PE */}
    <line x1="130" y1="26" x2="70" y2="120" stroke="#cbd5e1" strokeWidth="2" />
    <circle cx="70" cy="120" r="12" fill="#a78bfa" stroke="#8b5cf6" strokeWidth="2" />
    <text x="66" y="104" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="900">PE max</text>
    {/* right extreme — max PE (faded) */}
    <line x1="130" y1="26" x2="190" y2="120" stroke="#cbd5e1" strokeWidth="2" opacity="0.4" />
    <circle cx="190" cy="120" r="12" fill="#a78bfa" stroke="#8b5cf6" strokeWidth="2" opacity="0.45" />
    <text x="194" y="104" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="900" opacity="0.6">PE max</text>
    {/* mean position — max KE */}
    <line x1="130" y1="26" x2="130" y2="150" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
    <circle cx="130" cy="150" r="12" fill="#34d399" stroke="#10b981" strokeWidth="2" />
    <text x="130" y="178" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">KE max</text>
  </svg>
)

/* A simple electric circuit (NCERT Fig 11.1 style): a cell drives current
   clockwise through a bulb, an ammeter (A) and a plug key, with the
   conventional current direction (I) marked. Reused across the Electricity deck. */
export const ElectricCircuit = () => (
  <svg className="labeled-pulley" style={{ height: 165 }} viewBox="0 8 300 148" role="img" aria-label="A simple electric circuit: a cell drives current through a bulb, an ammeter and a plug key">
    {/* viewBox crops tightly to the content so the card auto-centres it */}
    {/* wire loop (grey), with gaps for the components */}
    <line x1="50" y1="50" x2="128" y2="50" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="172" y1="50" x2="250" y2="50" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="50" y1="50" x2="50" y2="130" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="250" y1="50" x2="250" y2="77" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="250" y1="103" x2="250" y2="130" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="250" y1="130" x2="212" y2="130" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="180" y1="130" x2="132" y2="130" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="100" y1="130" x2="50" y2="130" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />

    {/* bulb (top) */}
    <circle cx="150" cy="50" r="16" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
    <path d="M142 50 L147 42 L153 58 L158 50" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="28" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">BULB</text>

    {/* ammeter (right) */}
    <circle cx="250" cy="90" r="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
    <text x="250" y="95" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">A</text>

    {/* cell (bottom wire) — long thin line is +, short thick line is − */}
    <line x1="114" y1="118" x2="114" y2="142" stroke="#e2e8f0" strokeWidth="3" />
    <line x1="126" y1="124" x2="126" y2="136" stroke="#e2e8f0" strokeWidth="8" />
    <text x="106" y="116" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="900">+</text>
    <text x="135" y="117" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="900">−</text>

    {/* plug key / switch (closed) */}
    <circle cx="196" cy="130" r="8" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
    <circle cx="196" cy="130" r="3" fill="#94a3b8" />

    {/* conventional current direction (clockwise) */}
    <path d="M44 100 L50 88 L56 100" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="34" y="82" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="900">I</text>
    <path d="M94 44 L106 50 L94 56" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M244 106 L250 118 L256 106" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* Intro circuit with moving electrons, sized to the same diagram slot as
   ElectricCircuit so the first slide keeps its existing layout. */
export const ChargeFlowCircuit = () => (
  <svg className="labeled-pulley" style={{ height: 165 }} viewBox="0 8 300 148" role="img" aria-label="A closed circuit with a cell, bulb and closed switch; electrons move from the negative terminal through the wire and bulb to the positive terminal">
    <defs>
      <linearGradient id="charge-wire-horizontal" gradientUnits="userSpaceOnUse" x1="0" y1="45" x2="0" y2="55">
        <stop offset="0" stopColor="#a9bad0" />
        <stop offset="0.42" stopColor="#647b98" />
        <stop offset="1" stopColor="#34445e" />
      </linearGradient>
      <linearGradient id="charge-wire-vertical" gradientUnits="userSpaceOnUse" x1="45" y1="0" x2="55" y2="0">
        <stop offset="0" stopColor="#a9bad0" />
        <stop offset="0.42" stopColor="#647b98" />
        <stop offset="1" stopColor="#34445e" />
      </linearGradient>
      <linearGradient id="charge-wire-bottom" gradientUnits="userSpaceOnUse" x1="0" y1="125" x2="0" y2="135">
        <stop offset="0" stopColor="#a9bad0" />
        <stop offset="0.42" stopColor="#647b98" />
        <stop offset="1" stopColor="#34445e" />
      </linearGradient>
      <linearGradient id="charge-wire-right" gradientUnits="userSpaceOnUse" x1="245" y1="0" x2="255" y2="0">
        <stop offset="0" stopColor="#a9bad0" />
        <stop offset="0.42" stopColor="#647b98" />
        <stop offset="1" stopColor="#34445e" />
      </linearGradient>
      <radialGradient id="charge-bulb-glass" cx="36%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fff8cf" />
        <stop offset="0.28" stopColor="#facc15" />
        <stop offset="1" stopColor="#a85c08" />
      </radialGradient>
      <radialGradient id="charge-marker-glow" cx="32%" cy="28%" r="75%">
        <stop offset="0" stopColor="#e0f2fe" />
        <stop offset="0.38" stopColor="#38bdf8" />
        <stop offset="1" stopColor="#0369a1" />
      </radialGradient>
      <linearGradient id="charge-cell-metal" gradientUnits="userSpaceOnUse" x1="110" y1="0" x2="132" y2="0">
        <stop offset="0" stopColor="#64748b" />
        <stop offset="0.48" stopColor="#f8fafc" />
        <stop offset="1" stopColor="#94a3b8" />
      </linearGradient>
      <filter id="charge-soft-shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
        <feOffset dy="2" result="offset" />
        <feComponentTransfer><feFuncA type="linear" slope="0.45" /></feComponentTransfer>
        <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="charge-soft-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {/* closed wire loop, with a gap for the bulb and cell */}
    <g strokeWidth="5" strokeLinecap="round" filter="url(#charge-soft-shadow)">
      <line x1="50" y1="50" x2="128" y2="50" stroke="url(#charge-wire-horizontal)" />
      <line x1="172" y1="50" x2="250" y2="50" stroke="url(#charge-wire-horizontal)" />
      <line x1="50" y1="50" x2="50" y2="130" stroke="url(#charge-wire-vertical)" />
      <line x1="250" y1="50" x2="250" y2="130" stroke="url(#charge-wire-right)" />
      <line x1="250" y1="130" x2="212" y2="130" stroke="url(#charge-wire-bottom)" />
      <line x1="180" y1="130" x2="126" y2="130" stroke="url(#charge-wire-bottom)" />
      <line x1="114" y1="130" x2="50" y2="130" stroke="url(#charge-wire-bottom)" />
    </g>

    {/* bulb in series */}
    <circle cx="150" cy="50" r="22" fill="#facc15" opacity="0.12" filter="url(#charge-soft-glow)" />
    <circle cx="150" cy="50" r="16" fill="url(#charge-bulb-glass)" stroke="#fde68a" strokeWidth="3" filter="url(#charge-soft-shadow)" />
    <path d="M142 50 L147 42 L153 58 L158 50" fill="none" stroke="#fff7c2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="28" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">BULB</text>

    {/* cell: long plate is positive, short plate is negative */}
    <rect x="112" y="118" width="4" height="24" rx="1" fill="#f8fafc" />
    <rect x="122" y="124" width="9" height="12" rx="1" fill="#cbd5e1" />
    <text x="106" y="116" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="900">+</text>
    <text x="135" y="117" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="900">−</text>

    {/* closed switch (plug key) */}
    <circle cx="188" cy="130" r="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
    <circle cx="204" cy="130" r="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
    <line x1="188" y1="130" x2="204" y2="130" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />

    {/* electron direction in a metal wire: negative terminal to positive */}
    <path d="M188 124 L200 130 L188 136" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M244 94 L250 82 L256 94" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M112 44 L100 50 L112 56" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M44 88 L50 100 L56 88" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* moving charge carriers */}
    <circle r="5" fill="url(#charge-marker-glow)" stroke="#bae6fd" strokeWidth="1.2" filter="url(#charge-soft-glow)">
      <animateMotion dur="4s" repeatCount="indefinite" path="M126 130 L250 130 L250 50 L172 50 L128 50 L50 50 L50 130 L114 130" />
    </circle>
    <circle r="5" fill="url(#charge-marker-glow)" stroke="#bae6fd" strokeWidth="1.2" filter="url(#charge-soft-glow)">
      <animateMotion dur="4s" begin="-1.3s" repeatCount="indefinite" path="M126 130 L250 130 L250 50 L172 50 L128 50 L50 50 L50 130 L114 130" />
    </circle>
    <circle r="5" fill="url(#charge-marker-glow)" stroke="#bae6fd" strokeWidth="1.2" filter="url(#charge-soft-glow)">
      <animateMotion dur="4s" begin="-2.6s" repeatCount="indefinite" path="M126 130 L250 130 L250 50 L172 50 L128 50 L50 50 L50 130 L114 130" />
    </circle>
    <text x="150" y="105" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="900">e⁻ FLOW</text>
  </svg>
)

/* Water analogy: water flows from a HIGH level to a LOW level through a pipe,
   just as charge is driven by a potential difference. */
export const WaterAnalogy = () => (
  <svg className="labeled-pulley" viewBox="0 0 600 300" role="img" aria-label="Water flows from a high tank to a low tank through a pipe — like charge driven by a potential difference">
    <defs>
      <linearGradient id="water-analogy-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38bdf8" stopOpacity="0.72" />
        <stop offset="1" stopColor="#0284c7" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="water-analogy-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.16" />
        <stop offset="1" stopColor="#94a3b8" stopOpacity="0.04" />
      </linearGradient>
      <linearGradient id="water-analogy-pipe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#334155" />
        <stop offset="1" stopColor="#0f172a" />
      </linearGradient>
      <clipPath id="water-analogy-left-clip"><rect x="81" y="62" width="150" height="164" rx="3" /></clipPath>
      <clipPath id="water-analogy-right-clip"><rect x="370" y="146" width="150" height="80" rx="3" /></clipPath>
    </defs>

    {/* Tank walls and shaded water make the height difference easy to read. */}
    <rect x="72" y="48" width="168" height="192" rx="10" fill="url(#water-analogy-glass)" stroke="#94a3b8" strokeWidth="8" />
    <g clipPath="url(#water-analogy-left-clip)">
      <rect x="81" y="91" width="150" height="135" fill="url(#water-analogy-water)" />
      <path d="M81 91 Q100 84 119 91 T157 91 T195 91 T233 91" fill="none" stroke="#bae6fd" strokeWidth="4" opacity="0.9" />
      <path d="M100 112 L100 218" stroke="#e0f2fe" strokeWidth="3" opacity="0.18" />
    </g>
    <rect x="361" y="132" width="168" height="108" rx="10" fill="url(#water-analogy-glass)" stroke="#94a3b8" strokeWidth="8" />
    <g clipPath="url(#water-analogy-right-clip)">
      <rect x="370" y="179" width="150" height="47" fill="url(#water-analogy-water)" />
      <path d="M370 179 Q389 172 408 179 T446 179 T484 179 T522 179" fill="none" stroke="#bae6fd" strokeWidth="4" opacity="0.9" />
      <path d="M390 194 L390 220" stroke="#e0f2fe" strokeWidth="3" opacity="0.18" />
    </g>

    {/* A connected pipe and visible moving markers show the direction of flow. */}
    <path d="M232 204 H369" fill="none" stroke="#94a3b8" strokeWidth="32" strokeLinejoin="round" />
    <path d="M232 204 H369" fill="none" stroke="url(#water-analogy-pipe)" strokeWidth="20" strokeLinejoin="round" />
    <path d="M244 204 H356" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
    <circle r="5" cy="204" fill="#e0f2fe">
      <animate attributeName="cx" values="248;350" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <circle r="4" cy="204" fill="#7dd3fc" opacity="0.9">
      <animate attributeName="cx" values="248;350" dur="2.2s" begin="-0.75s" repeatCount="indefinite" />
    </circle>
    <circle r="4" cy="204" fill="#bae6fd" opacity="0.85">
      <animate attributeName="cx" values="248;350" dur="2.2s" begin="-1.5s" repeatCount="indefinite" />
    </circle>
    <path d="M299 204 H330 M321 194 L334 204 L321 214" fill="none" stroke="#facc15" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

    <text x="156" y="35" textAnchor="middle" fill="#38bdf8" fontSize="23" fontWeight="900">HIGH</text>
    <text x="445" y="115" textAnchor="middle" fill="#cbd5e1" fontSize="23" fontWeight="900">LOW</text>
    <text x="300" y="164" textAnchor="middle" fill="#facc15" fontSize="22" fontWeight="900">FLOW</text>
  </svg>
)

/* A voltmeter (V) connected in PARALLEL across the bulb, to measure the
   potential difference. (An ammeter, by contrast, goes in series.) */
export const CircuitVoltmeter = () => (
  <svg className="labeled-pulley" viewBox="0 0 600 340" role="img" aria-label="A voltmeter connected in parallel across a glowing bulb to measure the potential difference">
    <defs>
      <linearGradient id="voltmeter-case" x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0" stopColor="#475569" />
        <stop offset="1" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="voltmeter-face" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f8fafc" />
        <stop offset="1" stopColor="#cbd5e1" />
      </linearGradient>
      <radialGradient id="voltmeter-bulb-glow">
        <stop offset="0" stopColor="#fef3c7" stopOpacity="0.95" />
        <stop offset="0.58" stopColor="#facc15" stopOpacity="0.5" />
        <stop offset="1" stopColor="#facc15" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Main circuit: the cell and bulb share one loop. */}
    <path d="M105 76 H254 M346 76 H495 V278 H451 M415 278 H105 V76" fill="none" stroke="#64748b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M105 76 H254 M346 76 H495 V278 H451 M415 278 H105 V76" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />

    {/* Bulb with a glass envelope and a visible glowing filament. */}
    <circle cx="300" cy="76" r="55" fill="url(#voltmeter-bulb-glow)" />
    <path d="M276 48 C276 25 324 25 324 48 C324 59 317 65 315 75 L315 88 H285 V75 C283 65 276 59 276 48Z" fill="#fef3c7" fillOpacity="0.16" stroke="#facc15" strokeWidth="5" />
    <path d="M286 87 H314 M288 94 H312 M290 101 H310" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    <path d="M288 76 L294 68 L300 83 L306 68 L312 76" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="300" y="20" textAnchor="middle" fill="#facc15" fontSize="21" fontWeight="900">BULB</text>

    {/* Cell is placed on the lower wire, well clear of the voltmeter branch. */}
    <line x1="415" y1="265" x2="415" y2="291" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
    <line x1="451" y1="258" x2="451" y2="298" stroke="#f8fafc" strokeWidth="11" strokeLinecap="round" />
    <text x="415" y="317" textAnchor="middle" fill="#cbd5e1" fontSize="17" fontWeight="900">−</text>
    <text x="451" y="317" textAnchor="middle" fill="#cbd5e1" fontSize="17" fontWeight="900">+</text>

    {/* Voltmeter leads connect to both bulb terminals: this branch is parallel. */}
    <path d="M254 76 V151 H264 M346 76 V151 H336" fill="none" stroke="#a78bfa" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M254 76 V151 H264 M346 76 V151 H336" fill="none" stroke="#ddd6fe" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    <circle cx="254" cy="76" r="7" fill="#c4b5fd" stroke="#1e293b" strokeWidth="3" />
    <circle cx="346" cy="76" r="7" fill="#c4b5fd" stroke="#1e293b" strokeWidth="3" />
    <rect x="254" y="151" width="92" height="70" rx="15" fill="url(#voltmeter-case)" stroke="#a78bfa" strokeWidth="5" />
    <rect x="266" y="158" width="68" height="47" rx="10" fill="url(#voltmeter-face)" stroke="#c4b5fd" strokeWidth="2" />
    <path d="M278 188 A22 22 0 0 1 322 188" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    <path d="M282 184 L279 181 M290 172 L288 168 M300 168 V164 M310 172 L312 168 M318 184 L321 181" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
    <path d="M300 185 L312 173" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
    <circle cx="300" cy="185" r="4" fill="#7c3aed" />
    <text x="300" y="200" textAnchor="middle" fill="#4c1d95" fontSize="17" fontWeight="900">V</text>
    <text x="300" y="249" textAnchor="middle" fill="#c4b5fd" fontSize="19" fontWeight="900">VOLTMETER · PARALLEL</text>
  </svg>
)

/* V–I graph (NCERT Fig 11.3): potential difference vs current is a straight
   line through the origin — its slope equals the resistance. */
export const VIGraph = () => (
  <svg className="labeled-pulley" style={{ height: 160 }} viewBox="0 0 300 165" role="img" aria-label="A V-I graph: a straight line through the origin whose slope is the resistance">
    {/* axes */}
    <line x1="52" y1="22" x2="52" y2="140" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <line x1="52" y1="140" x2="272" y2="140" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <path d="M47 30 L52 20 L57 30" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M264 135 L274 140 L264 145" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* straight line through origin */}
    <line x1="52" y1="140" x2="248" y2="34" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
    {/* data points */}
    <circle cx="101" cy="114" r="4" fill="#facc15" />
    <circle cx="150" cy="87" r="4" fill="#facc15" />
    <circle cx="199" cy="61" r="4" fill="#facc15" />
    {/* axis + slope labels */}
    <text x="40" y="18" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">V</text>
    <text x="280" y="156" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="900">I</text>
    <text x="43" y="154" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="900">O</text>
    <text x="214" y="40" textAnchor="start" fill="#facc15" fontSize="10.5" fontWeight="900">slope = R</text>
  </svg>
)

/* Resistance factors: a long thin wire has more resistance, a short thick
   wire has less — R ∝ length ÷ area. */
export const ResistanceFactors = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="A long thin wire has more resistance; a short thick wire has less resistance">
    {/* long thin wire → more resistance */}
    <rect x="40" y="44" width="200" height="8" rx="4" fill="#fb7185" opacity="0.85" />
    <text x="140" y="33" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="900">LONG · THIN</text>
    <text x="250" y="52" textAnchor="start" fill="#fb7185" fontSize="11" fontWeight="900">more R</text>
    {/* short thick wire → less resistance */}
    <rect x="40" y="94" width="108" height="20" rx="6" fill="#34d399" opacity="0.9" />
    <text x="94" y="83" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">SHORT · THICK</text>
    <text x="164" y="109" textAnchor="start" fill="#34d399" fontSize="11" fontWeight="900">less R</text>
    {/* relation */}
    <text x="150" y="140" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="900">R ∝ length ÷ area</text>
  </svg>
)

/* What resistance IS: electrons drifting through a conductor keep colliding with
   its atoms — that opposition to the flow of charge is resistance. */
export const ResistanceConcept = () => (
  <svg className="labeled-pulley" style={{ height: 140 }} viewBox="0 0 300 140" role="img" aria-label="Electrons drifting through a conductor are slowed by collisions with its atoms — this opposition is resistance">
    {/* conductor channel */}
    <rect x="28" y="46" width="244" height="52" rx="7" fill="rgba(56,189,248,0.06)" stroke="#64748b" strokeWidth="3" />
    {/* atoms (fixed lattice) */}
    <circle cx="80" cy="62" r="9" fill="#475569" />
    <circle cx="128" cy="83" r="9" fill="#475569" />
    <circle cx="178" cy="60" r="9" fill="#475569" />
    <circle cx="222" cy="83" r="9" fill="#475569" />
    {/* electron weaving path — slowed by collisions */}
    <path d="M34 72 Q60 52 88 74 T142 72 Q170 52 198 74 T258 72" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 5" />
    <circle cx="34" cy="72" r="5" fill="#38bdf8" />
    <path d="M250 66 L260 72 L250 78" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* labels */}
    <text x="150" y="30" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">electrons drift →</text>
    <text x="150" y="124" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="900">atoms slow them = resistance</text>
  </svg>
)

/* Three resistors R1, R2, R3 joined end to end (series) with a cell — one path,
   so the same current flows through every resistor. */
export const SeriesCircuit = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="Three resistors in series with a cell: one path, same current through each">
    {/* top wires between the resistors */}
    <line x1="30" y1="45" x2="54" y2="45" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="96" y1="45" x2="129" y2="45" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="171" y1="45" x2="204" y2="45" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="246" y1="45" x2="270" y2="45" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    {/* resistors (zigzag) */}
    <path d="M54 45 l5 -9 l8 18 l8 -18 l8 18 l8 -18 l5 9" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M129 45 l5 -9 l8 18 l8 -18 l8 18 l8 -18 l5 9" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M204 45 l5 -9 l8 18 l8 -18 l8 18 l8 -18 l5 9" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="75" y="28" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">R₁</text>
    <text x="150" y="28" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">R₂</text>
    <text x="225" y="28" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">R₃</text>
    {/* side + bottom wires */}
    <line x1="30" y1="45" x2="30" y2="115" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="270" y1="45" x2="270" y2="115" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="30" y1="115" x2="140" y2="115" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="160" y1="115" x2="270" y2="115" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    {/* cell */}
    <line x1="144" y1="104" x2="144" y2="126" stroke="#e2e8f0" strokeWidth="3" />
    <line x1="156" y1="110" x2="156" y2="120" stroke="#e2e8f0" strokeWidth="8" />
    {/* current (same everywhere) */}
    <path d="M24 86 L30 74 L36 86" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="16" y="70" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">I</text>
    <text x="150" y="141" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="900">same current I everywhere</text>
  </svg>
)

/* Three resistors R1, R2, R3 across the same two points (parallel) with a cell —
   each gets the full voltage, the current divides between the branches. */
export const ParallelCircuit = () => (
  <svg className="labeled-pulley" style={{ height: 160 }} viewBox="0 0 300 160" role="img" aria-label="Three resistors in parallel between two points with a cell: same voltage, current splits">
    {/* left & right bus bars */}
    <line x1="80" y1="40" x2="80" y2="96" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="220" y1="40" x2="220" y2="96" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    {/* branch 1 */}
    <line x1="80" y1="40" x2="128" y2="40" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <line x1="170" y1="40" x2="220" y2="40" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <path d="M128 40 l5 -8 l8 16 l8 -16 l8 16 l8 -16 l5 8" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="26" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="900">R₁</text>
    {/* branch 2 */}
    <line x1="80" y1="68" x2="128" y2="68" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <line x1="170" y1="68" x2="220" y2="68" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <path d="M128 68 l5 -8 l8 16 l8 -16 l8 16 l8 -16 l5 8" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="113" y="64" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="900">R₂</text>
    {/* branch 3 */}
    <line x1="80" y1="96" x2="128" y2="96" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <line x1="170" y1="96" x2="220" y2="96" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
    <path d="M128 96 l5 -8 l8 16 l8 -16 l8 16 l8 -16 l5 8" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="118" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="900">R₃</text>
    {/* outer loop to the cell */}
    <line x1="80" y1="96" x2="80" y2="134" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="80" y1="134" x2="140" y2="134" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="160" y1="134" x2="220" y2="134" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="220" y1="96" x2="220" y2="134" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    {/* cell */}
    <line x1="144" y1="123" x2="144" y2="145" stroke="#e2e8f0" strokeWidth="3" />
    <line x1="156" y1="129" x2="156" y2="139" stroke="#e2e8f0" strokeWidth="8" />
    {/* current */}
    <path d="M74 118 L80 106 L86 118" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="66" y="104" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">I</text>
  </svg>
)

/* A resistance coil glowing with heat as current passes through it —
   the heating effect of electric current. */
export const HeatingCoil = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="Current through a resistance coil produces heat — the heating effect of electric current">
    {/* wires */}
    <line x1="24" y1="92" x2="90" y2="92" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="209" y1="92" x2="276" y2="92" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
    {/* heating coil (glowing) */}
    <path d="M90 92 l7 -15 l15 30 l15 -30 l15 30 l15 -30 l15 30 l15 -30 l15 30 l7 -15" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M90 92 l7 -15 l15 30 l15 -30 l15 30 l15 -30 l15 30 l15 -30 l15 30 l7 -15" fill="none" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    {/* heat waves */}
    <path d="M120 66 q7 -11 0 -22 q-7 -11 0 -22" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
    <path d="M150 66 q7 -11 0 -22 q-7 -11 0 -22" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
    <path d="M180 66 q7 -11 0 -22 q-7 -11 0 -22" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
    {/* current */}
    <path d="M54 86 L60 92 L54 98" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="44" y="84" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="900">I</text>
    <text x="150" y="128" textAnchor="middle" fill="#fb923c" fontSize="11" fontWeight="900">current → HEAT</text>
  </svg>
)

/* A glowing light bulb rated 60 W — electric power is the energy used per second. */
export const PowerBulb = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="A glowing light bulb rated 60 watts — electric power is the energy used per second">
    {/* glow rays */}
    <g stroke="#fde047" strokeWidth="3" strokeLinecap="round" opacity="0.65">
      <line x1="150" y1="18" x2="150" y2="4" />
      <line x1="196" y1="34" x2="206" y2="24" />
      <line x1="104" y1="34" x2="94" y2="24" />
      <line x1="214" y1="66" x2="228" y2="66" />
      <line x1="86" y1="66" x2="72" y2="66" />
    </g>
    {/* bulb glass */}
    <circle cx="150" cy="66" r="34" fill="rgba(250,204,21,0.18)" stroke="#facc15" strokeWidth="4" />
    {/* filament */}
    <path d="M138 66 l5 -9 l8 18 l9 -18 l5 9" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* base */}
    <rect x="138" y="98" width="24" height="10" rx="2" fill="#94a3b8" />
    <rect x="142" y="108" width="16" height="7" rx="2" fill="#64748b" />
    {/* wattage */}
    <text x="150" y="136" textAnchor="middle" fill="#facc15" fontSize="15" fontWeight="900">60 W</text>
  </svg>
)

/* NCERT Table 11.1 (part 1): symbols for the power source and connections —
   cell, battery, open/closed switch, wire joint, crossing wires. */
export const SymbolsSourcesSwitches = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="Circuit symbols: cell, battery, open and closed switch, wire joint, crossing wires">
    {/* Cell */}
    <line x1="33" y1="42" x2="50" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="50" y1="32" x2="50" y2="52" stroke="#e2e8f0" strokeWidth="2.5" />
    <line x1="60" y1="37" x2="60" y2="47" stroke="#e2e8f0" strokeWidth="6" />
    <line x1="60" y1="42" x2="77" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="55" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Cell</text>
    {/* Battery */}
    <line x1="124" y1="42" x2="136" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="136" y1="33" x2="136" y2="51" stroke="#e2e8f0" strokeWidth="2.5" />
    <line x1="143" y1="37" x2="143" y2="47" stroke="#e2e8f0" strokeWidth="6" />
    <line x1="150" y1="33" x2="150" y2="51" stroke="#e2e8f0" strokeWidth="2.5" />
    <line x1="157" y1="37" x2="157" y2="47" stroke="#e2e8f0" strokeWidth="6" />
    <line x1="157" y1="42" x2="176" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="150" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Battery</text>
    {/* Switch (open) */}
    <line x1="221" y1="42" x2="236" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="236" cy="42" r="2.5" fill="#94a3b8" />
    <line x1="236" y1="42" x2="252" y2="32" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="254" cy="42" r="2.5" fill="#94a3b8" />
    <line x1="254" y1="42" x2="269" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="245" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Switch (open)</text>
    {/* Switch (closed) */}
    <line x1="31" y1="104" x2="46" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="46" cy="104" r="2.5" fill="#94a3b8" />
    <line x1="46" y1="104" x2="64" y2="104" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="64" cy="104" r="2.5" fill="#94a3b8" />
    <line x1="64" y1="104" x2="79" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="55" y="128" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Switch (closed)</text>
    {/* Wire joint */}
    <line x1="130" y1="100" x2="170" y2="100" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="150" y1="100" x2="150" y2="114" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="150" cy="100" r="3.5" fill="#38bdf8" />
    <text x="150" y="128" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Wire joint</text>
    {/* Wires crossing (no join) */}
    <line x1="225" y1="100" x2="265" y2="100" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="245" y1="90" x2="245" y2="96" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M245 96 q5 4 0 8" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="245" y1="104" x2="245" y2="112" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="245" y="128" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Crossing</text>
  </svg>
)

/* NCERT Table 11.1 (part 2): symbols for the components and meters —
   bulb, resistor, rheostat, ammeter, voltmeter. */
export const SymbolsComponentsMeters = () => (
  <svg className="labeled-pulley" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="Circuit symbols: bulb, resistor, rheostat, ammeter, voltmeter">
    {/* Bulb */}
    <line x1="30" y1="42" x2="46" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="55" cy="42" r="9" fill="none" stroke="#facc15" strokeWidth="2.5" />
    <line x1="49" y1="36" x2="61" y2="48" stroke="#facc15" strokeWidth="2" />
    <line x1="61" y1="36" x2="49" y2="48" stroke="#facc15" strokeWidth="2" />
    <line x1="64" y1="42" x2="80" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="55" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Bulb</text>
    {/* Resistor */}
    <line x1="120" y1="42" x2="130" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M130 42 l4 -7 l6 14 l6 -14 l6 14 l6 -14 l4 7" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="170" y1="42" x2="180" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="150" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Resistor (R)</text>
    {/* Rheostat */}
    <line x1="215" y1="42" x2="225" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M225 42 l4 -7 l6 14 l6 -14 l6 14 l6 -14 l4 7" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="265" y1="42" x2="275" y2="42" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M230 55 L258 29" stroke="#f472b6" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M251 29 L258 29 L258 36" fill="none" stroke="#f472b6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="245" y="66" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Rheostat</text>
    {/* Ammeter */}
    <line x1="64" y1="104" x2="88" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="100" cy="104" r="12" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
    <text x="100" y="108.5" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">A</text>
    <line x1="112" y1="104" x2="136" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="100" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Ammeter</text>
    {/* Voltmeter */}
    <line x1="164" y1="104" x2="188" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="200" cy="104" r="12" fill="none" stroke="#a78bfa" strokeWidth="2.5" />
    <text x="200" y="108.5" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="900">V</text>
    <line x1="212" y1="104" x2="236" y2="104" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="200" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">Voltmeter</text>
  </svg>
)

/* Oersted's experiment: a compass needle deflects when current flows through a
   nearby wire (driven by a cell) — current produces a magnetic effect. */
export const OerstedExperiment = () => (
  <svg className="labeled-pulley oersted" style={{ height: 150 }} viewBox="0 0 300 150" role="img" aria-label="A compass needle deflects when current flows through a nearby wire driven by a cell">
    <defs>
      {/* subtle domed compass face for a touch of depth */}
      <radialGradient id="oe-face" cx="50%" cy="36%" r="72%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0b1220" />
      </radialGradient>
    </defs>

    {/* magnetic effect radiating from the wire (soft pulsing rings, behind) */}
    <circle className="oe-ring" cx="150" cy="46" r="26" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
    <circle className="oe-ring r2" cx="150" cy="46" r="26" fill="none" stroke="#38bdf8" strokeWidth="1.5" />

    {/* wire with a cell inline — long thin plate = + (right), short thick = − (left),
        so conventional current exits the + terminal and flows right through the wire */}
    <line x1="30" y1="46" x2="86" y2="46" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    <line x1="90" y1="42" x2="90" y2="50" stroke="#e2e8f0" strokeWidth="7" />
    <line x1="100" y1="38" x2="100" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
    <text x="84" y="34" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="900">−</text>
    <text x="106" y="34" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="900">+</text>
    <line x1="104" y1="46" x2="270" y2="46" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    {/* flowing current (marching dashes) over the wire */}
    <line className="oe-current" x1="104" y1="46" x2="268" y2="46" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
    {/* current arrow */}
    <path d="M185 40 L198 46 L185 52" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="191" y="28" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">current I</text>

    {/* compass */}
    <circle cx="150" cy="102" r="28" fill="url(#oe-face)" stroke="#64748b" strokeWidth="2.5" />
    {/* original N-S (faint dashed) */}
    <line x1="150" y1="78" x2="150" y2="126" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
    {/* needle — swings from the N-S line to its deflected position */}
    <g className="oe-needle">
      <line x1="134" y1="112" x2="150" y2="102" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <line x1="150" y1="102" x2="167" y2="91" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
      <circle cx="150" cy="102" r="2.5" fill="#e2e8f0" />
      <text x="177" y="88" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="900">N</text>
    </g>
    {/* curved deflection arrow */}
    <path d="M150 80 A22 22 0 0 1 169 90" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
    <path d="M165 85 L170 91 L163 92" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="146" textAnchor="middle" fill="#fb923c" fontSize="10.5" fontWeight="900">needle deflects</text>
  </svg>
)

/* A long bar magnet with iron filings arranged as short dashes along its field. */
export const BarMagnetField = () => {
  // iron filings: short dashes [cx, cy, angleDeg] tangent to the bar-magnet field
  const filings: Array<[number, number, number]> = [
    [160, 60, 0], [138, 64, -24], [182, 64, 24],
    [116, 74, -52], [204, 74, 52],
    [150, 44, -10], [170, 44, 10], [95, 92, -84], [225, 92, 84],
    [160, 136, 0], [138, 132, 24], [182, 132, -24],
    [116, 122, 52], [204, 122, -52],
    [150, 152, 10], [170, 152, -10],
  ]
  const L = 12
  return (
    <svg className="labeled-pulley" style={{ height: 160 }} viewBox="0 0 320 185" role="img" aria-label="A long bar magnet with iron filings arranged along its magnetic field">
      {filings.map(([x, y, a], i) => {
        const r = (a * Math.PI) / 180
        const dx = (L / 2) * Math.cos(r)
        const dy = (L / 2) * Math.sin(r)
        return <line key={i} x1={x - dx} y1={y - dy} x2={x + dx} y2={y + dy} stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      })}
      {/* bar magnet (long) */}
      <rect x="100" y="86" width="120" height="24" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
      <rect x="102" y="88" width="58" height="20" fill="#fb7185" opacity="0.9" />
      <rect x="160" y="88" width="58" height="20" fill="#38bdf8" opacity="0.9" />
      <text x="131" y="103" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">N</text>
      <text x="189" y="103" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">S</text>
    </svg>
  )
}

/* Magnetic field lines of a long bar magnet — nested arcs running N to S. */
export const MagneticFieldLines = () => (
  <svg className="labeled-pulley" style={{ height: 160 }} viewBox="0 0 320 185" role="img" aria-label="Magnetic field lines of a bar magnet running from the north pole to the south pole">
    {/* top arcs (N -> S) */}
    <path d="M145 86 Q160 56 175 86" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M128 86 Q160 38 192 86" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M108 88 Q160 20 212 88" fill="none" stroke="#38bdf8" strokeWidth="2" />
    {/* bottom arcs */}
    <path d="M145 110 Q160 140 175 110" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M128 110 Q160 158 192 110" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M108 108 Q160 176 212 108" fill="none" stroke="#38bdf8" strokeWidth="2" />
    {/* direction arrows (left -> right at apexes = N to S) */}
    <path d="M156 38 L166 41 L157 45" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M156 20 L166 23 L157 27" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M156 158 L166 155 L157 151" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* bar magnet (long) */}
    <rect x="100" y="86" width="120" height="24" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
    <rect x="102" y="88" width="58" height="20" fill="#fb7185" />
    <rect x="160" y="88" width="58" height="20" fill="#38bdf8" />
    <text x="131" y="103" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">N</text>
    <text x="189" y="103" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">S</text>
  </svg>
)

/* A straight vertical current-carrying wire (clearly a wire) encircled by
   magnetic field rings shown in perspective — the rings thread around the wire. */
export const StraightWireField = () => {
  const rings = [54, 96, 138] // vertical centre of each field ring
  const rx = 46
  const ry = 13
  return (
    <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 192" role="img" aria-label="A straight vertical current-carrying wire encircled by concentric magnetic field rings">
      {/* back (far) half of each ring — drawn behind the wire */}
      {rings.map((cy, i) => (
        <path key={`b${i}`} d={`M ${150 - rx} ${cy} A ${rx} ${ry} 0 0 0 ${150 + rx} ${cy}`} fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.4" />
      ))}
      {/* the wire (copper) */}
      <line x1="150" y1="14" x2="150" y2="178" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      {/* current arrow up */}
      <path d="M142 28 L150 16 L158 28" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* front (near) half of each ring — drawn on top of the wire */}
      {rings.map((cy, i) => (
        <path key={`f${i}`} d={`M ${150 - rx} ${cy} A ${rx} ${ry} 0 0 1 ${150 + rx} ${cy}`} fill="none" stroke="#38bdf8" strokeWidth="2.3" />
      ))}
      {/* field direction arrow on the front of each ring */}
      {rings.map((cy, i) => (
        <path key={`a${i}`} d={`M 165 ${cy + 7} L 174 ${cy + 11} L 165 ${cy + 15}`} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* labels */}
      <text x="150" y="11" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">current I</text>
      <text x="201" y="100" fill="#38bdf8" fontSize="10.5" fontWeight="900">field</text>
      <text x="150" y="191" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="800">straight wire · circular field</text>
    </svg>
  )
}

/* A circular current loop seen edge-on (side view) — the loop is a ring, the
   current goes out of the page on top (⊙) and into it below (⊗), and the field
   runs through the centre and loops around like a tiny bar magnet (N right, S left). */
export const CircularLoopField = () => (
  <svg className="labeled-pulley" style={{ height: 185 }} viewBox="0 0 300 195" role="img" aria-label="A current loop seen edge-on behaves like a tiny bar magnet, the field running from its N face to its S face">
    {/* external dipole field lines (N on right → S on left) */}
    <path d="M176 76 Q150 32 124 76" fill="none" stroke="#38bdf8" strokeWidth="1.9" opacity="0.75" />
    <path d="M176 116 Q150 160 124 116" fill="none" stroke="#38bdf8" strokeWidth="1.9" opacity="0.75" />
    <path d="M186 72 Q150 14 114 72" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.4" />
    <path d="M186 120 Q150 178 114 120" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.4" />
    {/* field direction arrows (N → S, pointing left over top and bottom) */}
    <path d="M150 32 L140 34 L147 41" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M150 160 L140 158 L147 151" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* axis field through the centre (S → N, pointing right) */}
    <line x1="126" y1="96" x2="182" y2="96" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M175 89 L189 96 L175 103" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    {/* the loop (copper ring) seen edge-on */}
    <ellipse cx="150" cy="96" rx="26" ry="50" fill="none" stroke="#f59e0b" strokeWidth="4.5" />
    {/* current cross-sections: top out of page (⊙), bottom into page (⊗) */}
    <circle cx="150" cy="46" r="8" fill="#0b1220" stroke="#facc15" strokeWidth="2.2" />
    <circle cx="150" cy="46" r="2.4" fill="#facc15" />
    <circle cx="150" cy="146" r="8" fill="#0b1220" stroke="#facc15" strokeWidth="2.2" />
    <path d="M145 141 L155 151 M155 141 L145 151" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
    {/* labels */}
    <text x="196" y="100" fill="#38bdf8" fontSize="12" fontWeight="900">N</text>
    <text x="96" y="100" fill="#fb7185" fontSize="12" fontWeight="900">S</text>
    <text x="150" y="191" textAnchor="middle" fill="#facc15" fontSize="10.5" fontWeight="900">loop = tiny bar magnet</text>
  </svg>
)

/* A short circular coil of several turns seen from the side — its field runs
   N → S on the OUTSIDE and S → N through the inside, like a bar magnet. */
export const CircularCoilField = () => {
  const turns = [124, 148, 172, 196] // x of each turn
  const rx = 10
  const ry = 32
  const cy = 98
  return (
    <svg className="labeled-pulley" style={{ height: 185 }} viewBox="0 0 300 195" role="img" aria-label="A short circular coil of several turns seen from the side, its field running N to S outside like a bar magnet">
      {/* external field lines: N (right) over the top and under the bottom to S (left) */}
      <path d="M196 68 Q160 26 124 68" fill="none" stroke="#38bdf8" strokeWidth="1.9" opacity="0.75" />
      <path d="M196 128 Q160 170 124 128" fill="none" stroke="#38bdf8" strokeWidth="1.9" opacity="0.75" />
      <path d="M206 66 Q160 10 114 66" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.4" />
      <path d="M206 130 Q160 182 114 130" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.4" />
      {/* field direction arrows (N → S, pointing left over top and bottom) */}
      <path d="M164 21 L156 26 L164 31" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M164 165 L156 170 L164 175" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* axis field through the coil (S → N, pointing right) */}
      <line x1="118" y1="98" x2="204" y2="98" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
      <path d="M197 91 L211 98 L197 105" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* coil turns (copper) */}
      {turns.map((x, i) => (
        <ellipse key={i} cx={x} cy={cy} rx={rx} ry={ry} fill="none" stroke="#f59e0b" strokeWidth="3.5" />
      ))}
      {/* leads */}
      <line x1="124" y1="128" x2="112" y2="152" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="196" y1="128" x2="208" y2="152" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
      {/* labels */}
      <text x="226" y="102" fill="#38bdf8" fontSize="12" fontWeight="900">N</text>
      <text x="62" y="102" fill="#fb7185" fontSize="12" fontWeight="900">S</text>
      <text x="160" y="191" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">n turns → n× field</text>
    </svg>
  )
}

/* A current-carrying solenoid (long cylindrical coil) — uniform parallel field
   inside, and a bar-magnet field (N → S) outside. */
export const SolenoidField = () => {
  const turns = [92, 112, 132, 152, 172, 192, 212, 232]
  const rx = 8
  const ry = 30
  const cy = 98
  return (
    <svg className="labeled-pulley" style={{ height: 185 }} viewBox="0 0 320 195" role="img" aria-label="A current-carrying solenoid: uniform parallel field inside and a bar-magnet field N to S outside">
      {/* external field lines: N (right) → S (left), over the top and under the bottom */}
      <path d="M232 70 Q162 22 92 70" fill="none" stroke="#38bdf8" strokeWidth="1.8" opacity="0.7" />
      <path d="M232 126 Q162 174 92 126" fill="none" stroke="#38bdf8" strokeWidth="1.8" opacity="0.7" />
      <path d="M244 68 Q162 8 80 68" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.38" />
      <path d="M244 128 Q162 182 80 128" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.38" />
      {/* external direction arrows (N → S, pointing left) */}
      <path d="M170 18 L162 23 L170 28" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M170 169 L162 174 L170 179" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* coil turns (copper cylinder) */}
      {turns.map((x, i) => (
        <ellipse key={i} cx={x} cy={cy} rx={rx} ry={ry} fill="none" stroke="#f59e0b" strokeWidth="3" />
      ))}
      {/* leads */}
      <line x1="92" y1="128" x2="80" y2="152" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="232" y1="128" x2="244" y2="152" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      {/* uniform parallel field inside (S → N, pointing right) */}
      <line x1="100" y1="88" x2="230" y2="88" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
      <line x1="100" y1="98" x2="230" y2="98" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
      <line x1="100" y1="108" x2="230" y2="108" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
      <path d="M224 83 L234 88 L224 93" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M224 93 L234 98 L224 103" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M224 103 L234 108 L224 113" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* labels */}
      <text x="258" y="102" fill="#38bdf8" fontSize="12" fontWeight="900">N</text>
      <text x="56" y="102" fill="#fb7185" fontSize="12" fontWeight="900">S</text>
      <text x="162" y="191" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="900">uniform field inside</text>
    </svg>
  )
}

/* An electromagnet: a solenoid wound on a soft iron core, which becomes a strong
   temporary magnet when current flows. */
export const Electromagnet = () => {
  const turns = [100, 122, 144, 166, 188, 210]
  const rx = 8
  const ry = 28
  const cy = 96
  return (
    <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 320 190" role="img" aria-label="An electromagnet: a solenoid wound on a soft iron core, magnetised when current flows">
      {/* faint field showing it is now magnetised (N → S) */}
      <path d="M224 80 Q155 42 86 80" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.4" />
      {/* soft iron core */}
      <rect x="66" y="86" width="178" height="20" rx="6" fill="#64748b" />
      <text x="155" y="100" textAnchor="middle" fill="#0b1220" fontSize="9.5" fontWeight="900">soft iron core</text>
      {/* N / S on the core ends */}
      <text x="252" y="101" fill="#38bdf8" fontSize="12" fontWeight="900">N</text>
      <text x="52" y="101" fill="#fb7185" fontSize="12" fontWeight="900">S</text>
      {/* coil turns over the core */}
      {turns.map((x, i) => (
        <ellipse key={i} cx={x} cy={cy} rx={rx} ry={ry} fill="none" stroke="#f59e0b" strokeWidth="3" />
      ))}
      {/* leads down to the cell */}
      <line x1="100" y1="123" x2="100" y2="158" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="210" y1="123" x2="210" y2="158" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="158" x2="138" y2="158" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <line x1="172" y1="158" x2="210" y2="158" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      {/* cell */}
      <line x1="146" y1="148" x2="146" y2="168" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="158" y1="152" x2="158" y2="164" stroke="#e2e8f0" strokeWidth="7" />
      {/* label */}
      <text x="160" y="186" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">current ON → electromagnet</text>
    </svg>
  )
}

/* The clean textbook picture: a straight wire carries current to the right
   through a field that points into the page (⊗) — it feels an upward force.
   Current, field and force are mutually perpendicular. */
export const ForceOnConductor = () => {
  const xs = [42, 80, 118, 182, 220, 258]
  const ys = [50, 72, 122, 144]
  const field: Array<[number, number]> = []
  for (const y of ys) for (const x of xs) field.push([x, y])
  return (
    <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 185" role="img" aria-label="A straight wire carrying current to the right in a magnetic field pointing into the page feels an upward force">
      {/* magnetic field into the page (⊗ grid) */}
      {field.map(([x, y], i) => (
        <g key={i} stroke="#60a5fa" strokeWidth="1.4" opacity="0.6">
          <circle cx={x} cy={y} r="5.5" fill="none" />
          <line x1={x - 3.8} y1={y - 3.8} x2={x + 3.8} y2={y + 3.8} />
          <line x1={x + 3.8} y1={y - 3.8} x2={x - 3.8} y2={y + 3.8} />
        </g>
      ))}
      {/* the wire carrying current to the right */}
      <line x1="24" y1="97" x2="262" y2="97" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M252 90 L268 97 L252 104" fill="none" stroke="#facc15" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="60" y="114" fill="#facc15" fontSize="10.5" fontWeight="900">current I →</text>
      {/* force (up) */}
      <line x1="150" y1="90" x2="150" y2="36" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
      <path d="M141 50 L150 34 L159 50" fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="162" y="44" fill="#34d399" fontSize="12" fontWeight="900">Force</text>
      {/* field label */}
      <text x="150" y="178" textAnchor="middle" fill="#60a5fa" fontSize="10" fontWeight="900">⊗ field into the page</text>
    </svg>
  )
}

/* Fleming's left-hand rule — thumb = force, first finger = field, second finger
   = current, all mutually perpendicular. */
export const FlemingLeftHand = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 185" role="img" aria-label="Fleming's left-hand rule: thumb is force, first finger is field, second finger is current, mutually perpendicular">
    {/* Force — thumb, up */}
    <line x1="150" y1="100" x2="150" y2="44" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
    <path d="M142 56 L150 42 L158 56" fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="32" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">Force (thumb)</text>
    {/* Field — first finger, left */}
    <line x1="150" y1="100" x2="66" y2="100" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
    <path d="M78 92 L64 100 L78 108" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="58" y="123" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">Field</text>
    <text x="58" y="136" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="800">first finger</text>
    {/* Current — second finger, down-right (toward viewer) */}
    <line x1="150" y1="100" x2="222" y2="150" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
    <path d="M206 143 L224 152 L210 158" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="232" y="155" fill="#facc15" fontSize="11" fontWeight="900">Current</text>
    <text x="232" y="168" fill="#facc15" fontSize="8.5" fontWeight="800">middle finger</text>
    {/* origin */}
    <circle cx="150" cy="100" r="4" fill="#e2e8f0" />
  </svg>
)

/* A domestic circuit: live, neutral and earth wires, a fuse on the live wire,
   and appliances connected in parallel across live and neutral. */
export const DomesticCircuit = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 320 190" role="img" aria-label="A domestic circuit with live, neutral and earth wires and appliances connected in parallel">
    {/* live wire (red) with a fuse */}
    <line x1="58" y1="48" x2="296" y2="48" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="70" y="42" width="26" height="12" rx="2" fill="#0b1220" stroke="#facc15" strokeWidth="2" />
    <text x="83" y="34" textAnchor="middle" fill="#facc15" fontSize="8.5" fontWeight="800">fuse</text>
    <text x="52" y="52" textAnchor="end" fill="#fb7185" fontSize="10" fontWeight="900">Live</text>
    {/* neutral wire (grey) */}
    <line x1="58" y1="128" x2="296" y2="128" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
    <text x="52" y="132" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="900">Neutral</text>
    {/* appliances in parallel */}
    <line x1="150" y1="48" x2="150" y2="72" stroke="#e2e8f0" strokeWidth="2" />
    <circle cx="150" cy="88" r="16" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
    <path d="M143 83 L157 93 M157 83 L143 93" stroke="#38bdf8" strokeWidth="1.8" />
    <line x1="150" y1="104" x2="150" y2="128" stroke="#e2e8f0" strokeWidth="2" />
    <line x1="230" y1="48" x2="230" y2="72" stroke="#e2e8f0" strokeWidth="2" />
    <circle cx="230" cy="88" r="16" fill="none" stroke="#34d399" strokeWidth="2.5" />
    <path d="M223 83 L237 93 M237 83 L223 93" stroke="#34d399" strokeWidth="1.8" />
    <line x1="230" y1="104" x2="230" y2="128" stroke="#e2e8f0" strokeWidth="2" />
    {/* supply label */}
    <text x="214" y="36" textAnchor="middle" fill="#facc15" fontSize="10" fontWeight="900">220 V · 50 Hz AC</text>
    {/* earth wire (green) to ground */}
    <line x1="58" y1="158" x2="266" y2="158" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
    <text x="52" y="162" textAnchor="end" fill="#34d399" fontSize="10" fontWeight="900">Earth</text>
    <line x1="266" y1="152" x2="266" y2="166" stroke="#34d399" strokeWidth="2" />
    <line x1="257" y1="166" x2="275" y2="166" stroke="#34d399" strokeWidth="2" />
    <line x1="260" y1="171" x2="272" y2="171" stroke="#34d399" strokeWidth="2" />
    <line x1="263" y1="176" x2="269" y2="176" stroke="#34d399" strokeWidth="2" />
    <text x="150" y="186" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="800">appliances in parallel</text>
  </svg>
)

/* Earthing: the metal body of an appliance is joined to the earth wire, which
   runs to a plate deep in the ground — leakage current escapes safely. */
export const Earthing = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 185" role="img" aria-label="An appliance metal body connected to the earth wire running to a plate in the ground for safety">
    {/* live & neutral into the appliance */}
    <line x1="120" y1="22" x2="120" y2="54" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
    <line x1="150" y1="22" x2="150" y2="54" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
    <text x="120" y="16" textAnchor="middle" fill="#fb7185" fontSize="8.5" fontWeight="800">Live</text>
    <text x="150" y="16" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="800">Neutral</text>
    {/* appliance metal body */}
    <rect x="86" y="54" width="128" height="56" rx="6" fill="#64748b" stroke="#94a3b8" strokeWidth="2" />
    <text x="150" y="86" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="900">metal body</text>
    {/* earth wire from body to ground */}
    <line x1="200" y1="110" x2="200" y2="150" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
    <text x="236" y="134" fill="#34d399" fontSize="9.5" fontWeight="900">earth wire</text>
    {/* ground plate symbol */}
    <line x1="178" y1="150" x2="222" y2="150" stroke="#34d399" strokeWidth="2.5" />
    <line x1="184" y1="157" x2="216" y2="157" stroke="#34d399" strokeWidth="2.5" />
    <line x1="190" y1="164" x2="210" y2="164" stroke="#34d399" strokeWidth="2.5" />
    <line x1="196" y1="171" x2="204" y2="171" stroke="#34d399" strokeWidth="2.5" />
    {/* label */}
    <text x="150" y="182" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="800">leakage current → earth → no shock</text>
  </svg>
)

/* A three-pin plug — earth pin on top (bigger), live and neutral below, each in
   its wire colour: live red, neutral black/grey, earth green. */
export const ThreePinPlug = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 185" role="img" aria-label="A three-pin plug: earth pin on top, live and neutral pins below, each in its wire colour">
    {/* pins (drawn before the body so the body covers their base) */}
    <rect x="141" y="18" width="18" height="36" rx="3" fill="#34d399" />
    <rect x="106" y="30" width="15" height="28" rx="3" fill="#fb7185" />
    <rect x="179" y="30" width="15" height="28" rx="3" fill="#cbd5e1" />
    {/* plug body */}
    <rect x="88" y="52" width="124" height="84" rx="18" fill="#1f2937" stroke="#64748b" strokeWidth="2.5" />
    {/* cable out the bottom */}
    <rect x="138" y="134" width="24" height="26" rx="6" fill="#334155" />
    <line x1="150" y1="160" x2="150" y2="176" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
    {/* labels */}
    <text x="150" y="12" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="900">Earth</text>
    <text x="92" y="28" textAnchor="middle" fill="#fb7185" fontSize="9.5" fontWeight="900">Live</text>
    <text x="208" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="900">Neutral</text>
    <text x="150" y="100" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="800">3-pin plug</text>
  </svg>
)

/* A fuse — a thin wire that stays intact at normal current but melts and breaks
   the circuit when the current is too high (overload / short-circuit). */
export const FuseDiagram = () => (
  <svg className="labeled-pulley" style={{ height: 180 }} viewBox="0 0 300 185" role="img" aria-label="A fuse: its thin wire stays intact at normal current but melts and breaks when the current is too high">
    {/* Fuse 1 — normal */}
    <rect x="70" y="48" width="160" height="26" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
    <rect x="62" y="52" width="16" height="18" rx="3" fill="#94a3b8" />
    <rect x="222" y="52" width="16" height="18" rx="3" fill="#94a3b8" />
    <line x1="78" y1="61" x2="222" y2="61" stroke="#facc15" strokeWidth="2" />
    <text x="150" y="40" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="900">normal → wire intact</text>
    {/* Fuse 2 — blown */}
    <rect x="70" y="118" width="160" height="26" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
    <rect x="62" y="122" width="16" height="18" rx="3" fill="#94a3b8" />
    <rect x="222" y="122" width="16" height="18" rx="3" fill="#94a3b8" />
    {/* broken wire with a gap + melt blobs */}
    <line x1="78" y1="131" x2="138" y2="131" stroke="#fb7185" strokeWidth="2" />
    <line x1="162" y1="131" x2="222" y2="131" stroke="#fb7185" strokeWidth="2" />
    <circle cx="140" cy="131" r="2.6" fill="#fb7185" />
    <circle cx="160" cy="131" r="2.6" fill="#fb7185" />
    {/* spark */}
    <path d="M147 123 L151 131 L145 133 L153 141" fill="none" stroke="#facc15" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <text x="150" y="110" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="900">overload → wire melts & breaks</text>
    {/* bottom label */}
    <text x="150" y="172" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="800">the fuse breaks the circuit to protect it</text>
  </svg>
)

/* Right-hand thumb rule: thumb along the current, fingers curl in the field. */
export const RightHandThumbRule = () => (
  <svg className="labeled-pulley" style={{ height: 175 }} viewBox="0 0 300 185" role="img" aria-label="Right-hand thumb rule: the thumb points along the current while the fingers curl in the magnetic field direction">
    {/* wire */}
    <line x1="150" y1="16" x2="150" y2="172" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    {/* current arrow up */}
    <path d="M142 30 L150 18 L158 30" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* thumb (up, along current) */}
    <rect x="159" y="50" width="10" height="38" rx="5" fill="#fbbf24" transform="rotate(-8 164 69)" />
    {/* curling fingers = field (arcs wrapping over the front) */}
    <path d="M198 104 Q150 82 102 104" fill="none" stroke="#fbbf24" strokeWidth="6.5" strokeLinecap="round" opacity="0.9" />
    <path d="M200 118 Q150 96 100 118" fill="none" stroke="#fbbf24" strokeWidth="6.5" strokeLinecap="round" opacity="0.72" />
    <path d="M202 132 Q150 110 98 132" fill="none" stroke="#fbbf24" strokeWidth="6.5" strokeLinecap="round" opacity="0.54" />
    {/* field direction arrowhead at the fingertips */}
    <path d="M110 98 L100 104 L111 109" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    {/* labels */}
    <text x="150" y="12" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">current I · thumb</text>
    <text x="150" y="182" textAnchor="middle" fill="#fbbf24" fontSize="10.5" fontWeight="900">fingers curl = field</text>
  </svg>
)
