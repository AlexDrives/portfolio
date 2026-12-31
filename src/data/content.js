export const languages = ['en', 'zh']

const scout = {
  id: 'scout',
  title: 'Hackathon Radar Scout',
  icon: '/scout-logo.png',
  url: 'https://www.agensi.io/skills/hackathon-radar-scout',
  featured: true,
}

const scoutLinks = (skill, hardware, software) => [
  { label: skill, url: scout.url },
  { label: hardware, url: 'https://alexdrives.github.io/hardware-hackathon-radar/' },
  { label: software, url: 'https://github.com/AlexDrives/software-ai-hackathon-radar' },
]

export const content = {
  en: {
    localeLabel: 'EN',
    switchLabel: 'Language',
    cvUrl: '/Junhao_Liu_CV.pdf?v=20261228',
    nav: {
      home: 'Home',
      research: 'Research',
      experience: 'Experience',
      projects: 'Work',
      about: 'About',
      contact: 'Contact',
      cv: 'CV',
      navigate: 'Navigation',
      menu: 'Menu',
      identity: 'Junhao Liu',
      subIdentity: '刘俊豪',
    },
    hero: {
      eyebrow: 'Embodied AI & Robotics · SJTU ’27',
      name: 'Junhao Liu',
      alias: 'Alex',
      headline: 'Turning 3D perception into verifiable robotic action.',
      focus: 'Senior undergraduate at Shanghai Jiao Tong University and R&D intern at ABB Robotics—building measurement-grounded Real2Sim twins and audited robot policies.',
      work: 'Selected work',
      email: 'Email',
      paperLabel: 'CCC 2027 · Under review',
      paperTitle: 'From Clean Demos to Cluttered Scenes',
      paperText: '8,000-rollout bimanual VLA generalization audit.',
      scout,
      scoutLabel: 'Free agent skill · Agensi',
      scoutText: 'Global hackathon deadlines, eligibility & travel grants.',
    },
    research: {
      kicker: 'Research / 01',
      heading: '3D geometry, verifiable simulation, and embodied control.',
      items: [
        {
          number: '01',
          title: '3D Vision & Affordances',
          description: 'Turning metric observations into explicit part-level spatial constraints.',
          flow: 'Geometry → Parts → Constraints',
        },
        {
          number: '02',
          title: 'Real-to-Code-to-Sim',
          description: 'Editable programmatic assets and parallel perturbed digital twins.',
          flow: 'RGB-D → Code → Twins',
        },
        {
          number: '03',
          title: 'VLA & Audited Control',
          description: 'Closed-loop robot policies paired with System-2 harnesses and sandboxed checks.',
          flow: 'Policy → Audit → Robot',
        },
      ],
    },
    experience: {
      kicker: 'Experience / 02',
      heading: 'Between physical simulation and real hardware.',
      read: 'Case study',
      items: [
        {
          title: 'Environment Reasoning R&D Intern',
          organization: 'ABB Robotics',
          location: 'Shanghai',
          date: 'Jun 2026 — Present',
          tags: ['Real2Code2Sim', 'MuJoCo · OmniGibson', 'Digital Twins', 'Coding Agents'],
          description:
            'Measurement-driven procedural Real2Sim, CAD-inspired Port–Mate interfaces, parallel perturbed twin auditing, and coding-agent co-iteration (ongoing R&D; paper in preparation).',
          slug: 'abb',
        },
        {
          title: 'Robotics Algorithm Intern',
          organization: 'ShareTronic',
          location: 'Shanghai',
          date: 'Apr 2026 — Jun 2026',
          tags: ['Isaac Sim / Lab', 'Unitree Go2', 'ROS2 · Sim2Real', 'VGGT'],
          description:
            'Adapted NavRL quadruped visual navigation in Isaac Lab, isolated real-robot ROS2 occupancy-map lag, and prototyped VGGT egocentric trajectory extraction.',
          slug: 'sharetronic',
        },
      ],
    },
    projects: {
      kicker: 'Selected Work / 03',
      heading: 'Papers, open-source tools, and robot systems.',
      pagesHub: 'Project Pages',
      github: '@AlexDrives',
      caseNotes: 'Details',
      items: [
        {
          slug: 'clean2clutter',
          title: 'From Clean Demos to Cluttered Scenes',
          role: 'CCC 2027 Manuscript (Under Review)',
          date: 'Dec 2026',
          tags: ['RoboTwin 2.0', 'LingBot-VLA 6B', 'Eval Audit'],
          description:
            'Audited clean-only transfer of a 6B bimanual VLA across 8,000 rollouts, isolating +7.21 pp Stage-2 C2R gain and exposing 10-ep selection bias.',
          metrics: ['82.2% C2C · 57.3% C2R', '8,000 rollouts', '+7.21 pp Stage-2'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: 'Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: 'PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
            { label: 'Code', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
          ],
          featured: true,
        },
        {
          slug: 'lingbot',
          title: 'Ant LingBot Embodied AI Challenge',
          role: 'Team fbfyfbf · Sim & 48h Real-Robot Finals',
          date: 'Sep — Nov 2026',
          tags: ['Cobot Magic', '200 Hz DAgger', 'Async RTC'],
          description:
            '6th / 1,855 in 50-task simulation prelims; led 48h dual-arm real-robot teleop (646 demos), async RTC, and DeepSeek subtask scheduling.',
          metrics: ['#6 / 1,855', '646 real demos', 'Excellence Award'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: 'Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: 'Repo', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
          ],
        },
        {
          slug: 'rna',
          title: 'RNA 3D Structure Reconstruction',
          role: 'Research Assistant · SE(3) Geometry',
          date: 'Oct 2025 — Jan 2026',
          tags: ['GCP-VQVAE', 'AF2 IPA', 'RNA FAPE'],
          description:
            'Extended SE(3)-equivariant GCP-VQVAE to RNA backbones with cd-hit c80 splits, 6-torsion frames, and an AlphaFold2-style IPA decoder.',
          metrics: ['1.08 Å MAE', '0.79 TM-score', 'c80 split'],
          url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
          ],
        },
        {
          slug: 'dice',
          title: 'Autonomous Robotic Dice Stacking',
          role: 'SJTU Course Project · 100 / 100 (#1 / 38)',
          date: 'Mar — May 2026',
          tags: ['OpenCV / OpenMV', 'Calibration', '4-DOF Arm'],
          description:
            'Checkerboard undistortion, 27-dice single-view detection, and 438-pair quadratic-residual calibration driving a 4-DOF suction arm.',
          metrics: ['0.740 mm error', '6 dice / 26s', '#1 / 38'],
          url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
          ],
        },
        {
          slug: 'kuhn',
          title: 'Game Solving: Self-Play RL vs. CFR',
          role: 'Independent Study · Sequential Decisions',
          date: 'Nov — Dec 2025',
          tags: ['REINFORCE', 'CFR / CFR+', 'OpenSpiel'],
          description:
            'Diagnosed policy oscillation in PyTorch self-play REINFORCE against exact Nash exploitability decay of CFR / CFR+.',
          metrics: ['Exact Exploitability', 'PyTorch vs OpenSpiel'],
          url: 'https://github.com/AlexDrives/kuhn_poker-exp',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
          ],
        },
        {
          ...scout,
          slug: 'scout',
          role: 'Free Agent Skill · Agensi',
          date: 'Dec 2026 — Present',
          description:
            'Verifies official hackathon deadlines, student eligibility, and fine-print travel grants directly through your AI agent.',
          example: 'Find XR hackathons open to students in China with flight grants.',
          metrics: ['33+ events', 'Dated sources', 'EN / 中文'],
          links: scoutLinks('Agensi', 'Hardware', 'Software'),
        },
      ],
    },
    about: {
      kicker: 'About / 04',
      heading: 'Pairing explicit 3D structure with learned robotic behavior.',
      paragraphs: [
        'Senior undergraduate in Intelligent Perception Engineering at Shanghai Jiao Tong University. My trajectory spans SE(3) RNA modeling, quadruped ROS2 deployment, Real2Sim spatial reasoning at ABB Robotics, and 6B dual-arm VLA evaluation.',
        'I care most about making physical assumptions explicit, failure modes diagnosable, and simulation genuinely predictive of hardware.',
      ],
      education: 'Education',
      school: 'Shanghai Jiao Tong University',
      major: 'B.E. in Intelligent Perception Engineering',
      department: 'School of Automation & Intelligent Sensing',
      expected: 'Class of 2027 · Major GPA 3.81 / 4.3',
      scores: 'GRE Q170 · TOEFL 107',
      beyondLabel: 'Off the Clock',
      beyondText:
        '48-hour hardware hackathons, basketball (Cade Cunningham fan), electric guitar (SRV, Pink Floyd, King Crimson), cars (AlexDrives), Blade Runner, Dark Souls, Civilization, and Texas Hold’em.',
      easterEggLabel: 'Easter Egg · literally-me',
      portraitAlt: 'Portrait of Junhao Liu',
    },
    contact: {
      kicker: 'Technical Stack / 05',
      contact: 'Contact',
      heading: 'Open to research discussions and 2027 graduate opportunities.',
      subcopy:
        'Interested in 3D vision, spatial reasoning, Real2Sim simulation agents, world models, and agentic robotics.',
      github: 'github.com/AlexDrives',
      projectHub: 'alexdrives.github.io (Project Pages)',
      resume: 'Curriculum Vitae (PDF)',
      easterEgg: 'Easter Egg · literally-me',
      stack: {
        'Embodied AI & Simulation': [
          'MuJoCo',
          'OmniGibson',
          'NVIDIA Isaac Sim / Lab',
          'ROS2',
          'LingBot-VLA',
          'RoboTwin',
        ],
        'Vision, Learning & Agents': [
          'PyTorch',
          'OpenCV',
          'VGGT',
          'LangGraph',
          'Coding Agents',
          'OpenSpiel',
        ],
        'Languages & Formats': ['Python', 'C++', 'C', 'MATLAB / Simulink', 'USD / MJCF', 'HDF5'],
        'Hardware & Modeling': [
          'Unitree Go2',
          'AgileX Cobot Magic',
          'Franka Panda (Sim)',
          'Blender Python',
          'SolidWorks',
          'Docker',
        ],
      },
      flow: 'Measure → Code → Twin → Audit → Act',
    },
    detail: {
      back: 'Back to overview',
      backHome: 'Back home',
      switchCase: 'Switch case study',
      visualsKicker: 'Simulation & Port Geometry / Visuals',
      modulesKicker: 'Engineering Architecture / Deep Dive',
      figureLabel: 'Fig.',
      boundariesKicker: 'Research Frontiers & Open Questions',
      boundariesTitle: 'Where this work connects to next-stage doctoral questions.',
      return: 'Back to overview',
      viewOther: 'Next Case Study:',
      notFound: 'Experience entry not found.',
      abb: {
        eyebrow: 'Experience / 01 · Ongoing Research (Dec 2026)',
        title: 'Environment Reasoning R&D Intern',
        organization: 'ABB Robotics',
        date: 'Jun 2026 — Present · Shanghai',
        lead: 'Measurement-grounded Real-to-Code-to-Sim, parallel perturbed digital twins, and coding-agent co-iteration.',
        summary:
          'Building editable programmatic simulation worlds from metric observations, auditing closed-loop manipulation policies inside isolated sandboxes, and testing how offline coding agents refine worlds and policies.',
        tags: ['Real-to-Code-to-Sim', 'MuJoCo · OmniGibson', 'Port–Mate', 'Digital Twins'],
        confidentialityNotice: {
          kicker: 'Pre-Publication Notice',
          badge: 'Ongoing R&D · Details Redacted',
          body: 'Active R&D in preparation for publication. Internal code, visual captures, videos, and unpublished metrics are omitted; only conceptual diagrams and engineering principles are shown.',
        },
        facts: [
          ['Status', 'Active R&D · Paper in Preparation'],
          ['Assets', 'Metric-Bound Blender Python'],
          ['Auditing', 'Isolated Sandboxed Twin Suite'],
          ['Iteration', 'Offline Coding-Agent Co-Evolution'],
        ],
        studioKicker: 'Interactive System Model',
        studioTitle: 'Four-stage conceptual loop — click each stage to inspect its geometry.',
        studioStages: [
          {
            tab: '01 · Real → Code',
            title: 'Measurement-Driven Procedural Assets',
            points: [
              'Calibrated RGB-D & point clouds directly bind parametric dimensions in Blender Python.',
              'Task-isolated build pipeline followed by an independent read-only geometry & collision audit.',
              'Source code plus frozen metric records act as the immutable world state W.',
            ],
          },
          {
            tab: '02 · Parallel Twins',
            title: 'Perturbed Physical & Sensing Families',
            points: [
              'Derive parallel MuJoCo twins perturbing scale, mass, friction, and collision hulls.',
              'Inject camera registration residuals, tool mounting offsets, and control latency.',
              'Paired goal-swap, boundary, and combined-extreme stress suites.',
            ],
          },
          {
            tab: '03 · Sandbox Audit',
            title: 'Stepwise Contact & Terminal Qualification',
            points: [
              'Single frozen policy P runs in isolated containers with zero simulator ground-truth IDs.',
              'Independent judge J audits every physics step for penetration, peak loads, and stability.',
              'Filters unsafe mid-trajectory impacts that terminal pose metrics overlook.',
            ],
          },
          {
            tab: '04 · Co-Iteration',
            title: 'Coding-Agent Twin & Policy Refinement',
            points: [
              'Offline coding agent inspects immutable logs E to locate the earliest observable divergence.',
              'Proposes falsifiable patches separately to twin code (ΔW) or control code (ΔP).',
              'Adopted only after (W₀, W₁) × (P₀, P₁) cross-evaluation and blind-seed gating.',
            ],
          },
        ],
        specKicker: 'Separation Invariants',
        specTitle: 'Four strict engineering boundaries keeping simulation honest.',
        principles: [
          {
            title: 'Asset Build vs. Task Use',
            body: 'No ad-hoc mesh tweaks for specific tasks—assets pass independent read-only verification before release.',
          },
          {
            title: 'Measured vs. Unobserved',
            body: 'Bind measured dimensions explicitly in code; tag occluded interiors and dynamics as unverified priors.',
          },
          {
            title: 'Process vs. Terminal Judge',
            body: 'Reject mid-trajectory impact spikes and unexpected contacts even when final placement looks sub-millimeter.',
          },
          {
            title: 'World vs. Policy Updates',
            body: 'Cross-evaluate (W₀, W₁) × (P₀, P₁) so physics fixes and control improvements are never conflated.',
          },
        ],
        trajectoryNote: {
          kicker: 'Why This Direction',
          body: 'Real-robot failures in quadruped navigation and dual-arm VLA finals showed how quickly reactive policies break under physical drift—motivating editable, measurement-grounded twins that genuinely reduce hardware trial and error.',
        },
        boundaries: [
          {
            title: 'Sensor Realism & Abstention',
            body: 'Modeling real RGB-D dropouts and teaching policies to safely abstain when visual evidence is ambiguous.',
          },
          {
            title: 'Collision Discretization',
            body: 'Subtle hull-approximation shifts can flip contact-load safety verdicts despite tiny terminal pose errors.',
          },
          {
            title: 'Sim-to-Real Transfer Proof',
            body: 'Controlled equal-budget tests verifying when twin-code edits beat parameter randomization on real hardware.',
          },
        ],
        media: [],
        other: 'ShareTronic · Quadruped RL & Sim2Real',
        otherSlug: 'sharetronic',
      },
      sharetronic: {
        eyebrow: 'Experience / 02 · Embodied RL & Sim2Real',
        title: 'Robotics Algorithm Intern',
        organization: 'ShareTronic',
        date: 'Apr 2026 — Jun 2026 · Shanghai',
        lead: 'Cross-embodiment RL visual navigation on a 12-DoF Unitree Go2 and on-robot ROS2 latency triage.',
        summary:
          'Owned the Isaac Lab training-to-deployment loop for quadruped patrol navigation, resolved dynamic-obstacle field failures, and prototyped VGGT egocentric video pipelines.',
        tags: ['Isaac Sim / Lab', 'NavRL · PPO', 'Unitree Go2', 'ROS2 · Sim2Real'],
        facts: [
          ['Platform', 'Unitree Go2 (12-DoF) · ROS2'],
          ['Training', 'Orbit → Isaac Lab on L40s'],
          ['Field Fix', 'Isolated Dynamic Map Lag'],
          ['Data R&D', 'VGGT + DINO Egocentric Probe'],
        ],
        studioKicker: 'Interactive System Model',
        studioTitle: 'Four stages from Orbit migration to Unitree Go2 field deployment.',
        studioStages: [
          {
            tab: '01 · Migration',
            title: 'UAV NavRL → 12-DoF Quadruped',
            points: [
              'Migrated training from Orbit to NVIDIA Isaac Lab / Sim within month one.',
              'Redesigned observation frames, heading alignment, and radar frustums for legged dynamics.',
              'Built parallel L40 evaluation sweeps for quantitative rollout tracking.',
            ],
          },
          {
            tab: '02 · Gait Shaping',
            title: 'Eliminating Crab-Walk & Drift',
            points: [
              'Pure goal rewards induced sideways crab-walking that destabilized the hardware controller.',
              'Added lateral-slip, heading-alignment, and smoothness penalties.',
              'Randomized control latency, radar noise, and external disturbances.',
            ],
          },
          {
            tab: '03 · ROS2 Triage',
            title: 'Isolating Moving-Obstacle Lag',
            points: [
              'Go2 reacted slowly to walking pedestrians during afternoon field trials.',
              'Audited camera streams, DDS transport, and mapping nodes step by step.',
              'Pinned root cause to local occupancy-map update lag—fixed without destabilizing policy weights.',
            ],
          },
          {
            tab: '04 · Egocentric R&D',
            title: 'Human Walking Video to 3D Trajectories',
            points: [
              'Explored scalable passive human walking videos for upcoming humanoid navigation.',
              'Batched VGGT 3D geometry recovery alongside DINO visual features.',
              'Prototyped diffusion-based velocity prediction from first-person clips.',
            ],
          },
        ],
        specKicker: 'Sim-to-Real Diagnostics',
        specTitle: 'Four failure layers isolated across simulation and field tests.',
        principles: [
          {
            title: 'Cross-Embodiment Kinematics',
            body: 'Replaced holonomic UAV assumptions with forward-aligned quadruped heading & action bounds.',
          },
          {
            title: 'ROS2 Mapping Latency',
            body: 'Separated moving-object occupancy-map lag from neural policy inference during live triage.',
          },
          {
            title: 'Sensing & Actuation Gap',
            body: 'Injected real control delay, radar noise, and external pushes via Isaac Lab randomization.',
          },
          {
            title: 'Unseen Clutter Limits',
            body: 'Documented where memoryless reactive RL stalls—motivating explicit 3D scene representations.',
          },
        ],
        trajectoryNote: {
          kicker: 'Key Takeaway',
          body: 'Watching strong simulated policies stall in unfamiliar physical clutter proved reward tuning alone cannot solve generalization—leading directly to my Real2Sim spatial reasoning work at ABB.',
        },
        boundaries: [
          {
            title: 'Reactive vs. Spatial Memory',
            body: 'Memoryless local range policies avoid corridors well but struggle in occluded trap geometries.',
          },
          {
            title: 'Perception-Control Coupling',
            body: 'Timestamp alignment and map-update semantics often dominate policy architecture on real hardware.',
          },
          {
            title: 'Egocentric Viewpoint Shift',
            body: 'Mapping human head-height oscillation to legged velocity commands remains an open geometric gap.',
          },
        ],
        media: [],
        other: 'ABB Robotics · Real-to-Code-to-Sim & Digital Twins',
        otherSlug: 'abb',
      },
    },
  },
  zh: {
    localeLabel: '中文',
    switchLabel: '语言',
    cvUrl: '/Junhao_Liu_CV_ZH.pdf?v=20261226',
    nav: {
      home: '首页',
      research: '研究方向',
      experience: '实习经历',
      projects: '精选工作',
      about: '关于我',
      contact: '联系',
      cv: '简历',
      navigate: '页面导航',
      menu: '菜单',
      identity: '刘俊豪',
      subIdentity: 'Junhao Liu',
    },
    hero: {
      eyebrow: '具身智能与机器人 · 上海交通大学 2027 届',
      name: '刘俊豪',
      alias: 'Alex',
      headline: '让三维空间理解，\n走向可验证的物理行动。',
      focus: '上海交通大学智能感知工程大四在读，ABB Robotics 环境推理研发实习生——构建测量驱动的 Real2Sim 数字孪生与严格评测的机器人策略。',
      work: '精选工作',
      email: '邮件联系',
      paperLabel: 'CCC 2027 · 审稿中',
      paperTitle: '从干净示范到杂乱场景',
      paperText: '8,000 次仿真评测检验双臂 VLA 泛化。',
      scout,
      scoutLabel: '免费 Agent 技能 · Agensi',
      scoutText: '检索全球黑客松截止日、资格与差旅补助。',
    },
    research: {
      kicker: '研究关注 / 01',
      heading: '三维几何结构、可验证仿真与具身行动。',
      items: [
        {
          number: '01',
          title: '三维视觉与可供性',
          description: '从米制观测中提取显式的功能部件与空间约束。',
          flow: '几何 → 部件 → 约束',
        },
        {
          number: '02',
          title: 'Real-to-Code-to-Sim',
          description: '可编辑程序化仿真资产与并行扰动数字孪生。',
          flow: 'RGB-D → 源码 → 孪生',
        },
        {
          number: '03',
          title: 'VLA 与可审计控制',
          description: '闭环机器人策略结合 System 2 调度与沙盒验收。',
          flow: '策略 → 审计 → 真机',
        },
      ],
    },
    experience: {
      kicker: '实习经历 / 02',
      heading: '在物理仿真与真实硬件之间往返验证。',
      read: '专题详情',
      items: [
        {
          title: '环境推理研发实习生',
          organization: 'ABB Robotics',
          location: '上海',
          date: '2026 / 06 — 至今',
          tags: ['Real2Code2Sim', 'MuJoCo · OmniGibson', '并行孪生', 'Coding Agent'],
          description:
            '推进测量驱动的程序化 Real2Sim 重建、CAD 启发 Port–Mate 接口、并行扰动数字孪生审计与 Coding Agent 协同迭代（持续研发 · 论文冲刺中）。',
          slug: 'abb',
        },
        {
          title: '机器人算法实习生',
          organization: '协创数据（ShareTronic）',
          location: '上海',
          date: '2026 / 04 — 2026 / 06',
          tags: ['Isaac Sim / Lab', 'Unitree Go2', 'ROS2 · Sim2Real', 'VGGT'],
          description:
            '完成宇树 Go2 四足 NavRL 跨本体迁移与步态塑形，定位 ROS2 动态障碍地图更新延迟，并预研 VGGT 第一视角导航轨迹。',
          slug: 'sharetronic',
        },
      ],
    },
    projects: {
      kicker: '精选工作 / 03',
      heading: '在投论文、开源工具与机器人系统。',
      pagesHub: '项目主页',
      github: '@AlexDrives',
      caseNotes: '详情',
      items: [
        {
          slug: 'clean2clutter',
          title: 'From Clean Demos to Cluttered Scenes',
          role: 'CCC 2027 在投论文（匿名评审中）',
          date: '2026 / 12',
          tags: ['RoboTwin 2.0', 'LingBot-VLA 6B', '评测审计'],
          description:
            '8,000 条轨迹审计 6B 双臂 VLA 干净向杂乱迁移，分离 Stage-2 +7.21 pp 净提升并揭示 10 局短窗偏差。',
          metrics: ['82.2% C2C · 57.3% C2R', '8,000 轨迹', '+7.21 pp'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: '主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: 'PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
            { label: '代码', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
          ],
          featured: true,
        },
        {
          slug: 'lingbot',
          title: '蚂蚁灵波具身大模型挑战赛',
          role: 'Team fbfyfbf · 仿真初赛与 48h 真机决赛',
          date: '2026 / 09 — 2026 / 11',
          tags: ['松灵双臂真机', '200 Hz DAgger', '异步 RTC'],
          description:
            '初赛 50 任务第 6 / 1,855；48h 真机决赛主导采数（646 条）、异步 RTC 与 DeepSeek 子任务调度。',
          metrics: ['第 6 / 1,855', '646 条真机示范', '决赛优胜奖'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: '主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: '仓库', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
          ],
        },
        {
          slug: 'rna',
          title: 'RNA 三维结构离散表征与重建',
          role: '科研助理 · SE(3) 几何表征',
          date: '2025 / 10 — 2026 / 01',
          tags: ['GCP-VQVAE', 'AF2 IPA', 'RNA FAPE'],
          description:
            '将蛋白 GCP-VQVAE 迁移至 RNA 主链重建，构建 c80 同源划分、6 二面角刚体帧与 IPA 解码器。',
          metrics: ['1.08 Å MAE', '0.79 TM-score', 'c80 划分'],
          url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
          ],
        },
        {
          slug: 'dice',
          title: '机械臂自主骰子感知与堆叠',
          role: '交大专业课项目 · 满分 100（1 / 38）',
          date: '2026 / 03 — 2026 / 05',
          tags: ['OpenCV / OpenMV', '残差标定', '4-DOF 机械臂'],
          description:
            '去畸变、单帧 27 枚高密识别与 438 点对二次残差补偿，驱动四自由度吸盘臂高速堆叠。',
          metrics: ['0.740 mm 误差', '26 秒 / 6 枚', '第 1 / 38'],
          url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
          ],
        },
        {
          slug: 'kuhn',
          title: '不完全信息博弈：RL vs. CFR',
          role: '独立研究 · 序贯决策均衡',
          date: '2025 / 11 — 2025 / 12',
          tags: ['自博弈 RL', 'CFR / CFR+', 'OpenSpiel'],
          description:
            '在 Kuhn Poker 中诊断自博弈 REINFORCE 振荡，并以精确可剥削度对照 OpenSpiel CFR / CFR+。',
          metrics: ['精确 Exploitability', 'PyTorch vs OpenSpiel'],
          url: 'https://github.com/AlexDrives/kuhn_poker-exp',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
          ],
        },
        {
          ...scout,
          slug: 'scout',
          role: '免费 Agent 技能 · Agensi',
          date: '2026 / 12 — 至今',
          description:
            '用你自己的智能体核查全球黑客松截止日、学生资格与差旅机票报销细则。',
          example: '我在中国读大学，哪些 XR 黑客松报销机票？最晚哪天报名？',
          metrics: ['33+ 赛事', '带核查日期', '中英双语'],
          links: scoutLinks('Agensi', '硬件', '软件'),
        },
      ],
    },
    about: {
      kicker: '关于我 / 04',
      heading: '将显式三维结构与学习型机器人控制结合。',
      paragraphs: [
        '上海交通大学智能感知工程大四在读。研究轨迹覆盖 SE(3) RNA 结构建模、四足 ROS2 实机部署、ABB Robotics 的 Real2Sim 空间推理与 6B 双臂 VLA 系统评测。',
        '我最关注如何把物理假设写清楚、让失效原因可定位，并让仿真迭代真正服务于现实硬件。',
      ],
      education: '教育背景',
      school: '上海交通大学',
      major: '智能感知工程 · 工学学士在读',
      department: '自动化与感知学院 · 2027 届',
      expected: '大三专业核心 89.5 / 100 (3.81 / 4.3)',
      scores: 'GRE Q170 · TOEFL 107',
      beyondLabel: '代码之外',
      beyondText:
        '热爱 48 小时硬件黑客松、篮球（Cade Cunningham 球迷）、电吉他（SRV / Pink Floyd / King Crimson）、汽车（AlexDrives）、《银翼杀手》、魂系、《文明》和德州扑克。',
      easterEggLabel: '彩蛋主页 · literally-me',
      portraitAlt: '刘俊豪个人照片',
    },
    contact: {
      kicker: '技术栈 / 05',
      contact: '联系与交流',
      heading: '期待围绕具身智能研究合作与 2027 深造机会交流。',
      subcopy:
        '主要兴趣包括三维视觉、空间推理、Real2Sim 仿真智能体、世界模型与 Agentic Robotics。',
      github: 'github.com/AlexDrives',
      projectHub: 'alexdrives.github.io（项目主页汇总）',
      resume: '中文简历 (PDF)',
      easterEgg: '彩蛋主页 · literally-me',
      stack: {
        '具身智能与仿真': [
          'MuJoCo',
          'OmniGibson',
          'NVIDIA Isaac Sim / Lab',
          'ROS2',
          'LingBot-VLA',
          'RoboTwin',
        ],
        '视觉、学习与智能体': [
          'PyTorch',
          'OpenCV',
          'VGGT',
          'LangGraph',
          'Coding Agents',
          'OpenSpiel',
        ],
        '编程语言与数据': ['Python', 'C++', 'C', 'MATLAB / Simulink', 'USD / MJCF', 'HDF5'],
        '机器人平台与硬件': [
          'Unitree Go2',
          'AgileX Cobot Magic',
          'Franka Panda (Sim)',
          'Blender Python',
          'SolidWorks',
          'Docker',
        ],
      },
      flow: '测量 → 源码 → 孪生 → 审计 → 行动',
    },
    detail: {
      back: '返回主页总览',
      backHome: '返回首页',
      switchCase: '切换实习专题',
      visualsKicker: '仿真环境与端口几何 / 实景图例',
      modulesKicker: '核心工程模块 / 技术拆解',
      figureLabel: '图',
      boundariesKicker: '研究边界与后续科学问题',
      boundariesTitle: '从工程闭环延伸出的下一阶段研究问题。',
      return: '返回主页总览',
      viewOther: '下一篇专题：',
      notFound: '未找到对应经历页面。',
      abb: {
        eyebrow: '实习经历 / 01 · 进行中研究（2026.12 更新）',
        title: '环境推理研发实习生',
        organization: 'ABB Robotics',
        date: '2026 / 06 — 至今 · 上海',
        lead: '测量驱动的 Real-to-Code-to-Sim、并行扰动数字孪生与 Coding Agent 协同迭代。',
        summary:
          '从米制观测直接构造可编辑的程序化仿真世界，在隔离沙盒中做全过程闭环策略审计，并探索离线 Coding Agent 分别改进世界模型与控制策略。',
        tags: ['Real-to-Code-to-Sim', 'MuJoCo · OmniGibson', 'Port–Mate', '并行孪生'],
        confidentialityNotice: {
          kicker: '研发保密与未发表说明',
          badge: '持续研发 · 细节脱敏',
          body: '该项目处于持续研发与论文冲刺阶段。遵循保密规范，内部源码、截图视频与未公开指标不予披露，下方仅以平面图形展示高层概念与工程边界。',
        },
        facts: [
          ['项目状态', '持续研发 · 论文筹备中'],
          ['资产范式', '米制绑定 Blender Python'],
          ['验证体系', '隔离沙盒并行孪生盲测'],
          ['迭代方式', 'Coding Agent 双闭环演进'],
        ],
        studioKicker: '交互式平面图形模型',
        studioTitle: '四阶段研究闭环——点击切换查看对应几何建模。',
        studioStages: [
          {
            tab: '01 · 测量到源码',
            title: '测量驱动的程序化资产重建',
            points: [
              '标定 RGB-D 与点云直接绑定 Blender Python 参数尺寸，不靠主观猜测。',
              '建模与任务输入完全隔离，导出后由独立进程只读核验网格与碰撞包络。',
              '可执行源码与冻结测量记录共同构成不可变世界版本 W。',
            ],
          },
          {
            tab: '02 · 并行孪生',
            title: '多重物理与感知扰动孪生族',
            points: [
              '从基础场景派生并行 MuJoCo 孪生，系统变化尺度、质量、摩擦与碰撞近似。',
              '叠加相机配准残差、夹爪装配偏移与控制指令时延。',
              '组合同初态换目标、边界及极值压力题库。',
            ],
          },
          {
            tab: '03 · 沙盒审计',
            title: '逐毫秒接触与终态独立裁判',
            points: [
              '冻结单一观测条件化策略 P 在独立容器中运行，严禁读取仿真物体 ID。',
              '独立裁判 J 逐物理步审计穿透、非预期接触、单指载荷峰值与释放稳态。',
              '提前淘汰终点误差很小却存在猛烈中途撞击的危险解。',
            ],
          },
          {
            tab: '04 · 协同迭代',
            title: 'Coding Agent 分别改进世界与策略',
            points: [
              '离线 Coding Agent 阅读只读执行日志 E，定位最早可观测分歧。',
              '提出可证伪源码补丁，分别作用于孪生生成代码（ΔW）或策略代码（ΔP）。',
              '通过 (W₀, W₁) × (P₀, P₁) 交叉对照与盲测门控后方准予保留。',
            ],
          },
        ],
        specKicker: '核心隔离边界',
        specTitle: '四条让仿真结果可信的工程红线。',
        principles: [
          {
            title: '资产构建 vs. 任务执行',
            body: '禁止为配合单次任务事后改模；资产须通过独立只读验收后发布。',
          },
          {
            title: '实测证据 vs. 未知假设',
            body: '源码显式绑定实测尺寸，遮挡内腔与未标定动力学明确标为待证假设。',
          },
          {
            title: '过程安全 vs. 终态精度',
            body: '即使终点亚毫米对齐，只要过程出现冲击超限或非预期接触即拒收。',
          },
          {
            title: '改进世界 vs. 改进策略',
            body: '以 (W₀, W₁) × (P₀, P₁) 交叉矩阵验证，绝不混淆物理建模与控制收益。',
          },
        ],
        trajectoryNote: {
          kicker: '研究脉络衔接',
          body: '四足外场与双臂真机决赛让我看到纯反应式策略面对物理漂移有多脆弱——这直接驱动我在 ABB 聚焦可编辑数字孪生与严格闭环审计。',
        },
        boundaries: [
          {
            title: '传感边界与安全拒动',
            body: '刻画真实 RGB-D 深度缺失与漂移，并让策略在证据不足时可靠拒动。',
          },
          {
            title: '碰撞离散近似敏感性',
            body: '细微的碰撞体离散角度差异即可翻转接触载荷安全判定。',
          },
          {
            title: '真机迁移等预算验证',
            body: '严格检验修改孪生建模源码何时比单纯参数随机化带来更高真机增益。',
          },
        ],
        media: [],
        other: '协创数据（ShareTronic） · 四足 RL 与 Sim2Real',
        otherSlug: 'sharetronic',
      },
      sharetronic: {
        eyebrow: '实习经历 / 02 · 具身强化学习与 Sim2Real',
        title: '机器人算法实习生',
        organization: '协创数据（ShareTronic）',
        date: '2026 / 04 — 2026 / 06 · 上海',
        lead: '宇树 Go2 四足机器人 RL 视觉导航跨本体适配，与 ROS2 外场延迟排障。',
        summary:
          '负责 Isaac Lab 仿真训练到宇树 Go2 实机部署闭环，排查锁定动态障碍占据地图延迟根因，并预研 VGGT 第一视角导航数据。',
        tags: ['Isaac Sim / Lab', 'NavRL · PPO', 'Unitree Go2', 'ROS2 · Sim2Real'],
        facts: [
          ['硬件平台', '宇树 Go2 (12-DoF) · ROS2'],
          ['训练栈', 'Orbit → Isaac Lab (L40 并行)'],
          ['外场排障', '锁定动态占据栅格更新延迟'],
          ['数据预研', 'VGGT + DINO 第一视角轨迹'],
        ],
        studioKicker: '交互式平面图形模型',
        studioTitle: '从跨本体迁移到外场实机排障的四个阶段。',
        studioStages: [
          {
            tab: '01 · 跨本体迁移',
            title: '无人机 NavRL → 12 自由度四足',
            points: [
              '入职首月将训练栈由 Orbit 迁移至 NVIDIA Isaac Lab / Sim。',
              '重构四足观测坐标系、雷达视场与动态障碍物运动学。',
              '在 L40 服务器搭建并行策略训练与定量评测管线。',
            ],
          },
          {
            tab: '02 · 步态塑形',
            title: '消除侧身横走与航向抖动',
            points: [
              '纯目标到达奖励诱发侧身行走（Crab-Walk），冲击底层步态控制器。',
              '引入横向滑移、朝向对齐与平滑项惩罚。',
              '注入控制延迟、雷达噪声与随机外力推搡域随机化。',
            ],
          },
          {
            tab: '03 · ROS2 排障',
            title: '定位动态行人避让滞后根因',
            points: [
              '外场实测机器狗对走动行人反应迟缓，未盲目重训策略。',
              '逐层排查相机流、DDS 通信与建图节点时序。',
              '锁定局部占据栅格地图更新延迟，在不破坏策略权重下完成修复。',
            ],
          },
          {
            tab: '04 · 第一视角预研',
            title: '人类行走视频提取三维导航轨迹',
            points: [
              '面向团队人形导航拓展，搭建手持与第一视角视频批处理原型。',
              '结合 VGGT 三维几何恢复与 DINO 视觉特征。',
              '探索扩散式连续导航速度监督生成。',
            ],
          },
        ],
        specKicker: 'Sim2Real 失效拆解',
        specTitle: '从仿真到外场实机逐层隔离的四类问题。',
        principles: [
          {
            title: '跨本体运动学',
            body: '去掉无人机全向假设，重构前向对齐步态与安全速度包络。',
          },
          {
            title: 'ROS2 建图延迟',
            body: '将移动目标局部占据栅格延迟与策略推理彻底解耦。',
          },
          {
            title: '传感与执行鸿沟',
            body: '通过 Isaac Lab 注入真实时延、测距噪声与外力扰动。',
          },
          {
            title: '陌生障碍泛化边界',
            body: '归档无记忆反应式策略失效规律，直接启发后续三维场景表征。',
          },
        ],
        trajectoryNote: {
          kicker: '核心收获',
          body: '仿真表现优秀的导航策略在陌生密集障碍下迅速失效，让我确信光调奖励不够——这也成为后来去 ABB 做显式三维世界表征的起点。',
        },
        boundaries: [
          {
            title: '反应式 vs. 空间记忆',
            body: '局部测距策略擅长走廊避障，但在遮挡死胡同中需要短期三维记忆。',
          },
          {
            title: '感知建图与控制耦合',
            body: '动态环境下地图更新语义与时间戳往往比网络结构更早成为瓶颈。',
          },
          {
            title: '第一视角几何迁移',
            body: '消除人类头部晃动与视场差异映射到机器人速度空间仍是开放难题。',
          },
        ],
        media: [],
        other: 'ABB Robotics · Real-to-Code-to-Sim 与并行孪生',
        otherSlug: 'abb',
      },
    },
  },
}

// Keep backward-compatible alias so old #experience/cocreate links still resolve cleanly
content.en.detail.cocreate = content.en.detail.sharetronic
content.zh.detail.cocreate = content.zh.detail.sharetronic

export const localized = (language) => content[language] || content.en
