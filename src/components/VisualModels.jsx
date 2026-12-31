// Bespoke flat & isometric geometric vector models ("平面图形建模")
// Archival Swiss industrial-design palette inspired by Teenage Engineering & Stripe:
// Warm paper (#FAF8F4 / #F3F0E9), deep ink (#13263A), structural slate (#607284),
// architectural teal (#0A6C67), steel blue (#175B9D), and restrained terracotta (#C4532E).

function DraftingPlate({ id, w, h, fig, unit, dark = false }) {
  const bg = dark ? '#091524' : '#FAF8F4'
  const dot = dark ? 'rgba(148,163,184,0.18)' : '#D6D1C6'
  const tick = dark ? 'rgba(148,163,184,0.32)' : '#C8C2B5'
  const label = dark ? 'rgba(148,163,184,0.7)' : '#837E73'
  return (
    <>
      <defs>
        <pattern id={`dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill={dot} />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={bg} />
      <rect width={w} height={h} fill={`url(#dots-${id})`} opacity={dark ? '0.6' : '0.85'} />
      {/* Subtle architectural corner registration marks */}
      <g stroke={tick} strokeWidth="0.9" fill="none">
        <path d="M 10 18 L 10 10 L 18 10" />
        <path d={`M ${w - 18} 10 L ${w - 10} 10 L ${w - 10} 18`} />
        <path d={`M 10 ${h - 18} L 10 ${h - 10} L 18 ${h - 10}`} />
        <path d={`M ${w - 18} ${h - 10} L ${w - 10} ${h - 10} L ${w - 10} ${h - 18}`} />
      </g>
      {fig && (
        <text x="18" y="21" fontSize="8.5" fontWeight="600" fill={label} fontFamily="monospace" letterSpacing="0.08em">
          {fig}
        </text>
      )}
      {unit && (
        <text x={w - 18} y="21" textAnchor="end" fontSize="8" fill={label} fontFamily="monospace" letterSpacing="0.06em">
          {unit}
        </text>
      )}
    </>
  )
}

export function ResearchVisual({ index }) {
  if (index === 0) {
    // 01: 3D Vision & Affordance Grounding — isometric block with cast shadow, bore axis & SE(3) triad
    return (
      <svg className="vec-model" viewBox="0 0 320 156" role="img" aria-label="3D geometry and functional affordance schematic">
        <DraftingPlate id="rv0" w={320} h={156} fig="FIG 01 · AFFORDANCE" unit="SE(3)" />

        {/* Soft isometric ground shadow */}
        <polygon points="164,138 232,107 166,77 98,108" fill="#13263A" opacity="0.075" />

        {/* Isometric base solid (unified top-left lighting: top light, left mid, right shadow) */}
        <polygon points="160,96 222,68 222,106 160,134" fill="#D1DCE6" stroke="#13263A" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="160,96 98,68 98,106 160,134" fill="#EFECE4" stroke="#13263A" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Highlighted planar support affordance surface */}
        <polygon points="160,40 222,68 160,96 98,68" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.65" strokeLinejoin="round" />
        {/* Subtle inner bevel hairline */}
        <polygon points="160,46 211,68 160,90 109,68" fill="none" stroke="#0A6C67" strokeWidth="0.65" opacity="0.45" />

        {/* Functional port ellipse + insertion bore */}
        <ellipse cx="160" cy="68" rx="22" ry="10.5" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.65" />
        <ellipse cx="160" cy="68" rx="13" ry="6" fill="none" stroke="#0A6C67" strokeWidth="0.9" strokeDasharray="3 2.5" />

        {/* Floating cylindrical peg aligning along Z axis */}
        <g className="vec-float-y">
          <path d="M 149 22 L 149 44 A 11 5 0 0 0 171 44 L 171 22 Z" fill="#13263A" />
          <path d="M 160 27 L 160 49 A 11 5 0 0 0 171 44 L 171 22 Z" fill="#0B1928" opacity="0.35" />
          <ellipse cx="160" cy="22" rx="11" ry="5" fill="#2A4969" stroke="#13263A" strokeWidth="1.2" />
        </g>
        <line x1="160" y1="47" x2="160" y2="66" stroke="#C4532E" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="160" cy="68" r="3" fill="#C4532E" />

        {/* SE(3) local frame triad on left */}
        <g transform="translate(44, 114)">
          <line x1="0" y1="0" x2="26" y2="11" stroke="#C4532E" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="24" y2="-11" stroke="#0A6C67" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="-28" stroke="#175B9D" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2.6" fill="#13263A" />
          <text x="-4" y="23" fontSize="8.5" fontWeight="600" fill="#607284" fontFamily="monospace">FRAME</text>
        </g>

        {/* Precision drafting dimension ticks */}
        <g stroke="#837E73" strokeWidth="0.8">
          <line x1="234" y1="68" x2="234" y2="106" />
          <line x1="230" y1="68" x2="238" y2="68" />
          <line x1="230" y1="106" x2="238" y2="106" />
        </g>
        <text x="242" y="90" fontSize="9.5" fill="#475569" fontFamily="monospace">Δz</text>
      </svg>
    )
  }

  if (index === 1) {
    // 02: Real2Code2Sim & Digital Twins — point cloud -> procedural code -> parallel perturbed twins
    return (
      <svg className="vec-model" viewBox="0 0 320 156" role="img" aria-label="Real to code to parallel digital twins schematic">
        <DraftingPlate id="rv1" w={320} h={156} fig="FIG 02 · REAL2CODE2SIM" unit="W(θ)" />

        {/* Left: Metric point cloud card with cast shadow */}
        <g transform="translate(24, 34)">
          <rect x="3" y="4" width="76" height="92" rx="7" fill="#13263A" opacity="0.06" />
          <rect x="0" y="0" width="76" height="92" rx="7" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.15" />
          {[
            [20, 26], [30, 22], [42, 24], [52, 30], [24, 38], [36, 35], [48, 40],
            [18, 50], [31, 48], [44, 52], [56, 48], [26, 62], [38, 60], [50, 64],
            [32, 72], [44, 74], [22, 70],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 2.4 : 1.7} fill={idx === 5 ? '#C4532E' : idx % 4 === 0 ? '#0A6C67' : '#13263A'} opacity={0.48 + (idx % 5) * 0.12} />
          ))}
          <text x="38" y="85" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#607284" fontFamily="monospace">RGB-D</text>
        </g>

        <path className="vec-dash" d="M 104 80 L 126 80" stroke="#0A6C67" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Center: Parametric code block */}
        <g transform="translate(130, 42)">
          <rect x="3" y="4" width="64" height="76" rx="7" fill="#13263A" opacity="0.12" />
          <rect x="0" y="0" width="64" height="76" rx="7" fill="#13263A" />
          <text x="32" y="34" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#6CE5D1" fontFamily="monospace">{'{ θ }'}</text>
          <line x1="14" y1="48" x2="50" y2="48" stroke="#607284" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="14" y1="56" x2="39" y2="56" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <text x="32" y="69" textAnchor="middle" fontSize="7.5" fill="#CBD5E1" fontFamily="monospace">SOURCE</text>
        </g>

        <path className="vec-dash" d="M 198 80 L 220 80" stroke="#0A6C67" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Right: 3 layered parallel perturbed twins */}
        <g transform="translate(224, 28)">
          <rect x="18" y="6" width="54" height="74" rx="7" fill="#E3F2F0" stroke="#0A6C67" strokeWidth="1" opacity="0.7" />
          <rect x="9" y="14" width="54" height="74" rx="7" fill="#EAF2FA" stroke="#175B9D" strokeWidth="1.15" opacity="0.88" />
          <rect x="0" y="22" width="54" height="74" rx="7" fill="#FDFCFA" stroke="#13263A" strokeWidth="1.55" />
          <ellipse cx="27" cy="79" rx="12" ry="3.2" fill="#13263A" opacity="0.08" />
          <path d="M 16 47 L 19 75 L 35 75 L 38 47 Z" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.3" />
          <ellipse cx="27" cy="47" rx="11" ry="3.5" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.3" />
          <text x="27" y="90" textAnchor="middle" fontSize="8" fontWeight="600" fill="#13263A" fontFamily="monospace">T₁…Tₖ</text>
        </g>
      </svg>
    )
  }

  // 03: Embodied VLA & Audited Control — dual-arm kinematics + smooth chunk trajectory
  return (
    <svg className="vec-model" viewBox="0 0 320 156" role="img" aria-label="Dual-arm VLA closed-loop trajectory schematic">
      <DraftingPlate id="rv2" w={320} h={156} fig="FIG 03 · CLOSED-LOOP" unit="200 HZ" />

      {/* Tabletop & cast shadows */}
      <line x1="22" y1="124" x2="298" y2="124" stroke="#C8C2B5" strokeWidth="1.4" />
      <ellipse cx="160" cy="124" rx="22" ry="4" fill="#13263A" opacity="0.08" />

      {/* Left arm links */}
      <g stroke="#13263A" strokeLinecap="round" strokeLinejoin="round">
        <rect x="38" y="114" width="30" height="10" rx="3" fill="#13263A" />
        <line x1="53" y1="114" x2="72" y2="68" strokeWidth="5.2" />
        <line x1="72" y1="68" x2="116" y2="60" strokeWidth="4" />
        <circle cx="72" cy="68" r="4.5" fill="#FAF8F4" strokeWidth="2" />
        <circle cx="116" cy="60" r="3.6" fill="#0A6C67" stroke="#0A6C67" />
      </g>

      {/* Right arm links */}
      <g stroke="#13263A" strokeLinecap="round" strokeLinejoin="round">
        <rect x="252" y="114" width="30" height="10" rx="3" fill="#13263A" />
        <line x1="267" y1="114" x2="246" y2="70" strokeWidth="5.2" />
        <line x1="246" y1="70" x2="204" y2="62" strokeWidth="4" />
        <circle cx="246" cy="70" r="4.5" fill="#FAF8F4" strokeWidth="2" />
        <circle cx="204" cy="62" r="3.6" fill="#175B9D" stroke="#175B9D" />
      </g>

      {/* Target object & smooth action-chunk arc */}
      <rect x="148" y="96" width="24" height="28" rx="4" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.5" />
      <path
        className="vec-dash"
        d="M 118 60 C 140 30, 180 30, 202 62"
        fill="none"
        stroke="#0A6C67"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle cx="160" cy="37" r="4.2" fill="#C4532E" className="vec-pulse" />
      <text x="160" y="142" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#607284" fontFamily="monospace">RTC · SYSTEM-2 HARNESS</text>
    </svg>
  )
}

export function ExperienceThumb({ slug }) {
  if (slug === 'abb') {
    // Conceptual isometric Real2Code2Sim plate (100% generic, confidentiality-safe)
    return (
      <svg className="exp-thumb-svg" viewBox="0 0 240 168" role="img" aria-label="Isometric Real2Sim digital twin illustration">
        <DraftingPlate id="ex-abb" w={240} h={168} fig="PLATE 01" unit="REAL2SIM" />

        {/* Isometric drafting plane */}
        <path d="M 32 118 L 120 76 L 208 118 L 120 154 Z" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.15" />
        <line x1="76" y1="97" x2="164" y2="136" stroke="#EAE6DC" strokeWidth="0.9" />
        <line x1="164" y1="97" x2="76" y2="136" stroke="#EAE6DC" strokeWidth="0.9" />

        {/* Ground cast shadows */}
        <polygon points="103,130 144,111 105,94 64,113" fill="#13263A" opacity="0.08" />
        <ellipse cx="162" cy="106" rx="17" ry="7.5" fill="#13263A" opacity="0.08" />

        {/* Parametric cube (3-tone unified top-left light) */}
        <polygon points="100,104 142,85 142,110 100,129" fill="#CFDCE7" stroke="#13263A" strokeWidth="1.45" strokeLinejoin="round" />
        <polygon points="100,104 62,86 62,111 100,129" fill="#EFECE4" stroke="#13263A" strokeWidth="1.45" strokeLinejoin="round" />
        <polygon points="100,68 142,85 100,104 62,86" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.55" strokeLinejoin="round" />

        {/* Generic cylindrical vessel with focal terracotta port */}
        <path d="M 146 66 L 146 100 A 16 7.5 0 0 0 178 100 L 178 66 Z" fill="#FDFCFA" stroke="#13263A" strokeWidth="1.45" />
        <path d="M 162 73.5 L 162 107.5 A 16 7.5 0 0 0 178 100 L 178 66 Z" fill="#D1DCE6" opacity="0.45" />
        <ellipse cx="162" cy="66" rx="16" ry="7" fill="#E3F2F0" stroke="#0A6C67" strokeWidth="1.55" />
        <ellipse cx="162" cy="66" rx="7" ry="3.2" fill="none" stroke="#C4532E" strokeWidth="1.4" className="vec-pulse" />

        {/* Constraint arc */}
        <path className="vec-dash" d="M 100 84 Q 130 36, 162 62" fill="none" stroke="#0A6C67" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="100" cy="84" r="3.2" fill="#0A6C67" />
        <text x="18" y="37" fontSize="9" fontWeight="600" fill="#0A6C67" fontFamily="monospace">TWIN FAMILY · {'{T₁…Tₖ}'}</text>
      </svg>
    )
  }

  // ShareTronic: Clean geometric Unitree Go2 quadruped profile + animated lidar rays + occupancy grid
  return (
    <svg className="exp-thumb-svg" viewBox="0 0 240 168" role="img" aria-label="Quadruped robot RL navigation with lidar schematic">
      <DraftingPlate id="ex-st" w={240} h={168} fig="PLATE 02" unit="ROS2" />

      {/* Ground baseline & quadruped shadow */}
      <line x1="18" y1="134" x2="222" y2="134" stroke="#C8C2B5" strokeWidth="1.35" />
      <ellipse cx="82" cy="134" rx="38" ry="4" fill="#13263A" opacity="0.08" />

      {/* Occupancy grid cells */}
      <g opacity="0.88">
        {[0, 1, 2].map((col) =>
          [0, 1, 2].map((row) => {
            const hot = (col === 1 && row === 1) || (col === 2 && row === 0)
            return (
              <rect
                key={`${col}-${row}`}
                x={160 + col * 17}
                y={68 + row * 17}
                width="14.5"
                height="14.5"
                rx="2.5"
                fill={hot ? '#FADAD0' : '#ECEAE2'}
                stroke={hot ? '#C4532E' : '#D2CCC0'}
                strokeWidth="0.95"
              />
            )
          })
        )}
      </g>

      {/* Lidar cone */}
      <path d="M 108 88 L 190 52 A 86 86 0 0 1 190 120 Z" fill="#0A6C67" opacity="0.1" />
      <line className="vec-dash" x1="108" y1="88" x2="176" y2="75" stroke="#0A6C67" strokeWidth="1.3" strokeDasharray="4 3" />
      <line className="vec-dash" x1="108" y1="88" x2="180" y2="92" stroke="#0A6C67" strokeWidth="1.3" strokeDasharray="4 3" />
      <line className="vec-dash" x1="108" y1="88" x2="172" y2="112" stroke="#0A6C67" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Geometric Go2 silhouette */}
      <g stroke="#13263A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="56,100 47,116 52,133" fill="none" />
        <polyline points="65,100 59,117 65,133" fill="none" stroke="#607284" />
        <polyline points="97,100 91,117 97,133" fill="none" stroke="#607284" />
        <polyline points="104,100 112,116 107,133" fill="none" />
      </g>
      <rect x="48" y="81" width="64" height="21" rx="6" fill="#13263A" />
      <circle cx="107" cy="88" r="4.2" fill="#6CE5D1" />
      <rect x="64" y="75" width="24" height="6" rx="2" fill="#0A6C67" />

      <circle cx="184" cy="93" r="5" fill="#C4532E" className="vec-pulse" />
      <text x="18" y="37" fontSize="9" fontWeight="600" fill="#0A6C67" fontFamily="monospace">UNITREE GO2 · ISAAC LAB</text>
    </svg>
  )
}

export function ProjectVisual({ slug, dark = false }) {
  const bg = dark ? '#091524' : '#FAF8F4'
  const ink = dark ? '#E8F0F8' : '#13263A'
  const sub = dark ? '#8EA7BF' : '#607284'
  const grid = dark ? 'rgba(148,163,184,0.16)' : '#DFDBD1'
  const teal = dark ? '#6CE5D1' : '#0A6C67'
  const blue = dark ? '#7DD3FC' : '#175B9D'
  const accent = dark ? '#F59E0B' : '#C4532E'

  if (slug === 'clean2clutter') {
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="Bimanual VLA clean vs randomized success chart">
        <DraftingPlate id={`pv-c2c-${dark}`} w={420} h={144} fig="FIG 01 · AUDIT" unit="N=8,000" dark={dark} />
        <line x1="28" y1="110" x2="392" y2="110" stroke={grid} strokeWidth="1.2" />
        <line x1="28" y1="70" x2="392" y2="70" stroke={grid} strokeWidth="0.8" strokeDasharray="3 3" />
        <line x1="28" y1="34" x2="392" y2="34" stroke={grid} strokeWidth="0.8" strokeDasharray="3 3" />

        <rect x="46" y="40" width="54" height="70" rx="4" fill={blue} opacity="0.9" />
        <text x="73" y="33" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={ink} fontFamily="monospace">82.2%</text>
        <text x="73" y="126" textAnchor="middle" fontSize="9.5" fill={sub} fontFamily="monospace">C2C CLEAN</text>

        <rect x="134" y="69" width="54" height="41" rx="4" fill={sub} opacity="0.38" />
        <rect x="134" y="59" width="54" height="12" rx="3" fill={teal} />
        <text x="161" y="51" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={teal} fontFamily="monospace">57.3%</text>
        <text x="161" y="126" textAnchor="middle" fontSize="9.5" fill={sub} fontFamily="monospace">C2R CLUTTER</text>

        <g transform="translate(226, 34)">
          <rect width="166" height="74" rx="8" fill={dark ? 'rgba(255,255,255,0.045)' : '#FDFCFA'} stroke={grid} />
          <text x="14" y="22" fontSize="9" fill={sub} fontFamily="monospace">SCENE-LOCKED DELTA</text>
          <text x="14" y="47" fontSize="20" fontWeight="600" fill={teal} fontFamily="monospace">+7.21 pp</text>
          <text x="14" y="64" fontSize="9" fill={accent} fontFamily="monospace">8,000 LOCAL ROLLOUTS</text>
        </g>
      </svg>
    )
  }

  if (slug === 'lingbot') {
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="200 Hz DAgger and real-time chunking smoothing visualization">
        <DraftingPlate id="pv-lb" w={420} h={144} fig="FIG 02 · 200 HZ RTC" unit="646 DEMOS" />
        <line x1="24" y1="76" x2="294" y2="76" stroke={grid} strokeWidth="1" strokeDasharray="3 3" />

        <polyline
          points="28,96 44,64 58,102 74,54 92,90 108,48 126,82 142,42 160,78 176,46 194,74 212,50 230,80 248,52 266,84 284,60"
          fill="none"
          stroke={accent}
          strokeWidth="1.3"
          opacity="0.48"
        />
        <path
          d="M 28 90 C 76 68, 112 52, 160 58 C 208 64, 240 68, 286 70"
          fill="none"
          stroke={teal}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {[28, 112, 198, 286].map((x, idx) => (
          <circle key={idx} cx={x} cy={[90, 57, 62, 70][idx]} r="4" fill={bg} stroke={teal} strokeWidth="2" />
        ))}

        <g transform="translate(304, 34)">
          <rect x="3" y="4" width="94" height="84" rx="8" fill="#13263A" opacity="0.06" />
          <rect width="94" height="84" rx="8" fill="#FDFCFA" stroke={grid} />
          <text x="47" y="24" textAnchor="middle" fontSize="8.5" fill={sub} fontFamily="monospace">PRELIM</text>
          <text x="47" y="48" textAnchor="middle" fontSize="18" fontWeight="600" fill={ink} fontFamily="monospace">#6</text>
          <text x="47" y="62" textAnchor="middle" fontSize="8.5" fill={sub} fontFamily="monospace">/ 1,855</text>
          <text x="47" y="76" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={teal} fontFamily="monospace">EXCELLENCE</text>
        </g>
      </svg>
    )
  }

  if (slug === 'rna') {
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="RNA 3D helical backbone and SE(3) rigid frames">
        <DraftingPlate id="pv-rna" w={420} h={144} fig="FIG 03 · SE(3) RNA" unit="C80 SPLIT" />
        <path d="M 30 92 C 72 34, 116 34, 158 92 C 200 138, 242 34, 284 82" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 30 62 C 72 118, 116 118, 158 62 C 200 18, 242 118, 284 70" fill="none" stroke={teal} strokeWidth="2" strokeDasharray="5 3" strokeLinecap="round" />
        {[64, 98, 130, 188, 224, 256].map((x, idx) => (
          <g key={idx}>
            <line x1={x} y1={50 + (idx % 2) * 8} x2={x} y2={100 - (idx % 2) * 8} stroke={blue} strokeWidth="1.25" opacity="0.6" />
            <polygon points={`${x - 5},${76} ${x + 5},${71} ${x + 2},${82}`} fill={idx % 2 === 0 ? teal : accent} opacity="0.88" />
          </g>
        ))}
        <g transform="translate(310, 34)">
          <rect x="3" y="4" width="88" height="80" rx="8" fill="#13263A" opacity="0.06" />
          <rect width="88" height="80" rx="8" fill="#FDFCFA" stroke={grid} />
          {[0, 1, 2, 3].map((c) =>
            [0, 1, 2].map((r) => (
              <rect
                key={`${c}-${r}`}
                x={14 + c * 16}
                y={14 + r * 14}
                width="10"
                height="10"
                rx="2"
                fill={(c + r) % 3 === 0 ? teal : '#E2DDD2'}
              />
            ))
          )}
          <text x="44" y="71" textAnchor="middle" fontSize="9" fontWeight="600" fill={ink} fontFamily="monospace">1.08 Å MAE</text>
        </g>
      </svg>
    )
  }

  if (slug === 'dice') {
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="Isometric 6-dice robotic stack and sub-millimeter calibration grid">
        <DraftingPlate id="pv-dice" w={420} h={144} fig="FIG 04 · CALIBRATION" unit="0.740 MM" />
        <g transform="translate(26, 34)" stroke={blue} strokeWidth="0.95" opacity="0.6">
          <polygon points="18,16 116,8 134,82 4,76" fill="#FDFCFA" stroke={ink} strokeWidth="1.25" opacity="1" />
          <line x1="50" y1="13" x2="46" y2="78" />
          <line x1="84" y1="10" x2="90" y2="80" />
          <line x1="12" y1="44" x2="125" y2="44" />
          <circle cx="68" cy="44" r="14" fill="none" stroke={accent} strokeWidth="1.5" />
          <circle cx="68" cy="44" r="2.6" fill={accent} />
        </g>

        {/* Ground shadow under tower */}
        <ellipse cx="244" cy="122" rx="26" ry="7" fill="#13263A" opacity="0.09" />
        <g transform="translate(216, 20)">
          {[0, 1, 2, 3, 4, 5].map((lvl) => {
            const y = 88 - lvl * 14
            return (
              <g key={lvl}>
                <polygon points={`28,${y} 46,${y + 7} 46,${y + 19} 28,${y + 12}`} fill="#D1DCE6" stroke={ink} strokeWidth="1.1" />
                <polygon points={`28,${y} 10,${y + 7} 10,${y + 19} 28,${y + 12}`} fill="#EFECE4" stroke={ink} strokeWidth="1.1" />
                <polygon points={`28,${y - 7} 46,${y} 28,${y + 7} 10,${y}`} fill={lvl === 5 ? '#D8EEEB' : '#FDFCFA'} stroke={lvl === 5 ? teal : ink} strokeWidth="1.1" />
              </g>
            )
          })}
          <line x1="28" y1="0" x2="28" y2="11" stroke={ink} strokeWidth="2.5" />
        </g>

        <g transform="translate(296, 40)">
          <text x="0" y="22" fontSize="23" fontWeight="600" fill={ink} fontFamily="monospace">26s</text>
          <text x="0" y="42" fontSize="10" fontWeight="600" fill={teal} fontFamily="monospace">6 DICE STACKED</text>
          <text x="0" y="60" fontSize="9.5" fill={sub} fontFamily="monospace">RANK #1 / 38</text>
        </g>
      </svg>
    )
  }

  if (slug === 'kuhn') {
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="Self-play RL oscillation versus CFR exploitability convergence">
        <DraftingPlate id="pv-kuhn" w={420} h={144} fig="FIG 05 · EXPLOITABILITY" unit="NASH" />
        <line x1="36" y1="114" x2="386" y2="114" stroke={ink} strokeWidth="1.15" opacity="0.45" />
        <line x1="36" y1="34" x2="36" y2="114" stroke={ink} strokeWidth="1.15" opacity="0.45" />

        <path
          d="M 40 48 Q 66 84, 92 54 T 144 58 T 196 52 T 248 62 T 300 54 T 352 60 T 384 54"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <path
          d="M 40 42 C 88 86, 152 104, 240 109 L 384 111"
          fill="none"
          stroke={teal}
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <text x="280" y="44" fontSize="9.5" fontWeight="600" fill={accent} fontFamily="monospace">SELF-PLAY RL</text>
        <text x="284" y="102" fontSize="9.5" fontWeight="600" fill={teal} fontFamily="monospace">CFR / CFR+ → 0</text>
      </svg>
    )
  }

  return (
    <svg className="proj-vec-svg" viewBox="0 0 420 144" role="img" aria-label="Hackathon Radar Scout concentric radar visual">
      <DraftingPlate id={`pv-scout-${dark}`} w={420} h={144} fig="FIG 06 · RADAR" unit="LIVE SKILL" dark={dark} />
      <g transform="translate(106, 76)">
        <circle r="48" fill="none" stroke={grid} strokeWidth="1.1" />
        <circle r="32" fill="none" stroke={grid} strokeWidth="1.1" />
        <circle r="16" fill="none" stroke={grid} strokeWidth="1.1" />
        <line x1="-52" y1="0" x2="52" y2="0" stroke={grid} strokeWidth="0.9" />
        <line x1="0" y1="-52" x2="0" y2="52" stroke={grid} strokeWidth="0.9" />
        <path d="M 0 0 L 34 -34 A 48 48 0 0 1 48 0 Z" fill={teal} opacity="0.24" />
        <circle cx="24" cy="-16" r="4" fill={teal} className="vec-pulse" />
        <circle cx="-18" cy="22" r="3.2" fill={blue} />
        <circle cx="30" cy="14" r="3.2" fill={accent} />
        <circle cx="0" cy="0" r="3" fill={teal} />
      </g>
      <g transform="translate(194, 44)">
        <text x="0" y="16" fontSize="9.5" fill={teal} fontFamily="monospace" letterSpacing="0.06em">FREE AGENT SKILL</text>
        <text x="0" y="42" fontSize="18" fontWeight="600" fill={ink}>33+ Global Events</text>
        <text x="0" y="64" fontSize="10" fill={sub} fontFamily="monospace">DEADLINES · GRANTS · EN / 中文</text>
      </g>
    </svg>
  )
}

// 4 vivid isometric/planar stage illustrations for the ABB Interactive Visual Studio
export function AbbStageVisual({ stage }) {
  if (stage === 0) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Measurement-driven Real-to-Code-to-Sim schematic">
        <DraftingPlate id="abb-s0" w={540} h={280} fig="STAGE 01 · REAL → CODE → SIM" unit="ISOLATED" />
        <g transform="translate(28, 56)">
          <rect x="3" y="4" width="128" height="164" rx="10" fill="#13263A" opacity="0.06" />
          <rect width="128" height="164" rx="10" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.35" />
          <text x="64" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0A6C67" fontFamily="monospace">RGB-D · METRIC</text>
          {[
            [38, 66], [52, 56], [66, 54], [80, 58], [92, 68],
            [34, 84], [48, 76], [64, 74], [78, 78], [94, 86],
            [40, 102], [56, 98], [72, 98], [88, 104], [48, 118], [66, 116], [82, 118],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2.1} fill={i === 7 ? '#C4532E' : i % 4 === 0 ? '#0A6C67' : '#13263A'} opacity={0.5 + (i % 4) * 0.14} />
          ))}
          <text x="64" y="148" textAnchor="middle" fontSize="10" fill="#607284" fontFamily="monospace">θ_measured</text>
        </g>

        <path className="vec-dash" d="M 162 138 L 198 138" stroke="#0A6C67" strokeWidth="2" strokeDasharray="5 4" />

        <g transform="translate(204, 48)">
          <rect x="4" y="5" width="136" height="180" rx="10" fill="#13263A" opacity="0.14" />
          <rect width="136" height="180" rx="10" fill="#13263A" />
          <text x="68" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6CE5D1" fontFamily="monospace">BLENDER PYTHON</text>
          <text x="20" y="64" fontSize="11.5" fill="#94A3B8" fontFamily="monospace">def build(θ):</text>
          <text x="28" y="88" fontSize="11" fill="#E2EDF7" fontFamily="monospace">r = θ.radius</text>
          <text x="28" y="110" fontSize="11" fill="#E2EDF7" fontFamily="monospace">h = θ.height</text>
          <text x="28" y="132" fontSize="11" fill="#6CE5D1" fontFamily="monospace">return W(θ)</text>
          <rect x="20" y="148" width="96" height="18" rx="4" fill="rgba(108,229,209,0.14)" />
          <text x="68" y="160" textAnchor="middle" fontSize="9" fontWeight="600" fill="#6CE5D1" fontFamily="monospace">TASK-ISOLATED</text>
        </g>

        <path className="vec-dash" d="M 346 138 L 382 138" stroke="#0A6C67" strokeWidth="2" strokeDasharray="5 4" />

        <g transform="translate(388, 56)">
          <rect x="3" y="4" width="126" height="164" rx="10" fill="#13263A" opacity="0.06" />
          <rect width="126" height="164" rx="10" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.6" />
          <text x="63" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#13263A" fontFamily="monospace">READ-ONLY AUDIT</text>
          <polygon points="63,50 100,68 63,86 26,68" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.5" />
          <polygon points="63,86 100,68 100,104 63,122" fill="#D1DCE6" stroke="#13263A" strokeWidth="1.35" />
          <polygon points="63,86 26,68 26,104 63,122" fill="#EFECE4" stroke="#13263A" strokeWidth="1.35" />
          <circle cx="94" cy="126" r="13" fill="#0A6C67" />
          <polyline points="88,126 92,130 100,121" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="50" y="148" textAnchor="middle" fontSize="9.5" fill="#0A6C67" fontFamily="monospace">IMMUTABLE W</text>
        </g>
      </svg>
    )
  }

  if (stage === 1) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Parallel perturbed digital twin family illustration">
        <DraftingPlate id="abb-s1" w={540} h={280} fig="STAGE 02 · TWIN FAMILY" unit="{T₁…Tₖ}" />
        {[
          { label: 'SCALE ±4%', tint: '#E3F2F0', stroke: '#0A6C67', dx: 0, sc: 1.06 },
          { label: 'FRICTION / MASS', tint: '#EAF2FA', stroke: '#175B9D', dx: 3, sc: 0.96 },
          { label: 'COLLISION HULL', tint: '#FCEEE9', stroke: '#C4532E', dx: -3, sc: 1.0 },
          { label: 'CAM RESIDUAL', tint: '#EAF2FA', stroke: '#175B9D', dx: 5, sc: 1.0 },
          { label: 'TOOL OFFSET', tint: '#E3F2F0', stroke: '#0A6C67', dx: -4, sc: 0.98 },
          { label: 'LATENCY + EXTREMES', tint: '#FCEEE9', stroke: '#C4532E', dx: 2, sc: 1.05 },
        ].map((item, idx) => {
          const col = idx % 3
          const row = Math.floor(idx / 3)
          const gx = 28 + col * 166
          const gy = 34 + row * 116
          return (
            <g key={item.label} transform={`translate(${gx}, ${gy})`}>
              <rect x="2" y="3" width="152" height="102" rx="9" fill="#13263A" opacity="0.05" />
              <rect width="152" height="102" rx="9" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.15" />
              <rect x="10" y="10" width="132" height="60" rx="6" fill={item.tint} />
              <line x1="22" y1="58" x2="130" y2="58" stroke={item.stroke} strokeWidth="0.95" opacity="0.5" />
              <g transform={`translate(${76 + item.dx}, 41) scale(${item.sc})`}>
                <path d="M -12 -14 L -9 15 L 9 15 L 12 -14 Z" fill="#FDFCFA" stroke={item.stroke} strokeWidth="1.6" />
                <ellipse cx="0" cy="-14" rx="12" ry="4" fill={item.tint} stroke={item.stroke} strokeWidth="1.6" />
              </g>
              <text x="76" y="88" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#13263A" fontFamily="monospace">{item.label}</text>
            </g>
          )
        })}
      </svg>
    )
  }

  if (stage === 2) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Isolated sandboxed policy auditing and contact force threshold">
        <DraftingPlate id="abb-s2" w={540} h={280} fig="STAGE 03 · SANDBOX AUDIT" unit="JUDGE J" />
        <g transform="translate(28, 42)">
          <rect x="3" y="4" width="176" height="200" rx="12" fill="#13263A" opacity="0.06" />
          <rect width="176" height="200" rx="12" fill="#FDFCFA" stroke="#13263A" strokeWidth="1.6" strokeDasharray="6 4" />
          <text x="88" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#13263A" fontFamily="monospace">ISOLATED SANDBOX</text>
          <rect x="24" y="48" width="128" height="72" rx="8" fill="#13263A" />
          <text x="88" y="80" textAnchor="middle" fontSize="15" fontWeight="600" fill="#ffffff">Policy P</text>
          <text x="88" y="100" textAnchor="middle" fontSize="9" fill="#6CE5D1" fontFamily="monospace">FROZEN · ZERO GT ID</text>
          <text x="88" y="150" textAnchor="middle" fontSize="10" fill="#0A6C67" fontFamily="monospace">OBS → ACT (JSON)</text>
          <text x="88" y="174" textAnchor="middle" fontSize="9" fill="#607284" fontFamily="monospace">DETERMINISTIC REPLAY</text>
        </g>

        <g transform="translate(226, 42)">
          <rect x="3" y="4" width="286" height="200" rx="12" fill="#13263A" opacity="0.06" />
          <rect width="286" height="200" rx="12" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.35" />
          <text x="20" y="28" fontSize="10" fontWeight="600" fill="#13263A" fontFamily="monospace">STEPWISE CONTACT JUDGE J</text>
          <line x1="20" y1="68" x2="266" y2="68" stroke="#C4532E" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="264" y="61" textAnchor="end" fontSize="8.8" fontWeight="600" fill="#C4532E" fontFamily="monospace">SAFETY CAP</text>
          <line x1="20" y1="164" x2="266" y2="164" stroke="#C8C2B5" strokeWidth="1.3" />
          <path d="M 24 160 L 84 156 L 106 42 L 122 148 L 260 154" fill="none" stroke="#C4532E" strokeWidth="2" opacity="0.55" />
          <circle cx="106" cy="42" r="4.2" fill="#C4532E" className="vec-pulse" />
          <path d="M 24 160 C 74 154, 108 124, 152 122 C 194 120, 222 134, 260 158" fill="none" stroke="#0A6C67" strokeWidth="2.8" strokeLinecap="round" />
          <text x="24" y="185" fontSize="9.2" fill="#0A6C67" fontFamily="monospace">● COMPLIANT PASS</text>
          <text x="150" y="185" fontSize="9.2" fill="#C4532E" fontFamily="monospace">● IMPACT REJECT</text>
        </g>
      </svg>
    )
  }

  return (
    <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Coding agent cross-evaluation matrix for world and policy updates">
      <DraftingPlate id="abb-s3" w={540} h={280} fig="STAGE 04 · CO-ITERATION" unit="ΔW ∥ ΔP" />
      <g transform="translate(26, 48)">
        <rect x="4" y="5" width="174" height="184" rx="12" fill="#13263A" opacity="0.14" />
        <rect width="174" height="184" rx="12" fill="#13263A" />
        <text x="87" y="34" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#6CE5D1" fontFamily="monospace">OFFLINE CODING AGENT</text>
        <rect x="20" y="54" width="134" height="44" rx="7" fill="rgba(255,255,255,0.08)" />
        <text x="87" y="74" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">Read-Only Logs E</text>
        <text x="87" y="90" textAnchor="middle" fontSize="8.8" fill="#CBD5E1" fontFamily="monospace">EARLIEST DIVERGENCE</text>
        <line x1="87" y1="104" x2="87" y2="124" stroke="#6CE5D1" strokeWidth="1.6" />
        <rect x="20" y="128" width="60" height="34" rx="6" fill="#0A6C67" />
        <text x="50" y="149" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#ffffff" fontFamily="monospace">ΔW</text>
        <rect x="94" y="128" width="60" height="34" rx="6" fill="#175B9D" />
        <text x="124" y="149" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#ffffff" fontFamily="monospace">ΔP</text>
      </g>

      <path className="vec-dash" d="M 206 140 L 242 140" stroke="#0A6C67" strokeWidth="2" strokeDasharray="5 4" />

      <g transform="translate(248, 38)">
        <rect x="3" y="4" width="266" height="204" rx="12" fill="#13263A" opacity="0.06" />
        <rect width="266" height="204" rx="12" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.35" />
        <text x="133" y="26" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#13263A" fontFamily="monospace">CROSS-EVALUATION GATE</text>
        <text x="108" y="54" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#607284" fontFamily="monospace">World W₀</text>
        <text x="204" y="54" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#0A6C67" fontFamily="monospace">World W₁</text>
        <text x="34" y="102" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#607284" fontFamily="monospace">P₀</text>
        <text x="34" y="162" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#175B9D" fontFamily="monospace">P₁</text>

        <rect x="64" y="66" width="88" height="52" rx="7" fill="#F2EFE8" stroke="#D5CFC3" />
        <text x="108" y="96" textAnchor="middle" fontSize="10" fill="#475569">Baseline</text>

        <rect x="160" y="66" width="88" height="52" rx="7" fill="#FCEEE9" stroke="#C4532E" />
        <text x="204" y="96" textAnchor="middle" fontSize="10" fill="#C4532E">Expose Gap</text>

        <rect x="64" y="126" width="88" height="52" rx="7" fill="#EAF2FA" stroke="#175B9D" />
        <text x="108" y="156" textAnchor="middle" fontSize="10" fill="#175B9D">No Regress</text>

        <rect x="160" y="126" width="88" height="52" rx="7" fill="#D8EEEB" stroke="#0A6C67" strokeWidth="1.6" />
        <text x="204" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0A6C67">Verified ✓</text>
      </g>
    </svg>
  )
}

export function ShareTronicStageVisual({ stage }) {
  if (stage === 0) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="UAV to quadruped cross-embodiment migration">
        <DraftingPlate id="st-s0" w={540} h={280} fig="STAGE 01 · MIGRATION" unit="12-DOF" />
        <g transform="translate(30, 50)">
          <rect x="3" y="4" width="186" height="180" rx="12" fill="#13263A" opacity="0.06" />
          <rect width="186" height="180" rx="12" fill="#FDFCFA" stroke="#D5CFC3" strokeWidth="1.3" />
          <text x="93" y="28" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#607284" fontFamily="monospace">SOURCE · UAV NAVRL</text>
          <circle cx="93" cy="98" r="38" fill="#F2EFE8" stroke="#94A3B8" strokeDasharray="4 3" />
          <line x1="93" y1="60" x2="93" y2="136" stroke="#607284" strokeWidth="1.3" />
          <line x1="55" y1="98" x2="131" y2="98" stroke="#607284" strokeWidth="1.3" />
          <circle cx="93" cy="98" r="10" fill="#607284" />
          <text x="93" y="160" textAnchor="middle" fontSize="9.8" fill="#607284" fontFamily="monospace">ORBIT · HOLONOMIC</text>
        </g>

        <path className="vec-dash" d="M 226 140 L 278 140" stroke="#0A6C67" strokeWidth="2.2" strokeDasharray="5 4" />

        <g transform="translate(286, 50)">
          <rect x="3" y="4" width="224" height="180" rx="12" fill="#13263A" opacity="0.06" />
          <rect width="224" height="180" rx="12" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.6" />
          <text x="112" y="28" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#0A6C67" fontFamily="monospace">TARGET · ISAAC LAB GO2</text>
          <line x1="26" y1="136" x2="198" y2="136" stroke="#C8C2B5" strokeWidth="1.4" />
          <g stroke="#13263A" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="68,98 58,116 64,135" fill="none" />
            <polyline points="122,98 132,116 126,135" fill="none" />
          </g>
          <rect x="60" y="78" width="70" height="24" rx="7" fill="#13263A" />
          <circle cx="126" cy="86" r="4.5" fill="#6CE5D1" />
          <path d="M 130 86 L 194 58 A 68 68 0 0 1 194 112 Z" fill="#0A6C67" opacity="0.14" />
          <text x="112" y="160" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#13263A" fontFamily="monospace">12-DOF · HEADING + RADAR</text>
        </g>
      </svg>
    )
  }

  if (stage === 1) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Gait reward shaping removing crab-walk">
        <DraftingPlate id="st-s1" w={540} h={280} fig="STAGE 02 · GAIT REWARDS" unit="L40 PPO" />
        <g transform="translate(30, 38)">
          <rect width="480" height="94" rx="10" fill="#FDFCFA" stroke="#D5CFC3" />
          <text x="20" y="25" fontSize="9.8" fontWeight="600" fill="#C4532E" fontFamily="monospace">BEFORE · LATERAL CRAB-WALK</text>
          <path d="M 40 64 Q 130 32, 210 68 T 380 54 T 450 62" fill="none" stroke="#C4532E" strokeWidth="2.2" strokeDasharray="5 4" />
          {[95, 195, 295].map((x) => (
            <rect key={x} x={x} y="48" width="22" height="12" rx="3" fill="#FADAD0" stroke="#C4532E" transform={`rotate(48 ${x + 11} 54)`} />
          ))}
        </g>
        <g transform="translate(30, 150)">
          <rect width="480" height="94" rx="10" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.5" />
          <text x="20" y="25" fontSize="9.8" fontWeight="600" fill="#0A6C67" fontFamily="monospace">AFTER · GAIT-ALIGNED + DOMAIN RANDOMIZATION</text>
          <path d="M 40 62 C 150 62, 330 60, 446 60" fill="none" stroke="#0A6C67" strokeWidth="2.8" strokeLinecap="round" />
          {[100, 210, 320].map((x) => (
            <rect key={x} x={x} y="54" width="24" height="12" rx="3" fill="#13263A" />
          ))}
          <circle cx="446" cy="60" r="7" fill="#0A6C67" />
        </g>
      </svg>
    )
  }

  if (stage === 2) {
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="ROS2 dynamic obstacle occupancy map lag diagnosis">
        <DraftingPlate id="st-s2" w={540} h={280} fig="STAGE 03 · ROS2 TRIAGE" unit="FIELD" />
        {[
          { x: 26, title: 'CAMERA', status: 'OK', color: '#0A6C67', fill: '#FDFCFA' },
          { x: 152, title: 'DDS BUS', status: 'OK', color: '#0A6C67', fill: '#FDFCFA' },
          { x: 278, title: 'OCC MAP', status: 'LAG ROOT', color: '#C4532E', fill: '#FCEEE9' },
          { x: 404, title: 'POLICY', status: 'HEALTHY', color: '#175B9D', fill: '#FDFCFA' },
        ].map((box, idx) => (
          <g key={box.title}>
            <g transform={`translate(${box.x}, 72)`}>
              <rect x="3" y="4" width="108" height="122" rx="10" fill="#13263A" opacity="0.06" />
              <rect width="108" height="122" rx="10" fill={box.fill} stroke={box.color} strokeWidth={idx === 2 ? '2.2' : '1.4'} />
              <text x="54" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#13263A" fontFamily="monospace">{box.title}</text>
              <rect x="18" y="68" width="72" height="24" rx="12" fill={box.color} />
              <text x="54" y="84" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#ffffff" fontFamily="monospace">{box.status}</text>
            </g>
            {idx < 3 && <line x1={box.x + 110} y1="133" x2={box.x + 124} y2="133" stroke="#607284" strokeWidth="1.6" />}
          </g>
        ))}
        <text x="270" y="236" textAnchor="middle" fontSize="10" fill="#475569" fontFamily="monospace">RESOLVED MOVING-OBSTACLE MAP UPDATE WITHOUT ALTERING POLICY WEIGHTS</text>
      </svg>
    )
  }

  return (
    <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Egocentric human video to 3D trajectory via VGGT and DINO">
      <DraftingPlate id="st-s3" w={540} h={280} fig="STAGE 04 · EGOCENTRIC" unit="VGGT" />
      <g transform="translate(28, 58)">
        <rect x="18" y="0" width="110" height="132" rx="8" fill="#E5E0D5" stroke="#B8B1A3" />
        <rect x="9" y="12" width="110" height="132" rx="8" fill="#F0EDE6" stroke="#8C8577" />
        <rect x="0" y="24" width="110" height="132" rx="8" fill="#FDFCFA" stroke="#13263A" strokeWidth="1.5" />
        <circle cx="55" cy="78" r="22" fill="#E3F2F0" stroke="#0A6C67" strokeWidth="1.5" />
        <polygon points="50,70 64,78 50,86" fill="#0A6C67" />
        <text x="55" y="138" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#13263A" fontFamily="monospace">EGO VIDEO</text>
      </g>

      <path className="vec-dash" d="M 164 140 L 198 140" stroke="#0A6C67" strokeWidth="2" strokeDasharray="5 4" />

      <g transform="translate(204, 58)">
        <rect x="4" y="5" width="136" height="164" rx="10" fill="#13263A" opacity="0.14" />
        <rect width="136" height="164" rx="10" fill="#13263A" />
        <text x="68" y="48" textAnchor="middle" fontSize="14" fontWeight="600" fill="#6CE5D1" fontFamily="monospace">VGGT</text>
        <text x="68" y="70" textAnchor="middle" fontSize="9.2" fill="#CBD5E1" fontFamily="monospace">3D GEOMETRY</text>
        <line x1="28" y1="88" x2="108" y2="88" stroke="rgba(255,255,255,0.2)" />
        <text x="68" y="118" textAnchor="middle" fontSize="14" fontWeight="600" fill="#7DD3FC" fontFamily="monospace">DINO</text>
        <text x="68" y="140" textAnchor="middle" fontSize="9.2" fill="#CBD5E1" fontFamily="monospace">VISUAL TOKENS</text>
      </g>

      <path className="vec-dash" d="M 346 140 L 380 140" stroke="#0A6C67" strokeWidth="2" strokeDasharray="5 4" />

      <g transform="translate(386, 58)">
        <rect x="3" y="4" width="126" height="164" rx="10" fill="#13263A" opacity="0.06" />
        <rect width="126" height="164" rx="10" fill="#FDFCFA" stroke="#0A6C67" strokeWidth="1.6" />
        <text x="63" y="28" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#0A6C67" fontFamily="monospace">3D TRAJECTORY</text>
        <path d="M 22 134 C 46 100, 74 96, 102 52" fill="none" stroke="#0A6C67" strokeWidth="2.6" strokeLinecap="round" />
        {[[22, 134], [54, 104], [78, 84], [102, 52]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#FDFCFA" stroke="#13263A" strokeWidth="2" />
        ))}
        <text x="63" y="150" textAnchor="middle" fontSize="9.2" fill="#607284" fontFamily="monospace">VELOCITY PRIOR</text>
      </g>
    </svg>
  )
}

// Compact geometric glyph for each visual boundary card (replaces dense text tables!)
export function BoundaryGlyph({ index }) {
  const glyphs = [
    // 0: Locked cube vs task arrow
    <svg key="0" className="boundary-glyph" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#e6f4f3" />
      <polygon points="22,10 33,15.5 22,21 11,15.5" fill="#ffffff" stroke="#0a716d" strokeWidth="1.5" />
      <polygon points="22,21 33,15.5 33,28.5 22,34" fill="#cdebe8" stroke="#0a716d" strokeWidth="1.5" />
      <polygon points="22,21 11,15.5 11,28.5 22,34" fill="#ffffff" stroke="#0a716d" strokeWidth="1.5" />
    </svg>,
    // 1: Solid measured vs dashed unknown
    <svg key="1" className="boundary-glyph" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#eaf3ff" />
      <line x1="10" y1="28" x2="24" y2="14" stroke="#175b9d" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="24" y1="14" x2="34" y2="24" stroke="#64748b" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      <circle cx="24" cy="14" r="3" fill="#175b9d" />
    </svg>,
    // 2: Process force wave under cap
    <svg key="2" className="boundary-glyph" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#fef2ee" />
      <line x1="8" y1="15" x2="36" y2="15" stroke="#c85a32" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <path d="M 9 31 C 15 29, 19 21, 24 22 C 29 23, 31 29, 35 30" fill="none" stroke="#14283e" strokeWidth="2.2" strokeLinecap="round" />
    </svg>,
    // 3: 2x2 cross-eval grid
    <svg key="3" className="boundary-glyph" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="10" fill="#f1f5f9" />
      <rect x="10" y="10" width="10" height="10" rx="2.5" fill="#cbd5e1" />
      <rect x="24" y="10" width="10" height="10" rx="2.5" fill="#f8d7cc" />
      <rect x="10" y="24" width="10" height="10" rx="2.5" fill="#dbeafe" />
      <rect x="24" y="24" width="10" height="10" rx="2.5" fill="#0a716d" />
    </svg>,
  ]
  return glyphs[index % glyphs.length]
}
