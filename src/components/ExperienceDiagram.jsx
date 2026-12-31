import { useState } from 'react'

export default function ExperienceDiagram({ slug, language }) {
  const zh = language === 'zh'
  const normalized = slug === 'cocreate' ? 'sharetronic' : slug
  const [focusMode, setFocusMode] = useState('all')
  const [selectedNode, setSelectedNode] = useState(null)

  if (normalized === 'abb') {
    const nodes = {
      n1: {
        loop: 'loop1',
        code: '01',
        title: zh ? '米制多模态观测与标定' : 'Metric Observations & Calibration',
        sub: zh ? 'RGB-D / 点云 · 坐标系与误差边界' : 'RGB-D / Point Clouds · Frames & Bounds',
        detail: zh
          ? '从标定 RGB-D 与点云中建立实物坐标系，显式区分直接实测几何、拟合参数与遮挡缺测区域，不在建模前静默捏造未观测结构。'
          : 'Establishes physical object frames from calibrated RGB-D and metric point clouds, explicitly separating measured facts, fitted estimates, and occluded unknowns prior to code generation.',
      },
      n2: {
        loop: 'loop1',
        code: '02',
        title: zh ? '可编辑源码重建 (Real → Code → Sim)' : 'Editable Procedural Source (Real → Code → Sim)',
        sub: zh ? 'Blender Python 参数化构造 · 独立只读验收' : 'Blender Python Construction · Read-Only Audit',
        detail: zh
          ? '在建模输入与下游任务完全隔离的条件下生成参数化构造代码，直接绑定实测尺寸；由独立进程只读回读最终求值网格与碰撞包络，合格后作为不可变资产发布。'
          : 'Generates parametric Blender Python source bound directly to frozen metric records under strict task isolation; an independent process performs read-only geometry and collision verification before releasing immutable assets.',
      },
      n3: {
        loop: 'loop1',
        code: '03',
        title: zh ? 'Port–Mate 场景接口与物理可行性' : 'Port–Mate Interfaces & Physics Feasibility',
        sub: zh ? 'CAD 启发约束 · 确定性几何求解' : 'CAD-Inspired Constraints · Geometric Solver',
        detail: zh
          ? '在只读资产之上附加功能端口接口（承托、落座、插装、容纳与关节），让 LLM/VLM 专注语义关系规划，确定性几何求解器与物理引擎校验接触与稳定性。'
          : 'Layers functional part interfaces over immutable assets so LLM/VLM planners reason over semantic relations while deterministic geometric solvers and physics engines (OmniGibson / MuJoCo) verify feasibility.',
      },
      n4: {
        loop: 'loop2',
        code: '04',
        title: zh ? '并行扰动数字孪生族 {T_k}' : 'Parallel Perturbed Digital Twins {T_k}',
        sub: zh ? '几何 · 物性 · 碰撞代理 · 传感与时延扰动' : 'Geometry · Dynamics · Collision · Sensor/Latency',
        detail: zh
          ? '从已验证基准派生多组并行 MuJoCo 孪生，系统变化尺度、质量、摩擦、碰撞近似、相机配准残差、工具偏移与控制时延，把单次标称场景扩展为结构化压力考场。'
          : 'Derives parallel MuJoCo twin families perturbing scale, mass, friction, collision discretization, registration residuals, tool offsets, and latency—turning a nominal scene into a structured stress suite.',
      },
      n5: {
        loop: 'loop2',
        code: '05',
        title: zh ? '隔离沙盒闭环策略评测与审计' : 'Isolated Sandboxed Policy Auditing',
        sub: zh ? '冻结单文件策略 P · 全过程接触与终态裁判 J' : 'Frozen Policy P · Stepwise Contact & Terminal Judge J',
        detail: zh
          ? '每题在独立容器中运行同一份冻结策略，仅开放真实可部署传感观测（严格屏蔽仿真物体 ID 与真值）；独立裁判逐毫秒检查穿透、接触载荷峰值、搬运进度与终态稳态，并支持确定性回放复核。'
          : 'Runs a single frozen policy per episode inside isolated containers receiving only deployable observations (zero simulator IDs or hidden ground truth); an independent judge audits stepwise contacts, peak loads, and terminal stability with deterministic replay.',
      },
      n6: {
        loop: 'loop2',
        code: '06',
        title: zh ? '离线 Coding Agent 双闭环协同迭代' : 'Offline Coding-Agent Co-Iteration',
        sub: zh ? '只读证据 E → 分别演进世界 W 或策略 P' : 'Read-Only Logs E → Refine World W or Policy P',
        detail: zh
          ? 'Coding Agent 阅读对齐的只读观测、指令与反馈日志，定位最早可观测分歧并提出可证伪源码补丁，在 (W₀, W₁) × (P₀, P₁) 交叉对照与盲测门控下分别验证孪生改进或策略改进。'
          : 'An offline coding agent inspects aligned read-only observation-command-feedback traces to isolate earliest discrepancies, proposing falsifiable patches to either twin code W or policy code P gated by (W₀, W₁) × (P₀, P₁) cross-evaluation and blind tests.',
      },
    }

    const activeDetail = selectedNode ? nodes[selectedNode] : null
    const opLoop1 = focusMode === 'loop2' ? 0.28 : 1
    const opLoop2 = focusMode === 'loop1' ? 0.28 : 1

    return (
      <div className="arch-card arch-card-dark">
        <div className="arch-card-head">
          <div>
            <span className="section-kicker">
              {zh ? '交互式系统范式图 · 2026.12 脱敏版' : 'Interactive Conceptual Architecture · Dec 2026 (Redacted)'}
            </span>
            <p className="arch-caption">
              {zh
                ? '点击任意节点查看关注点分离说明 · 内部源码、数据集与未发表基准已保密隐藏'
                : 'Click any stage to inspect its separation invariant · Internal code, captures & unpublished benchmarks withheld'}
            </p>
          </div>
          <div className="arch-tabs" role="tablist">
            {[
              ['all', zh ? '完整双闭环' : 'Full Dual Loop'],
              ['loop1', zh ? '环路 I · 精确重建与场景' : 'Loop I · Real2Code2Sim'],
              ['loop2', zh ? '环路 II · 孪生审计与迭代' : 'Loop II · Twins & Co-Iteration'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={focusMode === id}
                className={focusMode === id ? 'active' : ''}
                onClick={() => setFocusMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="arch-svg-scroll">
          <svg
            className="arch-svg"
            viewBox="0 0 1080 392"
            role="img"
            aria-label={zh ? 'ABB 环境推理双闭环高层级概念架构图' : 'ABB environment reasoning dual-loop high-level conceptual architecture'}
          >
            <defs>
              <marker id="abb-arr-light" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#94a3b8" />
              </marker>
              <marker id="abb-arr-cyan" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#38bdf8" />
              </marker>
              <marker id="abb-arr-teal" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#5eead4" />
              </marker>
            </defs>

            {/* LOOP I BAND */}
            <g style={{ opacity: opLoop1, transition: 'opacity 0.25s ease' }}>
              <rect x="14" y="14" width="1052" height="162" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(148,163,184,0.18)" />
              <text x="32" y="38" fontSize="10" fontWeight="600" letterSpacing="0.09em" fill="#38bdf8">
                {zh ? 'LOOP I · 资产与世界层 — 测量驱动 REAL-TO-CODE-TO-SIM 与独立只读验收' : 'LOOP I · ASSET & WORLD LAYER — MEASUREMENT-DRIVEN REAL-TO-CODE-TO-SIM & READ-ONLY AUDIT'}
              </text>

              {/* Node 01 */}
              <g
                className={`svg-node${selectedNode === 'n1' ? ' svg-node-selected' : ''}`}
                transform="translate(32, 54)"
                onClick={() => setSelectedNode(selectedNode === 'n1' ? null : 'n1')}
              >
                <rect width="302" height="104" rx="8" fill="#0d1320" stroke={selectedNode === 'n1' ? '#38bdf8' : 'rgba(148,163,184,0.28)'} strokeWidth={selectedNode === 'n1' ? '1.8' : '1'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#f8fafc">01 · {nodes.n1.title}</text>
                <text x="16" y="50" fontSize="10.5" fill="#94a3b8">{zh ? '标定 RGB-D / 点云 · 实物坐标系对齐' : 'Calibrated RGB-D / point clouds · Object frames'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? '显式分离实测值、拟合值与未知遮挡' : 'Separates measured facts vs. occluded unknowns'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#38bdf8">{zh ? '输入隔离：不接触任务指令或下游评测' : 'Input-isolated from downstream task & eval'}</text>
              </g>

              <line x1="334" y1="106" x2="380" y2="106" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#abb-arr-cyan)" />

              {/* Node 02 */}
              <g
                className={`svg-node${selectedNode === 'n2' ? ' svg-node-selected' : ''}`}
                transform="translate(388, 54)"
                onClick={() => setSelectedNode(selectedNode === 'n2' ? null : 'n2')}
              >
                <rect width="304" height="104" rx="8" fill="#0d1726" stroke={selectedNode === 'n2' ? '#38bdf8' : 'rgba(56,189,248,0.42)'} strokeWidth={selectedNode === 'n2' ? '1.8' : '1.2'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#7dd3fc">02 · {zh ? '可编辑源码重建与只读验收' : 'Editable Procedural Code & Audit'}</text>
                <text x="16" y="50" fontSize="10.5" fill="#cbd5e1">{zh ? 'Blender Python 直接引用冻结米制参数' : 'Blender Python bound to frozen metric records'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? '独立进程回读最终求值网格与碰撞包络' : 'Independent process audits evaluated meshes'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#5eead4">{zh ? '源码 + 测量 = 不可变资产版本 W' : 'Source + frozen metrics = immutable world W'}</text>
              </g>

              <line x1="692" y1="106" x2="738" y2="106" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#abb-arr-cyan)" />

              {/* Node 03 */}
              <g
                className={`svg-node${selectedNode === 'n3' ? ' svg-node-selected' : ''}`}
                transform="translate(746, 54)"
                onClick={() => setSelectedNode(selectedNode === 'n3' ? null : 'n3')}
              >
                <rect width="302" height="104" rx="8" fill="#0d1320" stroke={selectedNode === 'n3' ? '#38bdf8' : 'rgba(148,163,184,0.28)'} strokeWidth={selectedNode === 'n3' ? '1.8' : '1'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#f8fafc">03 · {zh ? 'Port–Mate 接口与物理求解' : 'Port–Mate & Physics Feasibility'}</text>
                <text x="16" y="50" fontSize="10.5" fill="#94a3b8">{zh ? 'CAD 启发功能端口 · 显式任务约束' : 'CAD-inspired part interfaces & constraints'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? 'LLM/VLM 关系规划 + 确定性几何求解' : 'LLM/VLM planning + deterministic solver'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#38bdf8">{zh ? 'OmniGibson / MuJoCo 物理稳态校验' : 'OmniGibson / MuJoCo stability verification'}</text>
              </g>
            </g>

            {/* Vertical handoff connector from Loop I -> Loop II */}
            <path
              className="svg-flow-dash"
              d="M 540 158 L 540 202 L 183 202 L 183 232"
              fill="none"
              stroke="#5eead4"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              markerEnd="url(#abb-arr-teal)"
            />

            {/* LOOP II BAND */}
            <g style={{ opacity: opLoop2, transition: 'opacity 0.25s ease' }}>
              <rect x="14" y="194" width="1052" height="184" rx="10" fill="rgba(20,184,166,0.03)" stroke="rgba(94,234,212,0.2)" />
              <text x="32" y="218" fontSize="10" fontWeight="600" letterSpacing="0.09em" fill="#5eead4">
                {zh ? 'LOOP II · 策略与反馈层 — 并行扰动数字孪生、沙盒闭环审计与 CODING AGENT 协同迭代' : 'LOOP II · POLICY & FEEDBACK LAYER — PERTURBED TWINS, SANDBOXED AUDITING & AGENT CO-ITERATION'}
              </text>

              {/* Node 04 */}
              <g
                className={`svg-node${selectedNode === 'n4' ? ' svg-node-selected' : ''}`}
                transform="translate(32, 236)"
                onClick={() => setSelectedNode(selectedNode === 'n4' ? null : 'n4')}
              >
                <rect width="302" height="104" rx="8" fill="#0d1320" stroke={selectedNode === 'n4' ? '#5eead4' : 'rgba(94,234,212,0.34)'} strokeWidth={selectedNode === 'n4' ? '1.8' : '1.1'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#f8fafc">04 · {nodes.n4.title}</text>
                <text x="16" y="50" fontSize="10.5" fill="#94a3b8">{zh ? '系统扰动尺度、质量、摩擦与碰撞近似' : 'Perturbs scale, mass, friction & collision hulls'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? '叠加相机配准残差、工具偏移与控制时延' : 'Injects registration residuals, offsets & latency'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#5eead4">{zh ? '同初态换目标 / 边界 / 极值组合压力题' : 'Paired goal swaps, boundary & extreme suites'}</text>
              </g>

              <line x1="334" y1="288" x2="380" y2="288" stroke="#5eead4" strokeWidth="1.4" markerEnd="url(#abb-arr-teal)" />

              {/* Node 05 */}
              <g
                className={`svg-node${selectedNode === 'n5' ? ' svg-node-selected' : ''}`}
                transform="translate(388, 236)"
                onClick={() => setSelectedNode(selectedNode === 'n5' ? null : 'n5')}
              >
                <rect width="304" height="104" rx="8" fill="#0d1320" stroke={selectedNode === 'n5' ? '#5eead4' : 'rgba(148,163,184,0.28)'} strokeWidth={selectedNode === 'n5' ? '1.8' : '1'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#f8fafc">05 · {zh ? '隔离沙盒闭环策略评测' : 'Isolated Sandboxed Evaluation'}</text>
                <text x="16" y="50" fontSize="10.5" fill="#94a3b8">{zh ? '冻结单一观测条件化策略 P（无真值泄漏）' : 'Frozen observation-conditioned policy P'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? '独立裁判 J 逐毫秒审计接触、载荷与终态' : 'Stepwise contact, load & stability judge J'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#38bdf8">{zh ? '盲测种子隔离 · 确定性重放与哈希校验' : 'Blind-seed isolation · Deterministic replay'}</text>
              </g>

              <line x1="692" y1="288" x2="738" y2="288" stroke="#5eead4" strokeWidth="1.4" markerEnd="url(#abb-arr-teal)" />

              {/* Node 06 */}
              <g
                className={`svg-node${selectedNode === 'n6' ? ' svg-node-selected' : ''}`}
                transform="translate(746, 236)"
                onClick={() => setSelectedNode(selectedNode === 'n6' ? null : 'n6')}
              >
                <rect width="302" height="104" rx="8" fill="#081c24" stroke={selectedNode === 'n6' ? '#67e8f9' : '#2dd4bf'} strokeWidth={selectedNode === 'n6' ? '2' : '1.3'} />
                <text x="16" y="26" fontSize="11.5" fontWeight="600" fill="#99f6e4">06 · {zh ? 'Coding Agent 协同迭代' : 'Coding-Agent Co-Iteration'}</text>
                <text x="16" y="50" fontSize="10.5" fill="#cbd5e1">{zh ? '分析只读日志 E · 定位最早可观测偏差' : 'Reads immutable traces E · Earliest divergence'}</text>
                <text x="16" y="69" fontSize="10.5" fill="#94a3b8">{zh ? '提出可证伪补丁：分别改进 W 或改进 P' : 'Falsifiable patches to twin W or policy P'}</text>
                <text x="16" y="90" fontSize="9.5" fill="#67e8f9">{zh ? '(W₀,W₁) × (P₀,P₁) 交叉验收后准入' : 'Gated by (W₀,W₁) × (P₀,P₁) cross-eval'}</text>
              </g>

              {/* Feedback loop along bottom */}
              <path
                className="svg-flow-dash"
                d="M 897 340 L 897 362 L 540 362 L 540 344"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.3"
                strokeDasharray="5 4"
                markerEnd="url(#abb-arr-cyan)"
              />
              <text x="720" y="357" textAnchor="middle" fontSize="9.5" fontWeight="500" fill="#7dd3fc">
                {zh ? '交叉对照复测 ΔW / ΔP · 内部实现与未公开指标保密中' : 'Cross-evaluated ΔW / ΔP updates · Internals & benchmarks redacted'}
              </text>
            </g>
          </svg>
        </div>

        <div className="arch-inspector">
          {activeDetail ? (
            <>
              <div className="arch-inspector-head">
                <span className="arch-inspector-badge">STAGE {activeDetail.code}</span>
                <strong>{activeDetail.title}</strong>
                <span className="arch-inspector-sub">{activeDetail.sub}</span>
              </div>
              <p>{activeDetail.detail}</p>
            </>
          ) : (
            <p className="arch-inspector-hint">
              {zh
                ? '💡 提示：点击上方任意模块（01–06），可查看该环节在脱敏架构中的职责与数据隔离边界。'
                : '💡 Tip: Select any module (01–06) above to inspect its role and isolation boundary within the dual-loop paradigm.'}
            </p>
          )}
        </div>
      </div>
    )
  }

  // ShareTronic Interactive Dark-Studio Architecture Diagram
  const stNodes = {
    s1: {
      loop: 'loopA',
      code: '01',
      title: zh ? '跨本体环境迁移' : 'Cross-Embodiment Migration',
      sub: 'Orbit → NVIDIA Isaac Lab / Sim',
      detail: zh
        ? '在入职首月将原面向无人机的 NavRL 框架从 Orbit 迁移至 NVIDIA Isaac Lab，重构 12 自由度宇树 Go2 的观测坐标系、雷达视场参数与动态障碍物表征。'
        : 'Migrated UAV NavRL from Orbit to NVIDIA Isaac Lab / Isaac Sim for a 12-DoF Unitree Go2, reworking heading frames, radar frustums, and dynamic-obstacle kinematics.',
    },
    s2: {
      loop: 'loopA',
      code: '02',
      title: zh ? '步态奖励塑形与域随机化' : 'Gait Reward Shaping & Randomization',
      sub: zh ? 'L40 GPU 并行训练 · 抑制侧身横走' : 'Parallel L40 Training · Suppress Crab-Walk',
      detail: zh
        ? '针对无人机全向假设导致的四足侧身行走（Crab-Walk）与航向摆动，重构速度、朝向与平滑惩罚项，并注入控制延迟、传感噪声与外力推搡域随机化。'
        : 'Eliminated sideways crab-walking and abrupt yaw swings via gait-aware velocity and heading penalties paired with domain randomization over control delay, radar noise, and external pushes.',
    },
    s3: {
      loop: 'loopA',
      code: '03',
      title: zh ? 'ROS2 感知建图链路排障' : 'ROS2 Perception & Map Diagnostics',
      sub: zh ? '锁定移动障碍局部占据地图延迟根因' : 'Isolated Dynamic Occupancy-Map Update Lag',
      detail: zh
        ? '外场实测面对走动行人避让迟缓时，逐层排查相机流、DDS 通信与建图节点，将瓶颈精准锁定在移动目标触发的局部占据栅格地图更新延迟，而非盲目重训策略。'
        : 'Audited camera streams, DDS transport, and mapping nodes during field trials, isolating delayed pedestrian avoidance to local occupancy-map update lag rather than policy latency.',
    },
    s4: {
      loop: 'loopA',
      code: '04',
      title: zh ? 'Unitree Go2 外场实机验证' : 'Unitree Go2 Field Deployment',
      sub: zh ? '速度指令闭环与 OOD 密集障碍边界归档' : 'On-Robot Closed-Loop & OOD Boundary Audit',
      detail: zh
        ? '完成实机室内外巡航验证，同时清晰记录纯反应式无记忆策略在陌生密集障碍下的泛化瓶颈——直接驱动后续在 ABB 转向显式三维场景表征。'
        : 'Validated forward-aligned patrol navigation on physical hardware while documenting OOD clutter limits of memoryless reactive policies—directly motivating my pivot to explicit 3D scene structure.',
    },
    s5: {
      loop: 'streamB',
      code: 'B',
      title: zh ? '第一视角视频空间轨迹预研' : 'Egocentric Video-to-Navigation R&D',
      sub: 'Handheld Video → VGGT 3D + DINO → Velocity Prototype',
      detail: zh
        ? '面向团队拓展的人形机器人导航方向，搭建第一视角人类行走视频批处理原型，结合 VGGT 三维几何提取与 DINO 视觉特征探索扩散式连续速度监督。'
        : 'Prototyped batch processing over handheld and online human walking videos combining VGGT 3D geometry recovery and DINO features to explore diffusion-based velocity generation for humanoid navigation.',
    },
  }
  const stDetail = selectedNode ? stNodes[selectedNode] : null
  const opA = focusMode === 'streamB' ? 0.28 : 1
  const opB = focusMode === 'loopA' ? 0.28 : 1

  return (
    <div className="arch-card arch-card-dark">
      <div className="arch-card-head">
        <div>
          <span className="section-kicker">
            {zh ? '交互式系统架构图 / 四足 RL 导航与 Sim2Real 闭环' : 'Interactive System Architecture / Quadruped RL & Sim2Real Loop'}
          </span>
          <p className="arch-caption">
            {zh
              ? '点击模块查看排障细节 · 从 Isaac Lab 跨本体迁移、ROS2 实机排障到第一视角数据预研'
              : 'Click any stage for diagnostic notes · Isaac Lab training, Unitree Go2 ROS2 triage & VGGT egocentric R&D'}
          </p>
        </div>
        <div className="arch-tabs" role="tablist">
          {[
            ['all', zh ? '完整系统' : 'Full Stack'],
            ['loopA', zh ? 'Loop A · 四足 Sim2Real' : 'Loop A · Go2 Sim2Real'],
            ['streamB', zh ? 'Stream B · 第一视角数据' : 'Stream B · Egocentric R&D'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={focusMode === id}
              className={focusMode === id ? 'active' : ''}
              onClick={() => setFocusMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="arch-svg-scroll">
        <svg
          className="arch-svg"
          viewBox="0 0 1080 354"
          role="img"
          aria-label={zh ? 'ShareTronic 四足机器人 RL 导航与 Sim2Real 架构图' : 'ShareTronic quadruped RL navigation and Sim2Real architecture'}
        >
          <defs>
            <marker id="st-arr-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#38bdf8" />
            </marker>
            <marker id="st-arr-t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#5eead4" />
            </marker>
          </defs>

          <g style={{ opacity: opA, transition: 'opacity 0.25s ease' }}>
            <rect x="14" y="14" width="1052" height="202" rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(148,163,184,0.18)" />
            <text x="32" y="38" fontSize="10" fontWeight="600" letterSpacing="0.08em" fill="#38bdf8">
              {zh ? 'LOOP A · ISAAC SIM / LAB 强化学习导航训练 → UNITREE GO2 ROS2 实机部署与排障' : 'LOOP A · ISAAC SIM / LAB RL TRAINING → UNITREE GO2 ROS2 DEPLOYMENT & DIAGNOSTICS'}
            </text>

            <g className={`svg-node${selectedNode === 's1' ? ' svg-node-selected' : ''}`} transform="translate(32, 54)" onClick={() => setSelectedNode(selectedNode === 's1' ? null : 's1')}>
              <rect width="228" height="96" rx="8" fill="#0d1320" stroke={selectedNode === 's1' ? '#38bdf8' : 'rgba(148,163,184,0.28)'} strokeWidth={selectedNode === 's1' ? '1.8' : '1'} />
              <text x="14" y="24" fontSize="11.5" fontWeight="600" fill="#f8fafc">01 · {stNodes.s1.title}</text>
              <text x="14" y="46" fontSize="10.5" fill="#94a3b8">Orbit → NVIDIA Isaac Lab / Sim</text>
              <text x="14" y="64" fontSize="10" fill="#94a3b8">{zh ? 'UAV NavRL 适配 12-DoF Go2' : 'UAV NavRL adapted to 12-DoF Go2'}</text>
              <text x="14" y="83" fontSize="9.5" fill="#38bdf8">{zh ? '朝向对齐 · 雷达视场 · 动态障碍' : 'Heading frame · Radar · Obstacles'}</text>
            </g>

            <line x1="260" y1="102" x2="290" y2="102" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#st-arr-c)" />

            <g className={`svg-node${selectedNode === 's2' ? ' svg-node-selected' : ''}`} transform="translate(296, 54)" onClick={() => setSelectedNode(selectedNode === 's2' ? null : 's2')}>
              <rect width="242" height="96" rx="8" fill="#0d1320" stroke={selectedNode === 's2' ? '#38bdf8' : 'rgba(148,163,184,0.28)'} strokeWidth={selectedNode === 's2' ? '1.8' : '1'} />
              <text x="14" y="24" fontSize="11.5" fontWeight="600" fill="#f8fafc">02 · {stNodes.s2.title}</text>
              <text x="14" y="46" fontSize="10.5" fill="#cbd5e1">{zh ? '抑制侧身横走与航向抖动' : 'Suppress crab-walk & yaw drift'}</text>
              <text x="14" y="64" fontSize="10" fill="#94a3b8">{zh ? '控制延迟 · 雷达噪声 · 外力推搡' : 'Delay · Noise · External pushes'}</text>
              <text x="14" y="83" fontSize="9.5" fill="#38bdf8">{zh ? 'L40 并行策略迭代与定量评测' : 'Parallel L40 training sweeps'}</text>
            </g>

            <line x1="538" y1="102" x2="568" y2="102" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#st-arr-c)" />

            <g className={`svg-node${selectedNode === 's3' ? ' svg-node-selected' : ''}`} transform="translate(574, 54)" onClick={() => setSelectedNode(selectedNode === 's3' ? null : 's3')}>
              <rect width="234" height="96" rx="8" fill="#081c24" stroke={selectedNode === 's3' ? '#67e8f9' : '#2dd4bf'} strokeWidth={selectedNode === 's3' ? '2' : '1.3'} />
              <text x="14" y="24" fontSize="11.5" fontWeight="600" fill="#99f6e4">03 · {stNodes.s3.title}</text>
              <text x="14" y="46" fontSize="10.5" fill="#cbd5e1">{zh ? '相机流 · DDS 通信 · 局部栅格' : 'Camera · DDS · Occupancy map'}</text>
              <text x="14" y="64" fontSize="10" fill="#94a3b8">{zh ? '定位动态避障响应滞后根因：' : 'Dynamic-obstacle failure root:'}</text>
              <text x="14" y="83" fontSize="9.5" fontWeight="600" fill="#5eead4">{zh ? '移动目标占据地图更新延迟' : 'Moving-object map update lag'}</text>
            </g>

            <line x1="808" y1="102" x2="838" y2="102" stroke="#5eead4" strokeWidth="1.4" markerEnd="url(#st-arr-t)" />

            <g className={`svg-node${selectedNode === 's4' ? ' svg-node-selected' : ''}`} transform="translate(844, 54)" onClick={() => setSelectedNode(selectedNode === 's4' ? null : 's4')}>
              <rect width="204" height="96" rx="8" fill="#0d1726" stroke={selectedNode === 's4' ? '#38bdf8' : 'rgba(56,189,248,0.42)'} strokeWidth={selectedNode === 's4' ? '1.8' : '1.2'} />
              <text x="14" y="24" fontSize="11.5" fontWeight="600" fill="#ffffff">04 · {stNodes.s4.title}</text>
              <text x="14" y="46" fontSize="10.5" fill="#cbd5e1">{zh ? '实机巡航闭环与步态验证' : 'On-robot velocity & gait checks'}</text>
              <text x="14" y="64" fontSize="10" fill="#94a3b8">{zh ? '归档陌生密集障碍 OOD 边界' : 'Cataloged dense OOD limits'}</text>
              <text x="14" y="83" fontSize="9.5" fill="#67e8f9">{zh ? '启发转向三维结构世界表征' : 'Motivated 3D world structure'}</text>
            </g>

            <path
              className="svg-flow-dash"
              d="M 946 150 L 946 190 L 417 190 L 417 154"
              fill="none"
              stroke="#5eead4"
              strokeWidth="1.4"
              strokeDasharray="6 4"
              markerEnd="url(#st-arr-t)"
            />
            <text x="682" y="185" textAnchor="middle" fontSize="10" fontWeight="500" fill="#5eead4">
              {zh ? '外场实机失效归因反哺仿真奖励与时延配置' : 'Field failure triage refines sim rewards & latency'}
            </text>
          </g>

          <g style={{ opacity: opB, transition: 'opacity 0.25s ease' }} className={`svg-node${selectedNode === 's5' ? ' svg-node-selected' : ''}`} onClick={() => setSelectedNode(selectedNode === 's5' ? null : 's5')}>
            <rect x="14" y="232" width="1052" height="108" rx="10" fill="rgba(20,184,166,0.03)" stroke={selectedNode === 's5' ? '#5eead4' : 'rgba(94,234,212,0.22)'} strokeWidth={selectedNode === 's5' ? '1.6' : '1'} />
            <text x="32" y="256" fontSize="10" fontWeight="600" letterSpacing="0.08em" fill="#5eead4">
              {zh ? 'STREAM B · 面向人形机器人导航的第一视角（EGOCENTRIC）视频数据预研' : 'STREAM B · EGOCENTRIC VIDEO-TO-NAVIGATION DATA PIPELINE (HUMANOID R&D)'}
            </text>

            <g transform="translate(32, 268)">
              <rect width="292" height="56" rx="7" fill="#0d1320" stroke="rgba(148,163,184,0.26)" />
              <text x="14" y="23" fontSize="11" fontWeight="600" fill="#f8fafc">{zh ? '手持相机与第一视角人类行走视频' : 'Handheld & First-Person Walking Videos'}</text>
              <text x="14" y="42" fontSize="10" fill="#94a3b8">{zh ? '非结构化真实室内外视觉序列' : 'Unstructured indoor/outdoor visual sequences'}</text>
            </g>

            <line x1="324" y1="296" x2="372" y2="296" stroke="#38bdf8" strokeWidth="1.4" markerEnd="url(#st-arr-c)" />

            <g transform="translate(378, 268)">
              <rect width="322" height="56" rx="7" fill="#0d1320" stroke="rgba(148,163,184,0.26)" />
              <text x="14" y="23" fontSize="11" fontWeight="600" fill="#f8fafc">{zh ? 'VGGT 三维空间提取 + DINO 视觉特征' : 'VGGT 3D Geometry + DINO Feature Extraction'}</text>
              <text x="14" y="42" fontSize="10" fill="#94a3b8">{zh ? '批处理恢复相机位姿、局部深度与几何线索' : 'Batch camera-pose, depth & spatial structure recovery'}</text>
            </g>

            <line x1="700" y1="296" x2="748" y2="296" stroke="#5eead4" strokeWidth="1.4" markerEnd="url(#st-arr-t)" />

            <g transform="translate(754, 268)">
              <rect width="294" height="56" rx="7" fill="#081c24" stroke="rgba(94,234,212,0.45)" />
              <text x="14" y="23" fontSize="11" fontWeight="600" fill="#99f6e4">{zh ? '具身视觉导航轨迹与速度生成原型' : 'Navigation Trajectory & Velocity Supervision'}</text>
              <text x="14" y="42" fontSize="10" fill="#cbd5e1">{zh ? '探索扩散策略由视觉序列生成连续运动指令' : 'Prototype pipeline for humanoid visual navigation'}</text>
            </g>
          </g>
        </svg>
      </div>

      <div className="arch-inspector">
        {stDetail ? (
          <>
            <div className="arch-inspector-head">
              <span className="arch-inspector-badge">STAGE {stDetail.code}</span>
              <strong>{stDetail.title}</strong>
              <span className="arch-inspector-sub">{stDetail.sub}</span>
            </div>
            <p>{stDetail.detail}</p>
          </>
        ) : (
          <p className="arch-inspector-hint">
            {zh
              ? '💡 提示：点击上方任意环节（01–04 或 Stream B）查看仿真迁移、外场排障与数据预研细节。'
              : '💡 Tip: Click any stage (01–04 or Stream B) above to view engineering and field-triage notes.'}
          </p>
        )}
      </div>
    </div>
  )
}

