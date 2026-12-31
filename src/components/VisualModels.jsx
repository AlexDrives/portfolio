// Bespoke flat & isometric geometric vector models ("平面图形建模")
// Cohesive Swiss industrial-design palette: deep slate ink (#14283e),
// muted structural slate (#64748b), architectural teal (#0a716d),
// steel blue (#175b9d), and subtle terracotta accent (#c85a32).

export function ResearchVisual({ index }) {
  if (index === 0) {
    // 01: 3D Vision & Affordance Grounding — isometric block with support plane, bore axis & SE(3) triad
    return (
      <svg className="vec-model" viewBox="0 0 320 148" role="img" aria-label="3D geometry and functional affordance schematic">
        <defs>
          <pattern id="rv-grid-0" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#e2e8f0" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="148" fill="#f7f9fb" />
        <rect width="320" height="148" fill="url(#rv-grid-0)" opacity="0.65" />

        {/* Isometric base solid */}
        <polygon points="160,92 222,64 222,102 160,130" fill="#dbe6f0" stroke="#14283e" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="160,92 98,64 98,102 160,130" fill="#edf2f7" stroke="#14283e" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Highlighted planar support affordance surface */}
        <polygon points="160,36 222,64 160,92 98,64" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.6" strokeLinejoin="round" />

        {/* Functional port ellipse + insertion bore */}
        <ellipse cx="160" cy="64" rx="22" ry="10.5" fill="#ffffff" stroke="#0a716d" strokeWidth="1.7" />
        <ellipse cx="160" cy="64" rx="13" ry="6" fill="none" stroke="#0a716d" strokeWidth="1" strokeDasharray="3 2.5" />

        {/* Floating cylindrical peg aligning along Z axis */}
        <g className="vec-float-y">
          <path d="M 149 20 L 149 42 A 11 5 0 0 0 171 42 L 171 20 Z" fill="#14283e" opacity="0.9" />
          <ellipse cx="160" cy="20" rx="11" ry="5" fill="#2c4a6b" stroke="#14283e" strokeWidth="1.2" />
        </g>
        <line x1="160" y1="45" x2="160" y2="63" stroke="#c85a32" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="160" cy="64" r="2.8" fill="#c85a32" />

        {/* SE(3) local frame triad on left */}
        <g transform="translate(46, 108)">
          <line x1="0" y1="0" x2="26" y2="11" stroke="#c85a32" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="24" y2="-11" stroke="#0a716d" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="-28" stroke="#175b9d" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2.5" fill="#14283e" />
          <text x="-8" y="23" fontSize="9.5" fontWeight="600" fill="#5b7083" letterSpacing="0.06em">SE(3)</text>
        </g>

        {/* Dimension ticks */}
        <line x1="234" y1="64" x2="234" y2="102" stroke="#64748b" strokeWidth="1" />
        <line x1="230" y1="64" x2="238" y2="64" stroke="#64748b" strokeWidth="1" />
        <line x1="230" y1="102" x2="238" y2="102" stroke="#64748b" strokeWidth="1" />
        <text x="242" y="86" fontSize="9.5" fill="#475569" fontFamily="monospace">Δz</text>
      </svg>
    )
  }

  if (index === 1) {
    // 02: Real2Code2Sim & Digital Twins — point cloud -> procedural code -> parallel perturbed twins
    return (
      <svg className="vec-model" viewBox="0 0 320 148" role="img" aria-label="Real to code to parallel digital twins schematic">
        <rect width="320" height="148" fill="#f7f9fb" />

        {/* Left: Metric point cloud cluster */}
        <g transform="translate(26, 28)">
          <rect x="0" y="0" width="76" height="92" rx="8" fill="#ffffff" stroke="#d5e0ea" strokeWidth="1.2" />
          {[
            [20, 26], [30, 22], [42, 24], [52, 30], [24, 38], [36, 35], [48, 40],
            [18, 50], [31, 48], [44, 52], [56, 48], [26, 62], [38, 60], [50, 64],
            [32, 72], [44, 74], [22, 70],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 2.4 : 1.7} fill={idx % 4 === 0 ? '#0a716d' : '#14283e'} opacity={0.45 + (idx % 5) * 0.12} />
          ))}
          <text x="38" y="86" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#64748b" letterSpacing="0.06em">RGB-D</text>
        </g>

        {/* Flow arrow 1 */}
        <path className="vec-dash" d="M 106 74 L 126 74" stroke="#0a716d" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Center: Parametric code block */}
        <g transform="translate(130, 36)">
          <rect x="0" y="0" width="64" height="76" rx="8" fill="#14283e" />
          <text x="32" y="34" textAnchor="middle" fontSize="15" fontWeight="600" fill="#6ce5d1" fontFamily="monospace">{'{ θ }'}</text>
          <line x1="14" y1="48" x2="50" y2="48" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="14" y1="57" x2="40" y2="57" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
          <text x="32" y="70" textAnchor="middle" fontSize="7.5" fill="#cbd5e1" letterSpacing="0.08em">CODE</text>
        </g>

        {/* Flow arrow 2 */}
        <path className="vec-dash" d="M 198 74 L 218 74" stroke="#0a716d" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Right: 3 layered parallel perturbed twins */}
        <g transform="translate(222, 22)">
          <rect x="18" y="8" width="54" height="72" rx="7" fill="#e6f4f3" stroke="#0a716d" strokeWidth="1.1" opacity="0.65" />
          <rect x="9" y="16" width="54" height="72" rx="7" fill="#eef4fb" stroke="#175b9d" strokeWidth="1.2" opacity="0.82" />
          <rect x="0" y="24" width="54" height="72" rx="7" fill="#ffffff" stroke="#14283e" strokeWidth="1.5" />
          {/* Vessel silhouette inside twin */}
          <path d="M 16 48 L 19 76 L 35 76 L 38 48 Z" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.3" />
          <ellipse cx="27" cy="48" rx="11" ry="3.5" fill="#ffffff" stroke="#0a716d" strokeWidth="1.3" />
          <text x="27" y="90" textAnchor="middle" fontSize="8" fontWeight="600" fill="#14283e" fontFamily="monospace">T₁…Tₖ</text>
        </g>
      </svg>
    )
  }

  // 03: Embodied VLA & Audited Control — dual-arm kinematics + smooth chunk trajectory + contact gauge
  return (
    <svg className="vec-model" viewBox="0 0 320 148" role="img" aria-label="Dual-arm VLA closed-loop trajectory schematic">
      <rect width="320" height="148" fill="#f7f9fb" />
      {/* Tabletop baseline */}
      <line x1="24" y1="118" x2="296" y2="118" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Left arm links */}
      <g stroke="#14283e" strokeLinecap="round" strokeLinejoin="round">
        <rect x="40" y="108" width="28" height="10" rx="3" fill="#14283e" />
        <line x1="54" y1="108" x2="72" y2="62" strokeWidth="5" />
        <line x1="72" y1="62" x2="116" y2="54" strokeWidth="4" />
        <circle cx="72" cy="62" r="4.5" fill="#ffffff" strokeWidth="2" />
        <circle cx="116" cy="54" r="3.5" fill="#0a716d" stroke="#0a716d" />
      </g>

      {/* Right arm links */}
      <g stroke="#14283e" strokeLinecap="round" strokeLinejoin="round">
        <rect x="252" y="108" width="28" height="10" rx="3" fill="#14283e" />
        <line x1="266" y1="108" x2="246" y2="64" strokeWidth="5" />
        <line x1="246" y1="64" x2="204" y2="56" strokeWidth="4" />
        <circle cx="246" cy="64" r="4.5" fill="#ffffff" strokeWidth="2" />
        <circle cx="204" cy="56" r="3.5" fill="#175b9d" stroke="#175b9d" />
      </g>

      {/* Target object & smooth action-chunk arc */}
      <rect x="148" y="92" width="24" height="26" rx="4" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.5" />
      <path
        className="vec-dash"
        d="M 118 54 C 140 24, 180 24, 202 56"
        fill="none"
        stroke="#0a716d"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle cx="160" cy="31" r="4" fill="#c85a32" className="vec-pulse" />

      {/* Micro labels */}
      <text x="160" y="18" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0a716d" fontFamily="monospace">RTC · CHUNK</text>
      <text x="160" y="136" textAnchor="middle" fontSize="9" fontWeight="500" fill="#64748b" fontFamily="monospace">BIMANUAL CLOSED-LOOP</text>
    </svg>
  )
}

export function ExperienceThumb({ slug }) {
  if (slug === 'abb') {
    // Clean conceptual isometric twin + port-mate rings (100% generic, confidentiality-safe)
    return (
      <svg className="exp-thumb-svg" viewBox="0 0 220 156" role="img" aria-label="Isometric Real2Sim digital twin illustration">
        <rect width="220" height="156" rx="10" fill="#f5f8fb" />
        {/* Faint isometric grid lines */}
        <path d="M 30 112 L 110 74 L 190 112 L 110 146 Z" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.2" />
        <line x1="70" y1="93" x2="150" y2="129" stroke="#e2eaf2" strokeWidth="1" />
        <line x1="150" y1="93" x2="70" y2="129" stroke="#e2eaf2" strokeWidth="1" />

        {/* Parametric cube + articulated drawer */}
        <polygon points="94,98 134,80 134,104 94,122" fill="#dce7f2" stroke="#14283e" strokeWidth="1.3" strokeLinejoin="round" />
        <polygon points="94,98 58,81 58,105 94,122" fill="#edf3f8" stroke="#14283e" strokeWidth="1.3" strokeLinejoin="round" />
        <polygon points="94,64 134,80 94,98 58,81" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.4" strokeLinejoin="round" />

        {/* Generic cylindrical vessel with concentric target port */}
        <path d="M 134 62 L 134 94 A 15 7 0 0 0 164 94 L 164 62 Z" fill="#ffffff" stroke="#14283e" strokeWidth="1.3" />
        <ellipse cx="149" cy="62" rx="15" ry="6.5" fill="#e6f4f3" stroke="#0a716d" strokeWidth="1.5" />
        <ellipse cx="149" cy="62" rx="7" ry="3" fill="none" stroke="#c85a32" strokeWidth="1.2" className="vec-pulse" />

        {/* Code-to-twin dashed constraint link */}
        <path className="vec-dash" d="M 94 78 Q 120 34, 149 58" fill="none" stroke="#0a716d" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="94" cy="78" r="3" fill="#0a716d" />

        {/* Top-left coordinate stamp */}
        <text x="14" y="22" fontSize="9.5" fontWeight="600" fill="#0a716d" fontFamily="monospace">REAL → CODE → SIM</text>
        <text x="14" y="36" fontSize="8.5" fill="#64748b" fontFamily="monospace">TWIN FAMILY · {'{T₁…Tₖ}'}</text>
      </svg>
    )
  }

  // ShareTronic: Clean geometric Unitree Go2 quadruped profile + animated lidar rays + dynamic obstacle
  return (
    <svg className="exp-thumb-svg" viewBox="0 0 220 156" role="img" aria-label="Quadruped robot RL navigation with lidar schematic">
      <rect width="220" height="156" rx="10" fill="#f5f8fb" />
      {/* Ground plane */}
      <line x1="16" y1="126" x2="204" y2="126" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Occupancy grid cells on right */}
      <g opacity="0.78">
        {[0, 1, 2].map((col) =>
          [0, 1, 2].map((row) => {
            const hot = (col === 1 && row === 1) || (col === 2 && row === 0)
            return (
              <rect
                key={`${col}-${row}`}
                x={148 + col * 16}
                y={64 + row * 16}
                width="14"
                height="14"
                rx="2"
                fill={hot ? '#f8d7cc' : '#e6eff6'}
                stroke={hot ? '#c85a32' : '#cbd5e1'}
                strokeWidth="0.9"
              />
            )
          })
        )}
      </g>

      {/* Animated lidar sweep cone */}
      <path d="M 102 82 L 178 48 A 82 82 0 0 1 178 112 Z" fill="#0a716d" opacity="0.1" />
      <line className="vec-dash" x1="102" y1="82" x2="164" y2="70" stroke="#0a716d" strokeWidth="1.3" strokeDasharray="4 3" />
      <line className="vec-dash" x1="102" y1="82" x2="168" y2="86" stroke="#0a716d" strokeWidth="1.3" strokeDasharray="4 3" />
      <line className="vec-dash" x1="102" y1="82" x2="160" y2="104" stroke="#0a716d" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Stylized geometric Go2 quadruped silhouette */}
      <g stroke="#14283e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Back & front legs */}
        <polyline points="54,94 45,109 50,125" fill="none" />
        <polyline points="62,94 56,110 62,125" fill="none" stroke="#64748b" />
        <polyline points="92,94 86,110 92,125" fill="none" stroke="#64748b" />
        <polyline points="98,94 106,109 101,125" fill="none" />
      </g>
      {/* Chassis */}
      <rect x="46" y="76" width="60" height="20" rx="6" fill="#14283e" />
      <circle cx="102" cy="82" r="4" fill="#6ce5d1" />
      <rect x="60" y="70" width="24" height="6" rx="2" fill="#0a716d" />

      {/* Moving obstacle arrow */}
      <circle cx="171" cy="87" r="5" fill="#c85a32" className="vec-pulse" />
      <text x="14" y="22" fontSize="9.5" fontWeight="600" fill="#0a716d" fontFamily="monospace">UNITREE GO2 · ROS2</text>
      <text x="14" y="36" fontSize="8.5" fill="#64748b" fontFamily="monospace">ISAAC LAB · NAVRL</text>
    </svg>
  )
}

export function ProjectVisual({ slug, dark = false }) {
  const bg = dark ? '#0b1829' : '#f7f9fb'
  const ink = dark ? '#e2edf7' : '#14283e'
  const sub = dark ? '#8ba5bd' : '#64748b'
  const grid = dark ? 'rgba(148,163,184,0.14)' : '#e2e8f0'
  const teal = dark ? '#6ce5d1' : '#0a716d'
  const blue = dark ? '#7dd3fc' : '#175b9d'
  const accent = dark ? '#f59e0b' : '#c85a32'

  if (slug === 'clean2clutter') {
    // Bar & paired-delta comparison chart: C2C 82.22% vs C2R 57.26%, +7.21 pp Stage-2
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="Bimanual VLA clean vs randomized success chart">
        <rect width="420" height="132" fill={bg} />
        <line x1="28" y1="102" x2="392" y2="102" stroke={grid} strokeWidth="1.2" />
        <line x1="28" y1="62" x2="392" y2="62" stroke={grid} strokeWidth="0.9" strokeDasharray="3 3" />
        <line x1="28" y1="24" x2="392" y2="24" stroke={grid} strokeWidth="0.9" strokeDasharray="3 3" />

        {/* C2C bar */}
        <rect x="46" y="32" width="54" height="70" rx="4" fill={blue} opacity="0.88" />
        <text x="73" y="24" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={ink} fontFamily="monospace">82.2%</text>
        <text x="73" y="118" textAnchor="middle" fontSize="9.5" fill={sub} fontFamily="monospace">C2C CLEAN</text>

        {/* C2R Stage-1 vs Stage-2 stacked bar */}
        <rect x="134" y="61" width="54" height="41" rx="4" fill={sub} opacity="0.4" />
        <rect x="134" y="51" width="54" height="12" rx="3" fill={teal} />
        <text x="161" y="43" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={teal} fontFamily="monospace">57.3%</text>
        <text x="161" y="118" textAnchor="middle" fontSize="9.5" fill={sub} fontFamily="monospace">C2R CLUTTER</text>

        {/* Right KPI visual callout */}
        <g transform="translate(226, 26)">
          <rect width="164" height="74" rx="8" fill={dark ? 'rgba(255,255,255,0.04)' : '#ffffff'} stroke={grid} />
          <text x="14" y="22" fontSize="9.5" fill={sub} fontFamily="monospace">SCENE-LOCKED DELTA</text>
          <text x="14" y="47" fontSize="20" fontWeight="600" fill={teal} fontFamily="monospace">+7.21 pp</text>
          <text x="14" y="64" fontSize="9.5" fill={accent} fontFamily="monospace">8,000 LOCAL ROLLOUTS</text>
        </g>
      </svg>
    )
  }

  if (slug === 'lingbot') {
    // 200Hz smoothing curve: jittery raw signal vs Savitzky-Golay smooth dual-arm motion
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="200 Hz DAgger and real-time chunking smoothing visualization">
        <rect width="420" height="132" fill={bg} />
        <line x1="24" y1="68" x2="396" y2="68" stroke={grid} strokeWidth="1" strokeDasharray="3 3" />

        {/* Raw jittery path */}
        <polyline
          points="28,90 44,58 58,96 74,48 92,84 108,42 126,76 142,36 160,72 176,40 194,68 212,44 230,74 248,46 266,78 284,54"
          fill="none"
          stroke={accent}
          strokeWidth="1.3"
          opacity="0.45"
        />
        {/* Smooth RTC + SG filtered path */}
        <path
          d="M 28 84 C 76 62, 112 46, 160 52 C 208 58, 240 62, 286 64"
          fill="none"
          stroke={teal}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {[28, 112, 198, 286].map((x, idx) => (
          <circle key={idx} cx={x} cy={[84, 51, 56, 64][idx]} r="4" fill={bg} stroke={teal} strokeWidth="2" />
        ))}

        {/* Right telemetry badge */}
        <g transform="translate(306, 24)">
          <rect width="90" height="84" rx="8" fill="#ffffff" stroke={grid} />
          <text x="45" y="25" textAnchor="middle" fontSize="9" fill={sub} fontFamily="monospace">PRELIM</text>
          <text x="45" y="47" textAnchor="middle" fontSize="16" fontWeight="600" fill={ink} fontFamily="monospace">#6</text>
          <text x="45" y="61" textAnchor="middle" fontSize="8.5" fill={sub} fontFamily="monospace">/ 1,855</text>
          <text x="45" y="76" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={teal} fontFamily="monospace">646 DEMOS</text>
        </g>
        <text x="28" y="24" fontSize="9.5" fill={sub} fontFamily="monospace">200 HZ ZERO-JERK DAGGER · ASYNC RTC</text>
      </svg>
    )
  }

  if (slug === 'rna') {
    // RNA helical ribbon + local rigid frame triangles + discrete VQ codebook dots
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="RNA 3D helical backbone and SE(3) rigid frames">
        <rect width="420" height="132" fill={bg} />
        {/* Helical backbone curves */}
        <path d="M 32 82 C 74 26, 116 26, 158 82 C 200 130, 242 26, 284 74" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 32 54 C 74 110, 116 110, 158 54 C 200 10, 242 110, 284 62" fill="none" stroke={teal} strokeWidth="2" strokeDasharray="5 3" strokeLinecap="round" />
        {/* Base-pair rungs & rigid frame triangles */}
        {[64, 98, 130, 188, 224, 256].map((x, idx) => (
          <g key={idx}>
            <line x1={x} y1={42 + (idx % 2) * 8} x2={x} y2={92 - (idx % 2) * 8} stroke={blue} strokeWidth="1.3" opacity="0.65" />
            <polygon points={`${x - 5},${68} ${x + 5},${63} ${x + 2},${74}`} fill={idx % 2 === 0 ? teal : accent} opacity="0.85" />
          </g>
        ))}
        {/* VQ Codebook 4x3 grid */}
        <g transform="translate(314, 28)">
          <rect width="84" height="76" rx="8" fill="#ffffff" stroke={grid} />
          {[0, 1, 2, 3].map((c) =>
            [0, 1, 2].map((r) => (
              <rect
                key={`${c}-${r}`}
                x={12 + c * 16}
                y={14 + r * 14}
                width="10"
                height="10"
                rx="2"
                fill={(c + r) % 3 === 0 ? teal : '#dce7f2'}
              />
            ))
          )}
          <text x="42" y="68" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={ink} fontFamily="monospace">1.08 Å MAE</text>
        </g>
      </svg>
    )
  }

  if (slug === 'dice') {
    // Isometric 6-dice precision tower + homography calibration grid + 0.740 mm reticle
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="Isometric 6-dice robotic stack and sub-millimeter calibration grid">
        <rect width="420" height="132" fill={bg} />
        {/* Perspective homography grid on left */}
        <g transform="translate(26, 26)" stroke={blue} strokeWidth="1" opacity="0.55">
          <polygon points="18,16 116,8 134,82 4,76" fill="#ffffff" stroke={ink} strokeWidth="1.2" opacity="1" />
          <line x1="50" y1="13" x2="46" y2="78" />
          <line x1="84" y1="10" x2="90" y2="80" />
          <line x1="12" y1="44" x2="125" y2="44" />
          <circle cx="68" cy="44" r="14" fill="none" stroke={accent} strokeWidth="1.5" />
          <circle cx="68" cy="44" r="2.5" fill={accent} />
        </g>
        <text x="95" y="120" textAnchor="middle" fontSize="8.5" fill={sub} fontFamily="monospace">0.740 MM RESIDUAL</text>

        {/* Isometric 6-die stack */}
        <g transform="translate(216, 12)">
          {[0, 1, 2, 3, 4, 5].map((lvl) => {
            const y = 88 - lvl * 14
            return (
              <g key={lvl}>
                <polygon points={`28,${y} 46,${y + 7} 46,${y + 19} 28,${y + 12}`} fill="#dbe6f0" stroke={ink} strokeWidth="1.1" />
                <polygon points={`28,${y} 10,${y + 7} 10,${y + 19} 28,${y + 12}`} fill="#ffffff" stroke={ink} strokeWidth="1.1" />
                <polygon points={`28,${y - 7} 46,${y} 28,${y + 7} 10,${y}`} fill={lvl === 5 ? '#d8f0ee' : '#f8fafc'} stroke={lvl === 5 ? teal : ink} strokeWidth="1.1" />
              </g>
            )
          })}
          {/* Suction cup above top die */}
          <line x1="28" y1="0" x2="28" y2="11" stroke={ink} strokeWidth="2.5" />
        </g>

        <g transform="translate(296, 30)">
          <text x="0" y="20" fontSize="22" fontWeight="600" fill={ink} fontFamily="monospace">26s</text>
          <text x="0" y="38" fontSize="10" fontWeight="600" fill={teal} fontFamily="monospace">6 DICE STACKED</text>
          <text x="0" y="56" fontSize="9.5" fill={sub} fontFamily="monospace">RANK #1 / 38</text>
        </g>
      </svg>
    )
  }

  if (slug === 'kuhn') {
    // Oscillating RL vs smooth decaying CFR exploitability curve
    return (
      <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="Self-play RL oscillation versus CFR exploitability convergence">
        <rect width="420" height="132" fill={bg} />
        <line x1="36" y1="104" x2="386" y2="104" stroke={ink} strokeWidth="1.2" opacity="0.4" />
        <line x1="36" y1="22" x2="36" y2="104" stroke={ink} strokeWidth="1.2" opacity="0.4" />

        {/* Oscillating REINFORCE curve */}
        <path
          d="M 40 38 Q 66 74, 92 44 T 144 48 T 196 42 T 248 52 T 300 44 T 352 50 T 384 44"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        {/* Smooth CFR+ convergence curve */}
        <path
          d="M 40 32 C 88 76, 152 94, 240 99 L 384 101"
          fill="none"
          stroke={teal}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <text x="278" y="34" fontSize="9.5" fontWeight="600" fill={accent} fontFamily="monospace">SELF-PLAY RL</text>
        <text x="284" y="92" fontSize="9.5" fontWeight="600" fill={teal} fontFamily="monospace">CFR / CFR+ → 0</text>
        <text x="36" y="120" fontSize="8.5" fill={sub} fontFamily="monospace">EXPLOITABILITY VS. ITERATIONS</text>
      </svg>
    )
  }

  // Scout: Clean radar concentric sweep with live blips
  return (
    <svg className="proj-vec-svg" viewBox="0 0 420 132" role="img" aria-label="Hackathon Radar Scout concentric radar visual">
      <rect width="420" height="132" fill={bg} />
      <g transform="translate(106, 66)">
        <circle r="48" fill="none" stroke={grid} strokeWidth="1.1" />
        <circle r="32" fill="none" stroke={grid} strokeWidth="1.1" />
        <circle r="16" fill="none" stroke={grid} strokeWidth="1.1" />
        <line x1="-52" y1="0" x2="52" y2="0" stroke={grid} strokeWidth="0.9" />
        <line x1="0" y1="-52" x2="0" y2="52" stroke={grid} strokeWidth="0.9" />
        <path d="M 0 0 L 34 -34 A 48 48 0 0 1 48 0 Z" fill={teal} opacity="0.22" />
        <circle cx="24" cy="-16" r="4" fill={teal} className="vec-pulse" />
        <circle cx="-18" cy="22" r="3.2" fill={blue} />
        <circle cx="30" cy="14" r="3.2" fill={accent} />
        <circle cx="0" cy="0" r="3" fill={teal} />
      </g>
      <g transform="translate(194, 30)">
        <text x="0" y="16" fontSize="9.5" fill={teal} fontFamily="monospace" letterSpacing="0.06em">LIVE AGENT SKILL</text>
        <text x="0" y="42" fontSize="18" fontWeight="600" fill={ink}>33+ Global Events</text>
        <text x="0" y="64" fontSize="10" fill={sub} fontFamily="monospace">DEADLINES · GRANTS · EN / 中文</text>
      </g>
    </svg>
  )
}

// 4 vivid isometric/planar stage illustrations for the ABB Interactive Visual Studio
export function AbbStageVisual({ stage }) {
  if (stage === 0) {
    // Stage 01: Metric RGB-D -> Procedural Code -> Independent Read-Only Audit
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Measurement-driven Real-to-Code-to-Sim schematic">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        {/* Metric sensor box */}
        <g transform="translate(28, 56)">
          <rect width="128" height="164" rx="10" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.4" />
          <text x="64" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0a716d" fontFamily="monospace">RGB-D · METRIC</text>
          {/* Point cloud dome */}
          {[
            [38, 66], [52, 56], [66, 54], [80, 58], [92, 68],
            [34, 84], [48, 76], [64, 74], [78, 78], [94, 86],
            [40, 102], [56, 98], [72, 98], [88, 104], [48, 118], [66, 116], [82, 118],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2.1} fill={i % 4 === 0 ? '#0a716d' : '#14283e'} opacity={0.5 + (i % 4) * 0.14} />
          ))}
          <text x="64" y="148" textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="monospace">θ_measured</text>
        </g>

        <path className="vec-dash" d="M 162 138 L 198 138" stroke="#0a716d" strokeWidth="2" strokeDasharray="5 4" />

        {/* Procedural code engine */}
        <g transform="translate(204, 48)">
          <rect width="136" height="180" rx="10" fill="#14283e" />
          <text x="68" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6ce5d1" fontFamily="monospace">BLENDER PYTHON</text>
          <text x="20" y="64" fontSize="12" fill="#94a3b8" fontFamily="monospace">def build(θ):</text>
          <text x="28" y="88" fontSize="11.5" fill="#e2edf7" fontFamily="monospace">r = θ.radius</text>
          <text x="28" y="110" fontSize="11.5" fill="#e2edf7" fontFamily="monospace">h = θ.height</text>
          <text x="28" y="132" fontSize="11.5" fill="#6ce5d1" fontFamily="monospace">return W(θ)</text>
          <rect x="20" y="148" width="96" height="18" rx="4" fill="rgba(108,229,209,0.14)" />
          <text x="68" y="160" textAnchor="middle" fontSize="9" fontWeight="600" fill="#6ce5d1" fontFamily="monospace">TASK-ISOLATED</text>
        </g>

        <path className="vec-dash" d="M 346 138 L 382 138" stroke="#0a716d" strokeWidth="2" strokeDasharray="5 4" />

        {/* Read-only geometric audit */}
        <g transform="translate(388, 56)">
          <rect width="126" height="164" rx="10" fill="#ffffff" stroke="#0a716d" strokeWidth="1.6" />
          <text x="63" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14283e" fontFamily="monospace">READ-ONLY AUDIT</text>
          <polygon points="63,50 100,68 63,86 26,68" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.5" />
          <polygon points="63,86 100,68 100,104 63,122" fill="#dbe6f0" stroke="#14283e" strokeWidth="1.3" />
          <polygon points="63,86 26,68 26,104 63,122" fill="#edf2f7" stroke="#14283e" strokeWidth="1.3" />
          <circle cx="94" cy="126" r="13" fill="#0a716d" />
          <polyline points="88,126 92,130 100,121" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="50" y="148" textAnchor="middle" fontSize="9.5" fill="#0a716d" fontFamily="monospace">IMMUTABLE W</text>
        </g>
      </svg>
    )
  }

  if (stage === 1) {
    // Stage 02: Parallel Perturbed Digital Twins {T_1 ... T_k}
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Parallel perturbed digital twin family illustration">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        {/* 2x3 grid of distinct perturbed twins */}
        {[
          { label: 'SCALE ±4%', tint: '#e6f4f3', stroke: '#0a716d', dx: 0, sc: 1.06 },
          { label: 'FRICTION / MASS', tint: '#eaf3ff', stroke: '#175b9d', dx: 3, sc: 0.96 },
          { label: 'COLLISION HULL', tint: '#fef2ee', stroke: '#c85a32', dx: -3, sc: 1.0 },
          { label: 'CAM RESIDUAL', tint: '#eaf3ff', stroke: '#175b9d', dx: 5, sc: 1.0 },
          { label: 'TOOL OFFSET', tint: '#e6f4f3', stroke: '#0a716d', dx: -4, sc: 0.98 },
          { label: 'LATENCY + EXTREMES', tint: '#fef2ee', stroke: '#c85a32', dx: 2, sc: 1.05 },
        ].map((item, idx) => {
          const col = idx % 3
          const row = Math.floor(idx / 3)
          const gx = 28 + col * 166
          const gy = 26 + row * 118
          return (
            <g key={item.label} transform={`translate(${gx}, ${gy})`}>
              <rect width="152" height="104" rx="10" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.2" />
              <rect x="10" y="10" width="132" height="62" rx="6" fill={item.tint} />
              <line x1="22" y1="60" x2="130" y2="60" stroke={item.stroke} strokeWidth="1" opacity="0.5" />
              {/* Perturbed vessel */}
              <g transform={`translate(${76 + item.dx}, 42) scale(${item.sc})`}>
                <path d="M -12 -14 L -9 16 L 9 16 L 12 -14 Z" fill="#ffffff" stroke={item.stroke} strokeWidth="1.6" />
                <ellipse cx="0" cy="-14" rx="12" ry="4" fill={item.tint} stroke={item.stroke} strokeWidth="1.6" />
              </g>
              <text x="76" y="90" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#14283e" fontFamily="monospace">{item.label}</text>
            </g>
          )
        })}
      </svg>
    )
  }

  if (stage === 2) {
    // Stage 03: Isolated Sandboxed Auditing — force curve vs safety cap + container wall
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Isolated sandboxed policy auditing and contact force threshold">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        {/* Left: Sandbox container with frozen policy P */}
        <g transform="translate(28, 38)">
          <rect width="176" height="204" rx="12" fill="#ffffff" stroke="#14283e" strokeWidth="1.6" strokeDasharray="6 4" />
          <text x="88" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14283e" fontFamily="monospace">ISOLATED SANDBOX</text>
          <rect x="24" y="50" width="128" height="72" rx="8" fill="#14283e" />
          <text x="88" y="82" textAnchor="middle" fontSize="15" fontWeight="600" fill="#ffffff">Policy P</text>
          <text x="88" y="102" textAnchor="middle" fontSize="9.5" fill="#6ce5d1" fontFamily="monospace">FROZEN · ZERO GT ID</text>
          <text x="88" y="152" textAnchor="middle" fontSize="10" fill="#0a716d" fontFamily="monospace">OBS → ACT (JSON)</text>
          <text x="88" y="176" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">DETERMINISTIC REPLAY</text>
        </g>

        {/* Right: Stepwise contact-force chart */}
        <g transform="translate(226, 38)">
          <rect width="286" height="204" rx="12" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.4" />
          <text x="20" y="28" fontSize="10" fontWeight="600" fill="#14283e" fontFamily="monospace">STEPWISE CONTACT JUDGE J</text>
          {/* Danger cap line */}
          <line x1="20" y1="68" x2="266" y2="68" stroke="#c85a32" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="264" y="61" textAnchor="end" fontSize="9" fontWeight="600" fill="#c85a32" fontFamily="monospace">SAFETY CAP</text>
          {/* Axes */}
          <line x1="20" y1="168" x2="266" y2="168" stroke="#cbd5e1" strokeWidth="1.3" />
          {/* Unsafe vertical impact spike */}
          <path d="M 24 164 L 84 160 L 106 42 L 122 152 L 260 158" fill="none" stroke="#c85a32" strokeWidth="2" opacity="0.55" />
          <circle cx="106" cy="42" r="4" fill="#c85a32" />
          {/* Safe compliant side-entry trajectory */}
          <path d="M 24 164 C 74 158, 108 128, 152 126 C 194 124, 222 138, 260 162" fill="none" stroke="#0a716d" strokeWidth="2.8" strokeLinecap="round" />
          <text x="24" y="188" fontSize="9.5" fill="#0a716d" fontFamily="monospace">● COMPLIANT PASS</text>
          <text x="150" y="188" fontSize="9.5" fill="#c85a32" fontFamily="monospace">● IMPACT REJECT</text>
        </g>
      </svg>
    )
  }

  // Stage 04: Coding-Agent Co-Iteration 2x2 Cross-Evaluation Matrix (W0,W1) x (P0,P1)
  return (
    <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Coding agent cross-evaluation matrix for world and policy updates">
      <rect width="540" height="280" rx="10" fill="#f7f9fb" />
      {/* Left: Read-only log E -> Coding Agent */}
      <g transform="translate(26, 48)">
        <rect width="174" height="184" rx="12" fill="#14283e" />
        <text x="87" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6ce5d1" fontFamily="monospace">OFFLINE CODING AGENT</text>
        <rect x="20" y="54" width="134" height="44" rx="7" fill="rgba(255,255,255,0.08)" />
        <text x="87" y="74" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">Read-Only Logs E</text>
        <text x="87" y="90" textAnchor="middle" fontSize="9" fill="#cbd5e1" fontFamily="monospace">EARLIEST DIVERGENCE</text>
        <line x1="87" y1="104" x2="87" y2="124" stroke="#6ce5d1" strokeWidth="1.6" />
        <rect x="20" y="128" width="60" height="34" rx="6" fill="#0a716d" />
        <text x="50" y="149" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#ffffff" fontFamily="monospace">ΔW</text>
        <rect x="94" y="128" width="60" height="34" rx="6" fill="#175b9d" />
        <text x="124" y="149" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#ffffff" fontFamily="monospace">ΔP</text>
      </g>

      <path className="vec-dash" d="M 206 140 L 242 140" stroke="#0a716d" strokeWidth="2" strokeDasharray="5 4" />

      {/* Right: 2x2 Cross-Evaluation Matrix */}
      <g transform="translate(248, 36)">
        <rect width="266" height="208" rx="12" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.4" />
        <text x="133" y="26" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14283e" fontFamily="monospace">CROSS-EVALUATION GATE</text>
        <text x="108" y="54" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b" fontFamily="monospace">World W₀</text>
        <text x="204" y="54" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0a716d" fontFamily="monospace">World W₁</text>
        <text x="34" y="102" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b" fontFamily="monospace">P₀</text>
        <text x="34" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#175b9d" fontFamily="monospace">P₁</text>

        <rect x="64" y="66" width="88" height="54" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="108" y="97" textAnchor="middle" fontSize="10" fill="#475569">Baseline</text>

        <rect x="160" y="66" width="88" height="54" rx="7" fill="#fef2ee" stroke="#c85a32" />
        <text x="204" y="97" textAnchor="middle" fontSize="10" fill="#c85a32">Expose Gap</text>

        <rect x="64" y="128" width="88" height="54" rx="7" fill="#eaf3ff" stroke="#175b9d" />
        <text x="108" y="159" textAnchor="middle" fontSize="10" fill="#175b9d">No Regress</text>

        <rect x="160" y="128" width="88" height="54" rx="7" fill="#d8f0ee" stroke="#0a716d" strokeWidth="1.6" />
        <text x="204" y="159" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0a716d">Verified ✓</text>
      </g>
    </svg>
  )
}

// 4 vivid stage illustrations for ShareTronic Interactive Visual Studio
export function ShareTronicStageVisual({ stage }) {
  if (stage === 0) {
    // Embodiment migration: UAV holonomic vs 12-DoF Go2 kinematics
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="UAV to quadruped cross-embodiment migration">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        <g transform="translate(30, 48)">
          <rect width="186" height="184" rx="12" fill="#ffffff" stroke="#d4e0ec" strokeWidth="1.3" />
          <text x="93" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" fontFamily="monospace">SOURCE · UAV NAVRL</text>
          {/* Holonomic omnidirectional circle */}
          <circle cx="93" cy="100" r="38" fill="#f1f5f9" stroke="#94a3b8" strokeDasharray="4 3" />
          <line x1="93" y1="62" x2="93" y2="138" stroke="#64748b" strokeWidth="1.3" />
          <line x1="55" y1="100" x2="131" y2="100" stroke="#64748b" strokeWidth="1.3" />
          <circle cx="93" cy="100" r="10" fill="#64748b" />
          <text x="93" y="164" textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="monospace">ORBIT · HOLONOMIC</text>
        </g>

        <path className="vec-dash" d="M 226 140 L 278 140" stroke="#0a716d" strokeWidth="2.2" strokeDasharray="5 4" />

        <g transform="translate(286, 48)">
          <rect width="224" height="184" rx="12" fill="#ffffff" stroke="#0a716d" strokeWidth="1.6" />
          <text x="112" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0a716d" fontFamily="monospace">TARGET · ISAAC LAB GO2</text>
          <line x1="26" y1="138" x2="198" y2="138" stroke="#cbd5e1" strokeWidth="1.4" />
          <g stroke="#14283e" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="68,100 58,118 64,137" fill="none" />
            <polyline points="122,100 132,118 126,137" fill="none" />
          </g>
          <rect x="60" y="80" width="70" height="24" rx="7" fill="#14283e" />
          <circle cx="126" cy="88" r="4.5" fill="#6ce5d1" />
          <path d="M 130 88 L 194 60 A 68 68 0 0 1 194 114 Z" fill="#0a716d" opacity="0.14" />
          <text x="112" y="164" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14283e" fontFamily="monospace">12-DOF · HEADING + RADAR</text>
        </g>
      </svg>
    )
  }

  if (stage === 1) {
    // Reward shaping: sideways crab-walk vs forward aligned gait
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Gait reward shaping removing crab-walk">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        {/* Top lane: crab-walk */}
        <g transform="translate(30, 32)">
          <rect width="480" height="98" rx="10" fill="#ffffff" stroke="#e2e8f0" />
          <text x="20" y="26" fontSize="10" fontWeight="600" fill="#c85a32" fontFamily="monospace">BEFORE · LATERAL CRAB-WALK</text>
          <path d="M 40 66 Q 130 34, 210 70 T 380 56 T 450 64" fill="none" stroke="#c85a32" strokeWidth="2.2" strokeDasharray="5 4" />
          {[95, 195, 295].map((x) => (
            <rect key={x} x={x} y="50" width="22" height="12" rx="3" fill="#f8d7cc" stroke="#c85a32" transform={`rotate(48 ${x + 11} 56)`} />
          ))}
        </g>
        {/* Bottom lane: aligned forward gait */}
        <g transform="translate(30, 148)">
          <rect width="480" height="98" rx="10" fill="#ffffff" stroke="#0a716d" strokeWidth="1.5" />
          <text x="20" y="26" fontSize="10" fontWeight="600" fill="#0a716d" fontFamily="monospace">AFTER · GAIT-ALIGNED + DOMAIN RANDOMIZATION</text>
          <path d="M 40 64 C 150 64, 330 62, 446 62" fill="none" stroke="#0a716d" strokeWidth="2.8" strokeLinecap="round" />
          {[100, 210, 320].map((x) => (
            <rect key={x} x={x} y="56" width="24" height="12" rx="3" fill="#14283e" />
          ))}
          <circle cx="446" cy="62" r="7" fill="#0a716d" />
        </g>
      </svg>
    )
  }

  if (stage === 2) {
    // ROS2 occupancy map update lag isolation
    return (
      <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="ROS2 dynamic obstacle occupancy map lag diagnosis">
        <rect width="540" height="280" rx="10" fill="#f7f9fb" />
        {[
          { x: 26, title: 'CAMERA', status: 'OK', color: '#0a716d', fill: '#ffffff' },
          { x: 152, title: 'DDS BUS', status: 'OK', color: '#0a716d', fill: '#ffffff' },
          { x: 278, title: 'OCC MAP', status: 'LAG ROOT', color: '#c85a32', fill: '#fef2ee' },
          { x: 404, title: 'POLICY', status: 'HEALTHY', color: '#175b9d', fill: '#ffffff' },
        ].map((box, idx) => (
          <g key={box.title}>
            <g transform={`translate(${box.x}, 72)`}>
              <rect width="108" height="124" rx="10" fill={box.fill} stroke={box.color} strokeWidth={idx === 2 ? '2.2' : '1.4'} />
              <text x="54" y="48" textAnchor="middle" fontSize="12" fontWeight="600" fill="#14283e" fontFamily="monospace">{box.title}</text>
              <rect x="18" y="68" width="72" height="24" rx="12" fill={box.color} />
              <text x="54" y="84" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#ffffff" fontFamily="monospace">{box.status}</text>
            </g>
            {idx < 3 && <line x1={box.x + 110} y1="134" x2={box.x + 124} y2="134" stroke="#64748b" strokeWidth="1.6" />}
          </g>
        ))}
        <text x="270" y="236" textAnchor="middle" fontSize="10.5" fill="#475569" fontFamily="monospace">FIXED MOVING-OBSTACLE MAP UPDATE WITHOUT DESTABILIZING POLICY WEIGHTS</text>
      </svg>
    )
  }

  // Stage 04: VGGT + DINO egocentric video trajectory pipeline
  return (
    <svg className="studio-svg" viewBox="0 0 540 280" role="img" aria-label="Egocentric human video to 3D trajectory via VGGT and DINO">
      <rect width="540" height="280" rx="10" fill="#f7f9fb" />
      {/* Video frames */}
      <g transform="translate(28, 58)">
        <rect x="18" y="0" width="110" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" />
        <rect x="9" y="12" width="110" height="132" rx="8" fill="#edf2f7" stroke="#64748b" />
        <rect x="0" y="24" width="110" height="132" rx="8" fill="#ffffff" stroke="#14283e" strokeWidth="1.5" />
        <circle cx="55" cy="78" r="22" fill="#e6f4f3" stroke="#0a716d" strokeWidth="1.5" />
        <polygon points="50,70 64,78 50,86" fill="#0a716d" />
        <text x="55" y="138" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#14283e" fontFamily="monospace">EGO VIDEO</text>
      </g>

      <path className="vec-dash" d="M 164 140 L 198 140" stroke="#0a716d" strokeWidth="2" strokeDasharray="5 4" />

      <g transform="translate(204, 58)">
        <rect width="136" height="164" rx="10" fill="#14283e" />
        <text x="68" y="48" textAnchor="middle" fontSize="14" fontWeight="600" fill="#6ce5d1" fontFamily="monospace">VGGT</text>
        <text x="68" y="70" textAnchor="middle" fontSize="9.5" fill="#cbd5e1" fontFamily="monospace">3D GEOMETRY</text>
        <line x1="28" y1="88" x2="108" y2="88" stroke="rgba(255,255,255,0.2)" />
        <text x="68" y="118" textAnchor="middle" fontSize="14" fontWeight="600" fill="#7dd3fc" fontFamily="monospace">DINO</text>
        <text x="68" y="140" textAnchor="middle" fontSize="9.5" fill="#cbd5e1" fontFamily="monospace">VISUAL TOKENS</text>
      </g>

      <path className="vec-dash" d="M 346 140 L 380 140" stroke="#0a716d" strokeWidth="2" strokeDasharray="5 4" />

      <g transform="translate(386, 58)">
        <rect width="126" height="164" rx="10" fill="#ffffff" stroke="#0a716d" strokeWidth="1.6" />
        <text x="63" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0a716d" fontFamily="monospace">3D TRAJECTORY</text>
        <path d="M 22 134 C 46 100, 74 96, 102 52" fill="none" stroke="#0a716d" strokeWidth="2.6" strokeLinecap="round" />
        {[ [22,134], [54,104], [78,84], [102,52] ].map(([x,y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#ffffff" stroke="#14283e" strokeWidth="2" />
        ))}
        <text x="63" y="150" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">VELOCITY PRIOR</text>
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
