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
    cvUrl: '/Junhao_Liu_CV.pdf',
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
      eyebrow: 'Embodied AI & Robotics · SJTU ’27 · ABB Robotics',
      name: 'Junhao Liu',
      alias: 'Alex',
      headline: 'Turning 3D perception into verifiable robotic action.',
      focus:
        'Senior undergraduate in Intelligent Perception Engineering at Shanghai Jiao Tong University and Environment Reasoning R&D Intern at ABB Robotics. I build measurement-grounded Real2Sim twins, structured spatial representations, and rigorously audited robot policies.',
      work: 'Selected work',
      experienceCta: 'Internship case notes',
      email: 'Email',
      cv: 'CV',
      easterEgg: 'literally-me',
      stageCaption: 'SE(3) PROCEDURAL MANIFOLD · INTERACTIVE POINT FIELD',
      telemetry: [
        ['Affiliation', 'SJTU ’27 · ABB Robotics R&D'],
        ['Research', 'Real2Code2Sim · Spatial Reasoning · VLA'],
        ['Seeking', '2027 Fall PhD / Research Roles'],
      ],
      paperLabel: 'CCC 2027 · Under review',
      paperTitle: 'From Clean Demos to Cluttered Scenes',
      paperText: 'Evaluating a 6B bimanual VLA across 8,000 simulated trials.',
      paperMeta: '82.22% C2C · 57.26% C2R · +7.21 pp Stage-2',
      scout,
      scoutLabel: 'Free agent skill · Agensi',
      scoutText: 'Check global hackathon deadlines, eligibility & travel grants.',
      scoutMeta: 'Dated sources · Offline catalogs · EN / 中文',
    },
    research: {
      kicker: 'Research Focus / 01',
      heading: 'Connecting 3D structure, verifiable simulation, and embodied action.',
      items: [
        {
          number: '01',
          title: '3D Vision & Affordance Grounding',
          description:
            'Studying how metric observations, geometric structure, and part-level affordances turn raw perception into explicit spatial and functional constraints for manipulation.',
          flow: 'Metric Observation → Functional Parts → Affordances → Constraints',
        },
        {
          number: '02',
          title: 'Real-to-Code-to-Sim & Digital Twins',
          description:
            'Building editable programmatic Real2Sim pipelines, CAD-inspired scene interfaces, and parallel perturbed digital twins with independent verification for physics-grounded reasoning.',
          flow: 'RGB-D / Point Cloud → Procedural Code → Parallel Twins → Verification',
        },
        {
          number: '03',
          title: 'Embodied VLA & Audited Closed-Loop Control',
          description:
            'Post-training vision-language-action models and pairing closed-loop policies with System-2 harnesses, sandboxed process auditing, and coding-agent failure diagnosis.',
          flow: 'Demonstration → Policy / Harness → Sandboxed Audit → Physical Robot',
        },
      ],
    },
    experience: {
      kicker: 'Experience / 02',
      heading: 'Research and engineering across simulation and physical robots.',
      read: 'Open case study',
      items: [
        {
          title: 'Environment Reasoning R&D Intern',
          organization: 'ABB Robotics',
          location: 'Shanghai',
          date: 'Jun 2026 — Present',
          statusBadge: 'Active R&D · Dec 2026 Updated',
          tags: ['Real2Code2Sim', 'MuJoCo · OmniGibson', 'Port–Mate', 'Parallel Digital Twins', 'Coding Agents'],
          description:
            'Evolving from CAD-inspired Port–Mate scene reasoning into measurement-driven programmatic Real2Sim reconstruction, independent geometry verification, parallel perturbed digital-twin stress testing, and coding-agent twin/policy co-iteration (active R&D; paper in preparation).',
          highlights: ['Measurement-bound procedural assets', 'Sandboxed closed-loop auditing', 'Twin & policy co-iteration'],
          slug: 'abb',
        },
        {
          title: 'Robotics Algorithm Intern',
          organization: 'ShareTronic',
          location: 'Shanghai',
          date: 'Apr 2026 — Jun 2026',
          statusBadge: 'Sim2Real · Hardware Deployed',
          tags: ['NVIDIA Isaac Sim / Lab', 'Reinforcement Learning', 'Unitree Go2', 'ROS2 · Sim2Real', 'VGGT'],
          description:
            'Migrated and adapted NavRL visual navigation policies for a 12-DoF Unitree Go2 quadruped in Isaac Sim / Isaac Lab, isolated real-robot dynamic-obstacle lag to ROS2 occupancy-map updates, and prototyped VGGT egocentric video pipelines for humanoid navigation.',
          highlights: ['Orbit → Isaac Lab migration', 'ROS2 dynamic-obstacle root cause', 'VGGT + DINO egocentric data'],
          slug: 'sharetronic',
        },
      ],
    },
    projects: {
      kicker: 'Selected Work / 03',
      heading: 'Manuscripts, open-source tools, and systems across VLA, 3D vision, and robotics.',
      pagesHub: 'Project Pages Hub',
      github: '@AlexDrives on GitHub',
      caseNotes: 'Dossier',
      items: [
        {
          slug: 'clean2clutter',
          title: 'From Clean Demos to Cluttered Scenes: Bimanual VLA Audit',
          role: 'Team fbfyfbf · Manuscript Under Review (CCC 2027)',
          date: 'Dec 2026',
          tags: ['RoboTwin 2.0', 'LingBot-VLA 2.0 (6B)', 'Flow Matching', 'Eval Auditing'],
          description:
            'Formalized the 6B LingBot-VLA 2.0 closed-loop bimanual controller and benchmarked clean-only transfer across 8,000 RoboTwin 2.0 rollouts. Scene-locked pairing isolates a +7.21 pp Stage-2 C2R gain while exposing +6.73 pp 10-episode selection bias and 47.2% seed mismatch.',
          metrics: ['82.22% C2C / 57.26% C2R retest', '8,000 local rollouts', '+7.21 pp Stage-2 C2R'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: 'Project Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: 'Paper PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
            { label: 'Code & Audits', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
          ],
          featured: true,
        },
        {
          slug: 'lingbot',
          title: 'Ant LingBot Embodied AI Challenge',
          role: 'Team fbfyfbf · VLA Training, Data & Real-Robot Finals',
          date: 'Sep — Nov 2026',
          tags: ['LingBot-VLA 2.0 (6B)', 'Dual-Arm Manipulation', 'Real-Time Chunking', 'System-2 Harness'],
          description:
            'Post-trained a 6B VLA across 50 bimanual tasks on RoboTwin 2.0 (AMD ROCm & Slurm), then competed in the 48-hour AgileX Cobot Magic real-robot finals—leading teleoperation and DAgger data pipelines, integrating async RTC inference, and co-developing a DeepSeek subtask harness.',
          metrics: ['6th / 1,855 prelim', '646 real-robot demos in 48h', 'Finals Excellence Award'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: 'Project Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: 'Team Repo (Fork)', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
          ],
        },
        {
          slug: 'rna',
          title: 'RNA 3D Structure Tokenization & Reconstruction',
          role: 'Research Assistant · Structural Representation Learning',
          date: 'Oct 2025 — Jan 2026',
          tags: ['GCP-VQVAE', 'AlphaFold2 IPA', 'RNA FAPE', 'PyTorch Geometric'],
          description:
            'Extended protein-oriented GCP-VQVAE to RNA 3D backbone tokenization and reconstruction—building a homology-aware RNAsolo / cd-hit-est to HDF5 pipeline, 6-angle RNA dihedral features, and an AlphaFold2-style IPA decoder trained with trajectory-level FAPE supervision.',
          metrics: ['1.08 Å coord MAE', '0.79 TM-score', 'c80 homology split'],
          url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
          ],
        },
        {
          slug: 'dice',
          title: 'Autonomous Robotic Dice Stacking',
          role: 'Independent Project · SJTU Intelligent Perception Systems',
          date: 'Mar — May 2026',
          tags: ['Camera Calibration', 'OpenCV / OpenMV', '4-DOF Arm', 'Error Compensation'],
          description:
            'Engineered an end-to-end camera-to-suction-arm manipulation pipeline combining lens undistortion, dense multi-dice segmentation, and homography + quadratic-residual calibration across 450+ pixel-to-world coordinate pairs.',
          metrics: ['27 dice / single view', '0.740 mm mean error', '6 dice in 26s (#1 / 38)'],
          url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
          ],
        },
        {
          slug: 'kuhn',
          title: 'Imperfect-Information Game Solving: RL vs. CFR',
          role: 'Independent Study · Sequential Decision-Making',
          date: 'Nov — Dec 2025',
          tags: ['Self-Play RL', 'CFR / CFR+', 'OpenSpiel', 'Game Theory'],
          description:
            'Implemented a Kuhn Poker testbed in PyTorch to diagnose policy oscillation and exploitability collapse in naive self-play REINFORCE, benchmarking Nash convergence against Counterfactual Regret Minimization (CFR / CFR+) in OpenSpiel.',
          metrics: ['PyTorch REINFORCE', 'OpenSpiel CFR / CFR+', 'Exploitability analysis'],
          url: 'https://github.com/AlexDrives/kuhn_poker-exp',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
          ],
        },
        {
          ...scout,
          slug: 'scout',
          role: 'Creator · Free agent skill',
          date: 'Dec 2026 — Present',
          description:
            'I built Scout after chasing application deadlines across event pages and travel FAQs. It uses your agent’s own search to check eligibility and flag details that matter, like a flight grant that only covers finalists.',
          example: 'Find XR hackathons open to students in China. Which ones cover flights, and when do I need to apply?',
          metrics: ['Dated sources', 'Offline catalogs', 'English / 中文'],
          links: scoutLinks('Try free on Agensi', 'Hardware & XR', 'Software & AI'),
        },
      ],
    },
    about: {
      kicker: 'About / 04',
      heading: 'Studying how intelligent agents build structured models of the physical world.',
      paragraphs: [
        'I am a senior undergraduate in Intelligent Perception Engineering at Shanghai Jiao Tong University (School of Automation and Intelligent Sensing). My work has moved from SE(3) biomolecular representation learning and game-theoretic RL into quadruped sim-to-real navigation, Real2Sim spatial reasoning at ABB Robotics, and 6B bimanual VLA training, real-robot deployment, and empirical evaluation (CCC 2027 submission).',
        'Across simulation and real hardware, I am most interested in how explicit geometric and physical structure works alongside learned policies—making assumptions clear, failure modes diagnosable, and robot execution reliable.',
      ],
      education: 'Education',
      school: 'Shanghai Jiao Tong University',
      major: 'B.E. in Intelligent Perception Engineering',
      department: 'School of Automation & Intelligent Sensing',
      expected: 'Class of 2027 · Junior Major GPA 3.81 / 4.3',
      scores: 'GRE Q170 · TOEFL 107',
      beyondLabel: 'Off the Clock',
      beyondText:
        'My favorite part of a 48-hour hardware hackathon is watching a prototype move for the first time. Outside the lab: basketball (huge Cade Cunningham fan), playing guitar (Stevie Ray Vaughan, Pink Floyd, King Crimson), cars (hence AlexDrives), sci-fi films like Blade Runner and 2001: A Space Odyssey, Dark Souls, Civilization, and Texas Hold’em.',
      easterEggLabel: 'Easter Egg · literally-me (ASCII & 3D)',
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
        eyebrow: 'Experience / 01 · Ongoing Research Overview (Updated Dec 2026)',
        title: 'Environment Reasoning R&D Intern',
        organization: 'ABB Robotics',
        date: 'Jun 2026 — Present · Shanghai',
        lead: 'From measurement-driven programmatic Real2Sim to parallel perturbed digital twins and coding-agent co-iteration for closed-loop robotic manipulation.',
        summary:
          'At ABB Robotics, my work has evolved from structured Port–Mate scene reasoning toward a broader closed-loop Real-to-Code-to-Sim paradigm: grounding editable parametric simulation assets directly in metric RGB-D / point-cloud measurements, auditing geometry independently before downstream use, qualifying observation-conditioned manipulation policies across families of perturbed physical twins in isolated sandboxes, and studying how offline coding agents can diagnose discrepancies to refine either the digital twin or the control policy.',
        tags: ['Real-to-Code-to-Sim', 'MuJoCo · OmniGibson', 'Port–Mate', 'Parallel Digital Twins', 'Paper in Preparation'],
        confidentialityNotice: {
          kicker: 'Confidentiality & Pre-Publication Notice',
          badge: 'Ongoing R&D · Manuscript in Preparation',
          body: 'This research is under active development and subject to strict corporate confidentiality and pre-publication protection. Internal codebases, benchmark names, visual captures, simulation videos, and unpublished quantitative metrics are intentionally omitted. Only the high-level conceptual architecture, engineering principles, and open scientific questions are presented below.',
        },
        facts: [
          ['Research Status', 'Active R&D · Updated Dec 2026 · Pre-Publication'],
          ['Asset Paradigm', 'Measurement-Driven Real-to-Code-to-Sim (Blender Python)'],
          ['Verification Stack', 'Independent Geometry Audit + Sandboxed Twin Qualification'],
          ['Co-Iteration Loop', 'Offline Coding Agents Refining World Models & Policies'],
        ],
        specKicker: 'Conceptual Methodology & Separation of Concerns',
        specTitle: 'Keeping measured physical facts, editable simulation code, and closed-loop policy evaluation cleanly isolated.',
        formulaBlock: {
          label: 'Dual-Loop Real-to-Code-to-Sim & Co-Iteration Paradigm',
          equation: 'O_metric ─▶ W(θ_measured) ─▶ {T_k} ──[Frozen Policy P in Sandbox]──▶ E_readonly ─▶ ΔW ∥ ΔP',
          subEquation: 'Editable procedural worlds W and frozen observation-conditioned policies P are evaluated under an independent judge J across perturbed twins {T_k} without leaking simulator ground truth.',
          explanation:
            'Rather than tuning brittle visual meshes or evaluating policies solely on terminal pose accuracy in a single nominal simulator, our recent work separates asset fidelity from task execution—and evaluates candidate updates across both world versions and policy versions under strict blind-test and replay discipline.',
        },
        specTable: {
          headers: ['Design Boundary', 'Failure Mode Addressed', 'Conceptual Engineering Discipline', 'Downstream Benefit'],
          rows: [
            ['Asset Build vs. Task Use', 'Task-specific ad-hoc mesh tweaks hiding true geometry errors', 'Input isolation during procedural reconstruction + read-only evaluation of exported geometry & collision envelopes before release', 'Immutable, reusable simulation assets shared across manipulation tasks'],
            ['Measured vs. Unobserved', 'Silently fabricating occluded depth, friction, or joint limits', 'Bind directly measured metric parameters explicitly in code while tagging occluded geometry and dynamics as unverified priors', 'Prevents overconfident calibration and makes assumptions auditable'],
            ['Process vs. Terminal Judge', 'High terminal accuracy masking dangerous mid-trajectory impacts', 'Audit every physics step for unexpected contacts, penetration, peak finger/contact loads, and post-release stability', 'Filters unsafe simulation solutions before any hardware transfer'],
            ['World vs. Policy Updates', 'Conflating simulator mismatch with control-policy deficiency', 'Cross-evaluate (W₀, W₁) × (P₀, P₁) on held-out observations and unseen twin layouts before accepting any agent-proposed patch', 'Verifies whether gains come from better physics or better control'],
          ],
        },
        modulesTitle: 'Four interconnected pillars spanning Jun — Dec 2026 (proprietary implementation details withheld).',
        sections: [
          {
            label: '01 / Measurement-Driven Real-to-Code-to-Sim',
            title: 'Supervising editable programmatic assets directly from metric observations.',
            body: 'Shifted from visual-only 3D reconstruction toward measurement-grounded Blender Python construction where calibrated RGB-D and point-cloud evidence directly constrains parametric dimensions and sub-part frames. Exported meshes and collision proxies pass through an independent read-only verification process before entering any downstream task.',
            takeaway: 'Treats source code plus frozen metric records—not opaque static meshes—as the editable ground state of a digital twin.',
          },
          {
            label: '02 / Port–Mate Functional Scene Interfaces',
            title: 'Decoupling semantic task intent from deterministic geometric solving.',
            body: 'Designed CAD-inspired functional scene interfaces (supporting surfaces, seating, insertion, containment, and articulated joints) so LLM/VLM planners reason over explicit part relations while deterministic geometric solvers and physics engines (OmniGibson / MuJoCo) validate feasibility.',
            takeaway: 'Provides an explicit, composable interface layer on top of read-only geometric assets.',
          },
          {
            label: '03 / Parallel Perturbed Twins & Sandboxed Auditing',
            title: 'Stress-testing frozen observation-conditioned policies across physical & sensing shifts.',
            body: 'Built parallel digital-twin evaluation harnesses that systematically perturb object scale, mass, friction, collision approximations, camera registration residuals, tool offsets, and control latency. Candidate policies execute inside isolated containers receiving only deployable observations—never simulator object IDs or hidden ground truth—and are graded across full-trajectory contact, load, and stability criteria.',
            takeaway: 'Exposes brittle open-loop heuristics and hidden impact spikes that nominal terminal-error benchmarks routinely miss.',
          },
          {
            label: '04 / Coding-Agent Co-Iteration of Twins & Policies',
            title: 'Using read-only execution logs to refine both simulation worlds and control code.',
            body: 'Investigating offline heuristic-learning loops in which a coding agent inspects aligned observation-command-feedback traces, isolates the earliest observable discrepancy, proposes falsifiable code patches to either the twin generator or the perception-and-control policy, and gates adoption through deterministic replay, regression suites, and blind evaluation.',
            takeaway: 'Explores how minimal real-world evidence can systematically eliminate wrong physical assumptions and harden policies across unseen layouts.',
          },
        ],
        trajectoryNote: {
          kicker: 'Connection to Research Trajectory',
          body: 'My ShareTronic quadruped deployment and Ant LingBot real-robot VLA finals showed how quickly reactive policies fail under unmodeled physical and perceptual drift. This ongoing ABB work tackles the dual side of the problem: building editable, measurement-grounded digital twins and rigorous closed-loop qualification harnesses so simulation iteration genuinely reduces real-world trial and error.',
        },
        boundaries: [
          {
            title: 'Sensor-Boundary Realism',
            body: 'Closing the remaining gap between idealized simulation rendering and real RGB-D depth dropouts, calibration drift, and partial occlusion—including teaching policies when to reliably abstain.',
          },
          {
            title: 'Collision Approximation Sensitivity',
            body: 'Diagnostic replay shows that subtle changes in collision-hull discretization can flip contact-load safety verdicts even when terminal placement error stays sub-millimeter.',
          },
          {
            title: 'Proving Sim-to-Real Transfer Efficiency',
            body: 'Establishing controlled, equal-budget protocols to test when updating twin geometry code yields genuine real-robot generalization gains beyond parameter randomization alone.',
          },
        ],
        media: [],
        other: 'ShareTronic · Quadruped RL & Sim2Real',
        otherSlug: 'sharetronic',
      },
      sharetronic: {
        eyebrow: 'Experience / 02 · Embodied RL & Sim2Real Case Study',
        title: 'Robotics Algorithm Intern',
        organization: 'ShareTronic',
        date: 'Apr 2026 — Jun 2026 · Shanghai',
        lead: 'Adapting reinforcement-learning visual navigation to a Unitree Go2 quadruped and isolating real-world ROS2 sim-to-real bottlenecks.',
        summary:
          'In a six-person physical-AI R&D team building autonomous patrol and navigation for a 12-DoF Unitree Go2 quadruped, I owned the simulation-to-deployment loop—migrating training from Orbit to NVIDIA Isaac Lab / Isaac Sim, adapting an aerial NavRL baseline to legged dynamics, debugging on-robot ROS2 dynamic-obstacle failures, and prototyping egocentric video pipelines for humanoid navigation.',
        tags: ['NVIDIA Isaac Sim / Lab', 'NavRL · PPO', 'Unitree Go2 (12-DoF)', 'ROS2 · Sim2Real'],
        facts: [
          ['Robot Platform', 'Unitree Go2 Quadruped · On-Board ROS2 Stack'],
          ['Training Infra', 'Orbit → NVIDIA Isaac Lab / Sim on Parallel L40s'],
          ['Key Debugging Win', 'Isolated Moving-Obstacle Occupancy-Map Lag'],
          ['Data Extension', 'VGGT + DINO Egocentric Video Trajectory Probe'],
        ],
        specKicker: 'Sim-to-Real Diagnostic Matrix',
        specTitle: 'Treating every simulation-to-hardware failure mode as an isolatable systems hypothesis.',
        formulaBlock: {
          label: 'From Policy Optimization to Systems & Representation Diagnosis',
          equation: 'π_sim(o_t)  ──(Embodiment · Latency · ROS2 Mapping · OOD Clutter)──▶  u_real(t)',
          subEquation: 'Policy performance on hardware is bounded by the weakest link across gait dynamics, perception-map latency, and spatial representation.',
          explanation:
            'Rather than treating sim-to-real degradation as a black-box hyperparameter problem, we decomposed field failures on the physical Unitree Go2 across four distinct layers: cross-embodiment kinematics, sensor-to-map pipeline latency, actuation uncertainty, and memoryless OOD generalization.',
        },
        specTable: {
          headers: ['Failure Layer', 'Observed Symptom on Sim / Go2', 'Root-Cause Diagnosis & Engineering Fix', 'System Outcome / Insight'],
          rows: [
            ['Embodiment Kinematics', 'Lateral crab-walking & yaw misalignment toward waypoints', 'UAV NavRL assumed near-holonomic velocity tracking; reworked body-heading alignment, action bounds & lateral-slip reward penalties', 'Stable forward-aligned quadruped locomotion trajectories'],
            ['ROS2 Dynamic Obstacles', 'Delayed reaction to walking pedestrians during field tests', 'Profiled camera stream, DDS transport & mapping nodes; traced bottleneck to local occupancy-map update lag on moving objects', 'Resolved perception-side lag without destabilizing policy weights'],
            ['Sensing & Actuation Gap', 'Oscillation under real-robot control delay & radar noise', 'Configured radar/range parameters and injected latency, observation noise & external pushes via Isaac Lab domain randomization', 'Improved controller tolerance on uneven indoor/outdoor surfaces'],
            ['Unseen Dense Clutter', 'Collisions or freezing in out-of-distribution obstacle layouts', 'Memoryless reactive RL policies lacked persistent 3D spatial structure beyond immediate local range observations', 'Directly motivated pivot to structured 3D world representations'],
          ],
        },
        modulesTitle: 'End-to-end execution across Isaac Lab policy training, ROS2 field debugging, and egocentric data.',
        sections: [
          {
            label: '01 / Orbit-to-Isaac Lab Stack Migration',
            title: 'Rebuilding aerial RL navigation around legged robot constraints.',
            body: 'Migrated the navigation training workflow from Orbit to NVIDIA Isaac Lab / Isaac Sim and built parallelized evaluation scenes for the Unitree Go2 USD. Adapted NavRL from UAV flight to quadruped locomotion by redesigning observation frames, heading alignment, radar sensor frustums, and dynamic-obstacle kinematics.',
            takeaway: 'Progressed from self-studying Isaac Sim prior to onboarding to running parallel L40 training sweeps within month one.',
          },
          {
            label: '02 / Gait-Aware Reward & Randomization',
            title: 'Shaping policies that respect the physical quadruped controller.',
            body: 'Pure goal-reaching rewards encouraged sideways crab-walking and abrupt yaw swings that degraded physical stability. Reshaped velocity, heading, and smoothness penalties alongside domain randomization over control delay, sensor noise, and external disturbances.',
            takeaway: 'Aligned high-level navigation velocity commands with safe operational envelopes of the low-level locomotion controller.',
          },
          {
            label: '03 / On-Robot ROS2 Integration & Field Triage',
            title: 'Isolating perception-pipeline latency from policy failures.',
            body: 'Collaborated closely on ROS2 deployment and repeated afternoon field tests. When Go2 failed to yield to moving obstacles, systematically audited camera outputs, network transport, and mapping nodes—pinpointing latency in the occupancy-map update cycle for dynamic objects.',
            takeaway: 'Turned an ambiguous sim-to-real failure into a reproducible systems fix.',
          },
          {
            label: '04 / Egocentric Video Dataset Exploration',
            title: 'Mining 3D spatial trajectories from human walking footage.',
            body: 'As team priorities expanded toward humanoid navigation, researched egocentric video processing pipelines combining handheld/online walking footage with 3D geometric foundation models (VGGT) and DINO features, prototyping diffusion-based velocity generation from visual observations.',
            takeaway: 'Connected scalable passive human video data with embodied spatial perception.',
          },
        ],
        trajectoryNote: {
          kicker: 'Research Takeaway',
          body: 'Seeing a navigation policy perform well in simulation yet stall in unfamiliar physical clutter made it clear that reward tuning alone does not solve generalization—motivating my subsequent shift toward explicit 3D scene representations (Real2Sim / Port–Mate) at ABB Robotics.',
        },
        boundaries: [
          {
            title: 'Reactive Policies vs. Spatial Memory',
            body: 'Local range-and-goal reactive policies handle corridor obstacle avoidance well but struggle under occlusion and trap geometries without structured short-term 3D scene memory.',
          },
          {
            title: 'Coupled Perception-Control Latency',
            body: 'Hardware deployment showed that map-update semantics and timestamp synchronization often dominate policy architecture choices in dynamic environments.',
          },
          {
            title: 'Cross-Embodiment Egocentric Transfer',
            body: 'Bridging human camera height, gait oscillation, and field-of-view differences to quadruped or humanoid velocity commands remains an open geometric problem.',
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
    cvUrl: '/Junhao_Liu_CV_ZH.pdf',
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
      eyebrow: '具身智能与机器人 · 上海交通大学 2027 届 · ABB Robotics',
      name: '刘俊豪',
      alias: 'Alex',
      headline: '让三维空间理解，\n走向可验证的物理行动。',
      focus:
        '上海交通大学自动化与感知学院智能感知工程专业本科在读，现于 ABB Robotics 担任环境推理研发实习生。研究聚焦于测量驱动的 Real2Sim 数字孪生、结构化空间表征与严格评测的闭环机器人策略。',
      work: '精选工作',
      experienceCta: '实习专题笔记',
      email: '邮件联系',
      cv: '简历',
      easterEgg: '彩蛋主页',
      stageCaption: 'SE(3) 参数化点云流形 · 交互式三维场',
      telemetry: [
        ['当前身份', '上海交大 2027 届 · ABB Robotics 研发实习'],
        ['核心关注', 'Real2Code2Sim · 空间推理 · 具身 VLA'],
        ['深造意向', '2027 Fall PhD / 具身智能研究岗位'],
      ],
      paperLabel: 'CCC 2027 · 审稿中',
      paperTitle: '从干净示范到杂乱场景',
      paperText: '在 8,000 次仿真评测中系统检验 6B 双臂 VLA 泛化能力。',
      paperMeta: '82.22% C2C · 57.26% C2R · Stage-2 +7.21 pp',
      scout,
      scoutLabel: '免费 Agent 技能 · Agensi',
      scoutText: '检索全球黑客松截止日期、报名资格与差旅补助条款。',
      scoutMeta: '带核查日期来源 · 离线赛事库 · EN / 中文',
    },
    research: {
      kicker: '研究关注 / 01',
      heading: '把三维几何结构、可验证物理仿真与具身行动连接起来。',
      items: [
        {
          number: '01',
          title: '三维视觉与可供性理解',
          description:
            '关注如何从带物理单位的几何观测与部件级可供性（Affordance）出发，将视觉信息转化为明确的空间关系与操作约束，而非依赖脆性的无约束坐标猜测。',
          flow: '米制观测 → 功能部件 → 可供性 → 物理约束',
        },
        {
          number: '02',
          title: 'Real-to-Code-to-Sim 与数字孪生',
          description:
            '构建测量约束的可编辑程序化仿真重建流程、受 CAD 启发的场景接口以及并行扰动数字孪生体系，并通过独立只读验收保障物理一致性。',
          flow: 'RGB-D / 点云 → 可编辑源码 → 并行孪生 → 独立验收',
        },
        {
          number: '03',
          title: '具身 VLA 与可审计闭环控制',
          description:
            '围绕视觉-语言-动作大模型后训练、System 2 子任务调度 Harness、容器沙盒全过程审计，以及 Coding Agent 驱动的失效定位与迭代展开实践。',
          flow: '演示与接管 → 策略 / 调度 → 沙盒审计 → 真机闭环',
        },
      ],
    },
    experience: {
      kicker: '实习经历 / 02',
      heading: '在物理仿真与真实机器人系统之间往返验证。',
      read: '进入实习专题',
      items: [
        {
          title: '环境推理研发实习生',
          organization: 'ABB Robotics',
          location: '上海',
          date: '2026 / 06 — 至今',
          statusBadge: '持续研发 · 2026.12 最新进展',
          tags: ['Real2Code2Sim', 'MuJoCo · OmniGibson', 'Port–Mate', '并行数字孪生', 'Coding Agent'],
          description:
            '从受 CAD 启发的 Port–Mate 场景推理进一步演进至测量驱动的程序化 Real2Sim 重建、独立几何与碰撞验收、并行扰动数字孪生压力测试，以及 Coding Agent 协同迭代孪生与闭环策略（持续研发与论文冲刺中）。',
          highlights: ['米制测量约束源码建模', '沙盒闭环过程与终态审计', '孪生与策略双闭环协同'],
          slug: 'abb',
        },
        {
          title: '机器人算法实习生',
          organization: '协创数据技术（ShareTronic）',
          location: '上海',
          date: '2026 / 04 — 2026 / 06',
          statusBadge: 'Sim2Real · 实机部署验证',
          tags: ['NVIDIA Isaac Sim / Lab', '强化学习', 'Unitree Go2', 'ROS2 · Sim2Real', 'VGGT'],
          description:
            '在 Isaac Sim / Isaac Lab 中完成 12 自由度宇树 Go2 四足强化学习视觉导航策略（NavRL）的跨本体迁移与步态塑形，外场排查锁定 ROS2 动态障碍占据地图更新延迟根因，并调研 VGGT 第一视角人形导航数据管线。',
          highlights: ['Orbit → Isaac Lab 跨本体迁移', 'ROS2 动态障碍延迟根因定位', 'VGGT + DINO 第一视角预研'],
          slug: 'sharetronic',
        },
      ],
    },
    projects: {
      kicker: '精选工作 / 03',
      heading: '涵盖在投论文、具身 VLA、三维结构表征与开源社区工具的代表性工作。',
      pagesHub: '项目主页汇总',
      github: '@AlexDrives GitHub 主页',
      caseNotes: '项目详情',
      items: [
        {
          slug: 'clean2clutter',
          title: 'From Clean Demos to Cluttered Scenes: 双臂 VLA 泛化评测',
          role: 'Team fbfyfbf · CCC 2027 在投论文（匿名评审中）',
          date: '2026 / 12',
          tags: ['RoboTwin 2.0', 'LingBot-VLA 2.0 (6B)', 'Flow Matching', '评测偏差审计'],
          description:
            '形式化 6B LingBot-VLA 2.0 闭环双臂控制器，并在 8,000 条 RoboTwin 2.0 轨迹上系统评测纯干净演示向杂乱场景迁移。通过同场景配对隔离 Stage-2 带来 +7.21 pp C2R 净提升，同时揭示 10-episode 短窗口偏高 +6.73 pp 与 47.2% 种子错配偏差。',
          metrics: ['官方复测 82.22% C2C / 57.26% C2R', '8,000 条本地校准轨迹', 'Stage-2 +7.21 pp C2R'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: '论文主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: '论文 PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
            { label: '开源代码', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
          ],
          featured: true,
        },
        {
          slug: 'lingbot',
          title: '蚂蚁灵波具身大模型挑战赛（LingBot VLA Challenge）',
          role: 'fbfyfbf 队核心成员 · 模型训练、真机数采与推理调度',
          date: '2026 / 09 — 2026 / 11',
          tags: ['LingBot-VLA 2.0 (6B)', '双臂真机操作', '异步 RTC 推理', 'System 2 Harness'],
          description:
            '初赛在 AMD ROCm 与抢占式集群上微调 6B VLA 完成 RoboTwin 2.0 五十项双臂任务；48 小时松灵双臂真机决赛中主导遥操与 DAgger 接管数采管线，参与训练 Infra、Training-time / 异步 RTC 调优，以及基于 DeepSeek 的长程桌面清扫子任务调度 Harness。',
          metrics: ['初赛第 6 / 1,855 队', '48h 采集 646 条真机高质量示范', '真机决赛优胜奖'],
          url: 'https://alexdrives.github.io/robotwin-clean2clutter/',
          links: [
            { label: '论文与项目主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
            { label: '团队仓库 (Fork)', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
          ],
        },
        {
          slug: 'rna',
          title: 'RNA 三维结构离散表征与重建',
          role: '科研助理 · 三维生物大分子表征学习',
          date: '2025 / 10 — 2026 / 01',
          tags: ['GCP-VQVAE', 'AlphaFold2 IPA', 'RNA FAPE', 'PyTorch Geometric'],
          description:
            '将面向蛋白质的几何向量量化自编码器（GCP-VQVAE）扩展至 RNA 三维主链离散化与重建：搭建 RNAsolo / cd-hit-est 同源划分至 HDF5 管线，设计 6 二面角与局部刚体表征，并引入 AlphaFold2 风格 IPA 解码器与轨迹级 FAPE 监督。',
          metrics: ['坐标 MAE 1.08 Å', 'TM-score 0.79', 'cd-hit 0.80 同源划分'],
          url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
          ],
        },
        {
          slug: 'dice',
          title: '机械臂自主骰子感知与高速堆叠系统',
          role: '独立项目 · 交大《智能感知系统设计与实践》满分 / 第一名',
          date: '2026 / 03 — 2026 / 05',
          tags: ['相机标定与畸变校正', 'OpenCV / OpenMV', '4-DOF 机械臂', '残差误差补偿'],
          description:
            '独立打通镜头畸变校正、单帧高密度骰子分割与点数识别、半自动采集 450+ 像素-世界坐标点对的同源单应性+二次残差补偿，以及四自由度吸盘机械臂连续堆叠控制闭环。',
          metrics: ['单帧识别 27 枚骰子', '平均定位误差 0.740 mm', '26 秒连叠 6 枚（全班 1 / 38）'],
          url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
          ],
        },
        {
          slug: 'kuhn',
          title: '不完全信息博弈求解：自博弈 RL vs. CFR',
          role: '独立研究 · 序贯决策与博弈均衡分析',
          date: '2025 / 11 — 2025 / 12',
          tags: ['自博弈强化学习', 'CFR / CFR+', 'OpenSpiel', '可剥削度分析'],
          description:
            '手写 Kuhn Poker 环境并在 PyTorch 中分析朴素自博弈 REINFORCE 的策略振荡与退化机理，进而在 OpenSpiel 中复现反事实遗憾最小化（CFR / CFR+），以可剥削度量化对比向纳什均衡族的收敛过程。',
          metrics: ['PyTorch 自博弈分析', 'OpenSpiel CFR / CFR+', 'Exploitability 收敛评测'],
          url: 'https://github.com/AlexDrives/kuhn_poker-exp',
          links: [
            { label: 'GitHub', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
          ],
        },
        {
          ...scout,
          slug: 'scout',
          role: '独立开发 · 免费 Agent 技能',
          date: '2026 / 12 — 至今',
          description:
            '找比赛时，报名截止日和差旅条款常常散落在不同页面。我做了 Scout，用你自己的智能体搜索主办方公告，核对报名资格，也把「只有决赛选手能报销机票」这样的限制标出来。',
          example: '我在中国读大学。哪些 XR 黑客松可以报销机票？最晚哪天报名？',
          metrics: ['来源与核查日期', '离线赛事库', '中英双语'],
          links: scoutLinks('在 Agensi 免费使用', '硬件与 XR', '软件与 AI'),
        },
      ],
    },
    about: {
      kicker: '关于我 / 04',
      heading: '关注智能体如何建立关于物理世界的结构化理解，并在真实环境中可靠行动。',
      paragraphs: [
        '我是上海交通大学自动化与感知学院智能感知工程专业大四本科生。从早期的 RNA 三维结构离散表征与不完全信息博弈求解开始，陆续做过四足机器人 Sim2Real 导航、ABB Robotics 的 Real2Sim 空间推理，以及 6B 双臂 VLA 训练、真机部署与系统性评测研究（CCC 2027 在投）。',
        '在仿真和真机项目里，我最关心的是显式几何/物理约束与学习策略怎么配合：把隐含假设写清楚，让失效原因可定位，让策略在真实环境里站得住。',
      ],
      education: '教育背景',
      school: '上海交通大学',
      major: '智能感知工程 · 工学学士在读',
      department: '自动化与感知学院 · 预计 2027 年 6 月毕业',
      expected: '大三专业核心 89.5 / 100 (3.81 / 4.3)',
      scores: 'GRE Q170 · TOEFL 107',
      beyondLabel: '代码之外',
      beyondText:
        '我喜欢和队友一起参加 48 小时硬件黑客松，尤其是原型第一次动起来的那一刻。平时爱打篮球（Cade Cunningham 球迷），也弹吉他，常听 Stevie Ray Vaughan、Pink Floyd 和 King Crimson；从小喜欢车（AlexDrives 的由来），喜欢《银翼杀手》《2001 太空漫游》，也玩魂系、《文明》和德州扑克。',
      easterEggLabel: '彩蛋主页 · literally-me（ASCII / 3D）',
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
      resume: '个人简历 (PDF)',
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
        eyebrow: '实习经历 / 01 · 进行中研究概述（2026 年 12 月更新）',
        title: '环境推理研发实习生',
        organization: 'ABB Robotics',
        date: '2026 / 06 — 至今 · 上海',
        lead: '从测量驱动的程序化 Real2Sim 重建，走向并行扰动数字孪生与 Coding Agent 协同迭代的闭环机器人操作研究。',
        summary:
          '在 ABB Robotics 实习期间，我的研究从早期的 Port–Mate 结构化场景推理，进一步延伸到一条更完整的 Real-to-Code-to-Sim 闭环路线：以带物理单位的 RGB-D 与点云观测直接约束可编辑的参数化建模源码，在下游使用前做独立只读几何验收；随后派生多组物理与感知扰动的并行数字孪生，在隔离沙盒中以全过程接触与终态判据检验观测条件化策略，并探索离线 Coding Agent 如何依据只读日志分别改进孪生世界与控制策略。',
        tags: ['Real-to-Code-to-Sim', 'MuJoCo · OmniGibson', 'Port–Mate', '并行数字孪生', '论文冲刺中'],
        confidentialityNotice: {
          kicker: '研发保密与论文未发表保护说明',
          badge: '持续研发 · 论文冲刺阶段',
          body: '该项目目前仍处于持续研发与论文投稿冲刺阶段。严格遵循企业研发保密制度与未发表成果保护要求，内部仓库架构、实验台名称、实拍与仿真截图、Demo 视频及未公开定量指标均不对外展示。下方仅介绍公开可讨论的高层级研究范式、关注点分离原则与开放科学问题。',
        },
        facts: [
          ['项目进展', '持续研发中 · 2026.12 路线演进 · 论文筹备'],
          ['资产建景范式', '测量驱动的 Real-to-Code-to-Sim（Blender Python）'],
          ['验证评测体系', '独立只读几何核验 + 容器沙盒并行孪生盲测'],
          ['协同迭代探索', '离线 Coding Agent 分别诊断与改进世界模型与策略'],
        ],
        specKicker: '高层级方法论与关注点分离原则',
        specTitle: '把实测物理事实、可编辑仿真源码与闭环策略评测清楚隔离，拒绝事后妥协与隐式泄漏。',
        formulaBlock: {
          label: '双闭环 Real-to-Code-to-Sim 与协同迭代研究范式',
          equation: 'O_metric ─▶ W(θ_measured) ─▶ {T_k} ──[沙盒冻结策略 P]──▶ E_readonly ─▶ ΔW ∥ ΔP',
          subEquation: '可编辑程序世界 W 与冻结的观测条件化策略 P 在独立裁判 J 下跨扰动孪生族 {T_k} 接受检验，严格隔绝仿真内部真值。',
          explanation:
            '相比停留在静态外观网格或仅凭单一标称场景的终点误差评价策略，我们近期的工作将“资产真实性”与“任务执行”彻底解耦，并在固定判据与跨版本交叉对照下验证每一次世界模型或策略补丁。',
        },
        specTable: {
          headers: ['系统隔离边界', '针对的典型失真问题', '高层级工程纪律（脱敏概览）', '带来的研究与工程收益'],
          rows: [
            ['资产构建 vs. 任务执行', '为配合某个任务事后改孔、缩放模型掩盖真实重建偏差', '建模阶段输入隔离，生成后由独立进程只读回读最终网格与碰撞包络，不合格即拒绝发布', '交付不可变、可复用的高可信仿真资产'],
            ['实测证据 vs. 未观测假设', '对遮挡内腔、摩擦系数或关节限位做隐式拍脑袋补全', '在构造源码中显式绑定具名米制测量值，将缺测结构与未标定动力学明确标记为待证假设', '避免过度自信标定，让每一项假设都可追溯'],
            ['过程安全 vs. 终态精度', '终点落位误差极小却掩盖中途猛烈撞击与穿模', '逐物理步审计非预期接触、最大穿透、单侧接触载荷峰值及释放后稳态保持', '在进入任何真机环节前提前淘汰危险仿真解'],
            ['改进世界 vs. 改进策略', '把仿真建模失配与策略感知/控制缺陷混为一谈', '在留出观测与未见场景上对 (W₀, W₁) × (P₀, P₁) 做交叉验收，单次迭代只允许单一改动进入评测', '清晰区分收益究竟来自更准的物理模型还是更稳的控制'],
          ],
        },
        modulesTitle: '贯穿 2026 年 6 月至 12 月的四项核心研究模块（具体实现与实验指标暂不披露）。',
        sections: [
          {
            label: '01 / 测量驱动的 Real-to-Code-to-Sim',
            title: '让米制几何观测在首次构造前直接约束可编辑程序资产。',
            body: '从纯视觉外观重建进一步推进到测量驱动的 Blender Python 程序化资产生成：利用标定 RGB-D 与点云证据直接绑定局部坐标系与参数尺寸，并由独立进程只读验收导出网格与物理碰撞体，确保资产在脱离下游任务时仍具备可验证的几何真实度。',
            takeaway: '将“可执行构造源码 + 冻结测量记录”而非静态黑盒网格作为数字孪生的核心状态。',
          },
          {
            label: '02 / Port–Mate 功能场景接口',
            title: '把自然语言任务意图与确定性几何求解清晰解耦。',
            body: '借鉴机械 CAD 装配与可供性概念设计功能端口接口（承托、落座、插装、容纳与可动关节），使 LLM / VLM 专注于高层关系推理，而将连续位姿与物理稳定性交给确定性几何求解器与物理引擎（OmniGibson / MuJoCo）校验。',
            takeaway: '在只读几何资产之上构建显式、可组合的语义-几何交互层。',
          },
          {
            label: '03 / 并行扰动数字孪生与沙盒闭环审计',
            title: '在多重物理与感知偏差下对同一份冻结策略做严格压力测试。',
            body: '从基础场景派生多组并行扰动孪生，系统变化尺度、质量、摩擦、碰撞近似、相机配准残差、工具装配偏移与控制时延；候选策略在隔离容器内运行，仅接收真实可部署观测（严禁读取仿真物体 ID 与隐藏真值），接受逐毫秒接触、载荷与终态独立判分及确定性回放复核。',
            takeaway: '有效暴露标称终态评测容易漏检的接触冲击与开环脆弱点。',
          },
          {
            label: '04 / Coding Agent 驱动的孪生与策略协同迭代',
            title: '基于只读执行回执定位最早分歧，分别改进仿真世界或控制代码。',
            body: '探索离线启发式学习闭环：让 Coding Agent 阅读对齐的观测、指令与反馈记录，寻找最早可观测偏差并提出可证伪的源码修改假设——分别作用于可编辑孪生生成程序或闭环感知控制策略，再通过固定回归集、交叉验收与盲测门控决定是否保留改动。',
            takeaway: '尝试回答“有限真实执行经验如何以最小真机试错排除错误假设并改善一类未见场景”。',
          },
        ],
        trajectoryNote: {
          kicker: '在个人研究脉络中的位置',
          body: 'ShareTronic 四足外场实测和蚂蚁灵波双臂真机决赛让我直观体会到，纯反应式策略一旦遭遇未建模的物理与传感偏移便极易退化；在 ABB 持续演进的这套工作则从环境建模与评测基础设施切入，探索如何通过可编辑数字孪生与严格闭环审计让仿真迭代真正服务现实迁移。',
        },
        boundaries: [
          {
            title: '真实传感器边界与可靠拒动',
            body: '如何在仿真评测中忠实刻画真实 RGB-D 局部深度缺失、外参漂移与视觉遮挡，并让策略在证据不足时学会主动复测或安全拒动。',
          },
          {
            title: '碰撞几何近似的敏感性',
            body: '离线诊断回放表明，即便终点落位保持亚毫米级误差，细微的碰撞体离散近似差异仍可能触发截然不同的过程接触载荷判定。',
          },
          {
            title: '孪生代码演化的真机迁移验证',
            body: '设计等预算对照协议，严格检验“自动修改孪生建模源码”相比单纯扩展参数随机化，在真实物理机器人上是否带来独立的泛化净收益。',
          },
        ],
        media: [],
        other: '协创数据技术（ShareTronic） · 四足 RL 与 Sim2Real',
        otherSlug: 'sharetronic',
      },
      sharetronic: {
        eyebrow: '实习经历 / 02 · 具身强化学习与 Sim2Real 专题',
        title: '机器人算法实习生',
        organization: '协创数据技术股份有限公司（ShareTronic）',
        date: '2026 / 04 — 2026 / 06 · 上海',
        lead: '在 NVIDIA Isaac Sim / Lab 中完成宇树 Go2 四足机器人视觉导航策略跨本体适配，并在 ROS2 实机外场联调中拆解 Sim2Real 瓶颈。',
        summary:
          '在六人规模的具身安防巡检研发团队中，我完整参与了 12 自由度宇树 Go2 四足机器人的强化学习自主导航闭环：完成仿真栈由 Orbit 向 Isaac Lab 的迁移与无人机 NavRL 算法的跨本体改造，在 L40 集群上开展步态奖励塑形与域随机化训练，协同推进 ROS2 上机测试并定位动态避障占据地图延迟根因，后期进一步预研了基于 VGGT 的第一视角人形导航数据管线。',
        tags: ['NVIDIA Isaac Sim / Lab', 'NavRL · PPO', 'Unitree Go2 (12-DoF)', 'ROS2 · Sim2Real'],
        facts: [
          ['机器人与部署栈', 'Unitree Go2 四足机器人 · 机载 ROS2 感知控制栈'],
          ['仿真训练底座', 'Orbit → NVIDIA Isaac Lab / Sim（L40 并行训练）'],
          ['关键实机排障', '定位移动障碍物局部占据栅格地图更新延迟根因'],
          ['数据预研延伸', 'VGGT + DINO 第一视角人类行走视频三维轨迹提取'],
        ],
        specKicker: 'Sim-to-Real 失效归因与工程诊断矩阵',
        specTitle: '不把实机退化笼统归咎于超参数，而是逐层拆解本体、感知建图与表征边界。',
        formulaBlock: {
          label: '从单纯策略调优走向全链路系统与表征诊断',
          equation: 'π_sim(o_t)  ──(跨本体动力学 · 控制延迟 · ROS2 建图同步 · 陌生密集障碍)──▶  u_real(t)',
          subEquation: '策略在真实物理环境中的表现上限，取决于步态约束、感知建图延迟与空间记忆表征中最薄弱的一环。',
          explanation:
            '在实机部署阶段，我们将仿真高成功率策略在真实场景中的性能回落拆解为四类可独立验证的工程假设：跨本体运动学失配、传感器到局部地图的链路延迟、底层执行噪声，以及无记忆反应式策略在分布外（OOD）密集障碍下的结构性局限。',
        },
        specTable: {
          headers: ['问题层级', '仿真 / Go2 实机观测现象', '根因诊断与工程改进措施', '工程结果与研究启示'],
          rows: [
            ['跨本体运动学适配', '趋近目标点时出现侧身行走（Crab-Walk）与航向偏摆', '原 UAV NavRL 默认近似全向速度跟踪；重构四足机身朝向对齐、动作空间约束与横向滑移惩罚项', '获得符合四足底层控制器包络的稳定前向巡航步态'],
            ['ROS2 动态避障链路', '仿真可避让行人，但实机面对移动障碍反应明显滞后', '联合排查相机流、通信传输与建图节点，定位瓶颈在于移动目标触发的局部占据栅格更新延迟而非策略推理慢', '在不破坏策略权重的前提下修复实机动态障碍响应'],
            ['感知与执行器鸿沟', '实机控制延迟与雷达测距噪声下出现速度指令振荡', '精细标定雷达视场参数，并在 Isaac Lab 训练中注入控制延迟、观测噪声与随机外力推搡域随机化', '显著提升策略在真实地面摩擦与传感抖动下的鲁棒性'],
            ['分布外高密障碍泛化', '进入未见过的密集障碍布局时碰撞率上升或原地停摆', '纯反应式无记忆 RL 仅依赖瞬时局部观测，缺乏持久的三维空间结构理解与拓扑记忆', '直接驱动后续转向显式结构化三维世界表征研究'],
          ],
        },
        modulesTitle: '贯穿仿真迁移、步态塑形、ROS2 外场排障与第一视角数据预研的四项实践。',
        sections: [
          {
            label: '01 / Orbit 至 Isaac Lab 训练栈迁移',
            title: '围绕四足机器人动力学重构无人机视觉导航基线。',
            body: '入职前自学跑通 Isaac Sim，入职首月即完成导航训练环境由 Orbit 向 NVIDIA Isaac Lab 的迁移，搭建宇树 Go2 并行仿真评测场景，针对四足运动特性改造原面向无人机的 NavRL 观测空间、朝向对齐逻辑、雷达传感器配置与动态障碍物表征。',
            takeaway: '打通 L40 服务器多任务并行训练、定量指标追踪到策略导出的高效迭代闭环。',
          },
          {
            label: '02 / 步态感知的奖励塑形与域随机化',
            title: '让高层导航速度指令贴合真实机器狗的运动包络。',
            body: '单纯追逐目标到达率会诱发侧身横移与剧烈转向，导致实机底层步态控制器失稳。通过重设横向漂移惩罚、航向平滑项，并引入控制延迟、传感噪声与外力扰动域随机化，使策略输出兼顾效率与实机可执行性。',
            takeaway: '将“仿真能跑通”推进为“底层四足控制器可平滑跟踪”的速度分布。',
          },
          {
            label: '03 / ROS2 上机联调与全链路根因定位',
            title: '在多轮外场测试中把模糊失效拆解为确定性系统修复。',
            body: '深入参与机载 ROS2 部署与整个下午的反复外场实测。针对动态障碍避让失灵，没有盲目重训网络，而是与同事逐级核查相机输出、DDS 网络通信与地图更新管线，最终锁定局部占据地图对移动物体的更新机制延迟。',
            takeaway: '建立起“先分清系统通信/感知瓶颈与策略能力边界，再动模型权重”的真机工程习惯。',
          },
          {
            label: '04 / 第一视角（Egocentric）导航数据探索',
            title: '利用三维视觉基础模型从人类行走视频提取导航监督。',
            body: '随团队探索人形机器人视觉导航方向，调研 EgoNav 等前沿路线，搭建基于手持拍摄与互联网第一视角行走视频的批处理原型：结合 VGGT 提取三维空间几何线索与 DINO 视觉特征，探索由扩散模型生成连续导航运动速度。',
            takeaway: '初探低成本人类日常第一视角视频向具身空间导航数据的转化路径。',
          },
        ],
        trajectoryNote: {
          kicker: '这段经历带来的思考',
          body: '在仿真里收敛得很好的导航策略，一旦遇到没见过的密集障碍布局就容易失效。这段经历让我意识到只靠调奖励和超参数很难解决泛化问题，也直接促使我后来去 ABB 探索结构化场景表征（Real2Sim / Port–Mate）与具身模型。',
        },
        boundaries: [
          {
            title: '反应式策略与结构化空间记忆',
            body: '仅依赖瞬时局部测距的反应式 RL 在走廊避障中高效轻量，但在遮挡与局部死胡同场景中需要短期三维场景记忆支撑。',
          },
          {
            title: '感知建图延迟与控制频率耦合',
            body: '真机实验表明，动态环境下局部地图更新语义与时间戳同步往往比策略网络结构本身更早成为系统安全瓶颈。',
          },
          {
            title: '跨视点第一视角视频的几何迁移',
            body: '如何消除人类手持/头部视角晃动、身高视场差异并稳健映射到四足或人形机器人的速度控制空间，仍是待解决的几何问题。',
          },
        ],
        media: [],
        other: 'ABB Robotics · Real-to-Code-to-Sim 与并行数字孪生',
        otherSlug: 'abb',
      },
    },
  },
}

// Keep backward-compatible alias so old #experience/cocreate links still resolve cleanly
content.en.detail.cocreate = content.en.detail.sharetronic
content.zh.detail.cocreate = content.zh.detail.sharetronic

export const localized = (language) => content[language] || content.en
