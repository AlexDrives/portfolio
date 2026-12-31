export const projectDetails = {
  en: {
    clean2clutter: {
      eyebrow: 'Selected Work / 01 · Manuscript Under Review (CCC 2027)',
      title: 'From Clean Demos to Cluttered Scenes',
      organization: 'Team fbfyfbf · RoboTwin 2.0 Bimanual VLA Audit',
      date: 'Dec 2026',
      lead: 'Formalizing a 6B flow-matching bimanual VLA controller and auditing clean-only transfer to cluttered scenes across 8,000 RoboTwin 2.0 rollouts.',
      summary:
        'Trained strictly on 2,500 clean demonstrations (50 tasks × 50 episodes), this study analyzes how normalization integrity, phase-preserving frequency augmentation, and rigorous paired evaluation govern zero-shot transfer from clean tabletop setups (C2C) to cluttered randomized scenes (C2R).',
      tags: ['RoboTwin 2.0', 'LingBot-VLA 2.0 (6B)', 'Flow Matching', 'Paired Evaluation Audit'],
      facts: [
        ['Organizer Retest', '82.22% C2C / 57.26% C2R (Avg 69.74%)'],
        ['Local Calibration', '8,000 Rollouts · 83.00% C2C / 58.68% C2R'],
        ['Stage-2 C2R Gain', '+7.21 pp Scene-Locked (95% CI [3.15, 11.31])'],
        ['Audit Finding', '+6.73 pp 10-Ep Bias · 47.2% Seed Mismatch'],
      ],
      pipeline: ['2,500 Clean Demos', 'Clean-Only Stats + SHA-256 Gate', 'Stage-1 + Stage-2 Fourier Aug', '8,000-Rollout Paired Audit'],
      sections: [
        {
          label: '01 / Normalization & Integrity Gating',
          title: 'Eliminating silent quantile drift between training and evaluation.',
          body: 'Identified a 0.20–0.29 rad action-quantile shift caused by mixed clean/randomized statistics that collapsed a strong policy down to single-digit accuracy. Recomputed clean-only normalization stats and added mandatory SHA-256 verification at evaluation startup.',
          takeaway: 'Treated data statistics as versioned artifacts rather than untracked runtime config.',
        },
        {
          label: '02 / Whitelist-Compliant Frequency Augmentation',
          title: 'Improving cluttered-scene robustness without background replacement.',
          body: 'Combined single-image phase-preserving Fourier amplitude modulation (perturbing texture/illumination spectrum while preserving geometric phase), 40% wrist-camera dropout, uniform 50-task sampling, and static-frame down-weighting (0.3).',
          takeaway: 'Isolated a statistically significant +7.21 pp C2R gain under scene-locked pairing.',
        },
        {
          label: '03 / Evaluation Bias Auditing',
          title: 'Exposing how short evaluation windows distort checkpoint selection.',
          body: 'Across 8,000 local calibration rollouts, demonstrated that conventional 10-episode C2R windows suffer +6.73 pp selection bias and that naive episode-index comparisons exhibit 47.2% seed mismatch across randomized layouts.',
          takeaway: 'Replaced noisy mean comparisons with exact (setting, task, seed) paired hypothesis tests.',
        },
        {
          label: '04 / Compute & Data Throughput',
          title: '100× faster sample loading on heterogeneous HPC clusters.',
          body: 'Converted embedded-PNG Parquet datasets to LeRobot v3 video format (3.5s → 0.03s per sample), stabilized training across AMD ROCm and preemptible Slurm nodes, and fixed a StatefulDataLoader resume-replay bug discovered during DINOv2 fusion ablations.',
          takeaway: 'Enabled rapid multi-stage post-training and high-volume local calibration within student compute budgets.',
        },
      ],
      takeaway:
        'Reliable embodied AI progress depends as much on evaluation discipline and data-pipeline invariants as on model scale—without scene-locked pairing and hash-gated statistics, apparent gains easily turn out to be artifacts.',
      links: [
        { label: 'Project Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: 'Anonymous Paper PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
        { label: 'Code & Audit Logs', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
      ],
      nextSlug: 'lingbot',
      nextLabel: 'Ant LingBot Embodied AI Challenge',
    },
    lingbot: {
      eyebrow: 'Selected Work / 02 · National Robotics Competition',
      title: 'Ant LingBot Embodied AI Challenge',
      organization: 'Team fbfyfbf (5 Undergraduates) · Simulation & 48h Real-Robot Finals',
      date: 'Sep — Nov 2026',
      lead: 'Ranking 6th out of 1,855 teams in RoboTwin 2.0 simulation prelims and earning the Finals Excellence Award in a 48-hour dual-arm AgileX Cobot Magic real-robot hackathon.',
      summary:
        'Initiated and co-led a five-undergraduate team fine-tuning the shared 6B LingBot-VLA 2.0 foundation model. In the 48-hour real-robot finals, a single unified model tackled three tasks—single-arm pick-and-place, cosmetics organization, and 60–90s bimanual table sweeping—supported by streaming teleop/DAgger collection, 16 GB async RTC inference, and a DeepSeek System-2 harness.',
      tags: ['LingBot-VLA 2.0 (6B)', 'AgileX Cobot Magic', '200 Hz DAgger', 'Async RTC', 'System-2 Harness'],
      facts: [
        ['Prelim Standing', '6th / 1,855 Teams (Official Retest 69.74)'],
        ['48h Real-Robot Data', '646 High-Quality Demos (Teleop + DAgger)'],
        ['Finals Peak Score', '53.05 Best Round · Finals Excellence Award'],
        ['Wrist Grasp CNN', '205k Params · 1.7 ms CPU · 99.8% Held-Out Acc'],
      ],
      pipeline: ['200 Hz Zero-Jerk DAgger', 'YOLO v13 Box Prompts', '16 GB Async RTC + SG Filter', 'DeepSeek System-2 + Grasp CNN'],
      sections: [
        {
          label: '01 / Zero-Jerk 200 Hz DAgger Collection',
          title: 'Safe human intervention without hardware pause signals.',
          body: 'Led on-site teleoperation gathering 646 demonstrations in 48 hours. Because the platform lacked an explicit pause signal on takeover, abrupt handoffs caused 7.19 rad/s arm whip; monitoring the 200 Hz teleop stream achieved 0.22s automatic takeover detection and clean segment splitting.',
          takeaway: 'Turned chaotic hackathon collection into hourly cleaned, weighted streaming checkpoints.',
        },
        {
          label: '02 / Pixel-Aligned Visual Box Prompts (YOLO v13)',
          title: 'Grounding multi-task object & target locations in camera space.',
          body: 'Iterated through 13 manually audited YOLO versions drawing white boxes on target objects and orange boxes on destinations (50% prompted / 50% raw during training), guaranteeing pixel-level alignment between training and deployment.',
          takeaway: 'Helped Tasks 1 and 2 reach near-perfect accuracy even in unseen final-round layouts.',
        },
        {
          label: '03 / 16 GB Async RTC & Action Smoothing',
          title: 'Removing chunk-boundary stalls and gripper chatter on hardware.',
          body: 'Integrated training-time Random Prefix Conditioning with asynchronous Real-Time Chunking (RTC) on a 16 GB inference GPU, eliminating 0.4s pauses between action chunks; Savitzky-Golay smoothing plus hysteresis reduced gripper chatter from 600+ oscillations to 0–5 per episode.',
          takeaway: 'Delivered visibly fluid dual-arm motion under tight inference VRAM limits.',
        },
        {
          label: '04 / Honest Round-3 Post-Mortem (53.05 → 51.25)',
          title: 'Why more data and more training steps hurt the final round.',
          body: 'Post-event cross-evaluation traced the Round-3 dip to two coupled factors: late-night operator fatigue slowed brush-grasping demos (10.3s → 17–21s) while uncapped recency weighting gave just 3 slow demos 7.3% grasp weight; meanwhile, the strict 99.8%-accurate wrist grasp CNN refused to advance to "sweep" after a missed grasp, turning recoverable slips into full-episode deadlocks.',
          takeaway: 'Demonstrated why recency weighting needs batch caps and System-2 gates need fallback hysteresis.',
        },
      ],
      takeaway:
        'Shipping a 6B VLA onto a real dual-arm robot in 48 hours proved that data distribution hygiene, smooth hardware interfaces, and fault-tolerant System-2/1 boundaries matter just as much as the underlying neural architecture.',
      links: [
        { label: 'Project Page & Paper', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: 'Team Repository (Fork)', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
      ],
      nextSlug: 'rna',
      nextLabel: 'RNA 3D Structure Tokenization & Reconstruction',
    },
    rna: {
      eyebrow: 'Selected Work / 03 · Structural Representation Learning Research',
      title: 'RNA 3D Structure Tokenization & Reconstruction',
      organization: 'Research Assistant · SE(3)-Equivariant Geometric Deep Learning',
      date: 'Oct 2025 — Jan 2026',
      lead: 'Extending protein-oriented SE(3)-equivariant GCP-VQVAE to standalone RNA 3D backbone tokenization and reconstruction.',
      summary:
        'Adapted a large geometric deep-learning codebase from rigid protein peptide planes to highly flexible RNA backbones—building a homology-controlled RNAsolo-to-HDF5 pipeline, RNA-specific rigid frames and 6-torsion dihedral encodings, and an AlphaFold2-style Invariant Point Attention (IPA) decoder trained under chunked FAPE supervision on a single 24 GB GPU.',
      tags: ['SE(3) Equivariance', 'GCP-VQVAE', 'AlphaFold2 IPA', 'RNA FAPE', 'PyTorch Geometric'],
      facts: [
        ['Homology Control', 'RNAsolo ≤ 3.0 Å · cd-hit-est c80 Split'],
        ['Stage-3 Coord MAE', '2.10 Å → 1.08 Å (40-Epoch Refinement)'],
        ['Structural Fidelity', 'TM-score 0.55 → 0.79 · GDT-TS 0.74 → 0.90'],
        ['Compute Target', 'Chunked FAPE Fitting Single 24 GB RTX 3090'],
      ],
      pipeline: ['RNAsolo → cd-hit-est (0.80)', 'C4′-C1′-N Frame + 6 Dihedrals', 'VQ Codebook + AF2 IPA Decoder', 'Chunked FAPE + Trajectory Loss'],
      sections: [
        {
          label: '01 / Leakage-Free RNA Data Pipeline',
          title: 'Strict homology splitting before structural tokenization.',
          body: 'Curated high-resolution non-redundant X-ray/NMR RNA structures from RNAsolo, clustered sequences via cd-hit-est at 0.80 identity to enforce zero homology leakage across train/val/test splits, and serialized decoupled C4′-C1′-N plus six backbone atoms into masked HDF5 files.',
          takeaway: 'Prevented inflated structural metrics caused by near-duplicate RNA motifs across splits.',
        },
        {
          label: '02 / RNA-Specific Geometric Feature Engineering',
          title: 'Capturing nucleotide identity and six backbone torsions.',
          body: 'Constructed nucleotide one-hot and purine/pyrimidine indicators, local orientation vectors, and sin/cos encodings for all six RNA backbone dihedrals (α, β, γ, δ, ε, ζ), paired with a dynamically computed training-set rigid frame template.',
          takeaway: 'Aligned geometric inputs with RNA chemistry instead of reusing protein backbone assumptions.',
        },
        {
          label: '03 / Pair-Free AF2 IPA Decoder & Chunked FAPE',
          title: 'Iteratively refining rigid frames under bounded GPU memory.',
          body: 'Re-architected the decoder into an AlphaFold2-inspired IPA structure module driven by discrete VQ tokens without heavy pair representations, and implemented memory-chunked Frame Aligned Point Error (FAPE) with auxiliary supervision across intermediate layers.',
          takeaway: 'Converged smoothly on a single 24 GB GPU (Loss 5.31 → 1.80, MAE 1.08 Å, TM-score 0.79).',
        },
        {
          label: '04 / Honest Generalization Analysis',
          title: 'Recognizing where deterministic rigid decoding meets RNA flexibility.',
          body: 'While training convergence was strong, validation generalization lagged behind protein baselines. Unlike rigid peptide planes, RNA backbones exhibit far higher conformational polymorphism, exposing the limits of deterministic rigid-frame autoencoding and highlighting why diffusion/generative priors perform better on RNA.',
          takeaway: 'Built my foundational intuition for SE(3) geometry, inductive bias, and model-boundary analysis.',
        },
      ],
      takeaway:
        'This was my first deep dive into SE(3)-equivariant 3D geometry and scientific data pipelines—laying the mathematical and engineering groundwork for my later work in 3D robotics and Real2Sim.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
      ],
      nextSlug: 'dice',
      nextLabel: 'Autonomous Robotic Dice Stacking',
    },
    dice: {
      eyebrow: 'Selected Work / 04 · End-to-End Robotics Course Project',
      title: 'Autonomous Robotic Dice Stacking',
      organization: 'Shanghai Jiao Tong University · Intelligent Perception Systems (100 / 100 · #1 / 38)',
      date: 'Mar — May 2026',
      lead: 'Sub-millimeter camera-to-arm calibration and high-density OpenCV perception driving a 4-DOF suction arm to stack 6 dice in 26 seconds.',
      summary:
        'Independently engineered a complete physical perception-calibration-control loop using an OpenMV camera, PC-side OpenCV vision, and a 4-DOF suction manipulator. Stacking 17 mm dice six levels high demands millimeter-level cumulative accuracy—achieved through checkerboard undistortion, 438-pair semi-automatic calibration with quadratic residual compensation, and deterministic motion sequencing.',
      tags: ['Camera Calibration', 'OpenCV / OpenMV', 'Homography + Residual', '4-DOF Suction Arm', '3D IK Visualizer'],
      facts: [
        ['Course Evaluation', '100 / 100 · Fastest in Class (1st / 38)'],
        ['Stacking Speed', '6 Dice Stacked Autonomously in 26 Seconds'],
        ['Calibration Accuracy', '0.740 mm Mean · 0.970 mm RMSE · 1.725 mm P95'],
        ['Dense Perception', 'Up to 27 Dice Detected in a Single View'],
      ],
      pipeline: ['Checkerboard Undistortion', '27-Dice OpenCV Segmentation', '438-Pair Homography + Quad Residual', 'Serial 4-DOF Suction Execution'],
      sections: [
        {
          label: '01 / Lens Undistortion & Dense Dice Perception',
          title: 'Reliable classical vision under tight physical tolerances.',
          body: 'Calibrated camera intrinsics and distortion coefficients via checkerboard patterns to eliminate peripheral stretching, then built an OpenCV segmentation and pip-counting pipeline locating die centroids and suction centers across up to 27 densely clustered dice in one frame.',
          takeaway: 'Delivered deterministic, low-latency detection without black-box training overhead.',
        },
        {
          label: '02 / Semi-Automatic 438-Pair Calibration',
          title: 'Compensating nonlinear camera-to-arm mapping down to 0.740 mm.',
          body: 'Wrote a semi-automatic arm-guided collection routine gathering 418 semi-auto plus 20 manual pixel-to-world pairs. Benchmarking coordinate transforms showed that Homography + quadratic residual compensation reduced validation error to 0.740 mm mean (0.970 mm RMSE).',
          takeaway: 'Eliminated the 1.5–2 mm cumulative drift that otherwise topples 6-layer towers on release.',
        },
        {
          label: '03 / Hardware Loop & Offline Reproducibility',
          title: 'Clean separation of vision, YAML trajectory planning, and serial control.',
          body: 'Structured the stack so OpenMV serial captures feed PC-side detection, YAML-configured safe lift/place waypoints, and suction commands—complete with offline verification scripts and notebooks that validate coordinate transforms without attached hardware.',
          takeaway: 'Stacked 6 dice cleanly in 26 seconds during live grading—fastest among 38 students.',
        },
        {
          label: '04 / Interactive 3D Inverse Kinematics Visualizer',
          title: 'Turning abstract kinematics homework into a reusable teaching aid.',
          body: 'During the prerequisite kinematics assignment, built an online 3D IK visualization tool displaying live joint configurations for arbitrary target coordinates; the resulting report was selected by the instructor as a reference for the next cohort.',
          takeaway: 'Reinforced my instinct to build visual diagnostic tools whenever debugging 3D geometry.',
        },
      ],
      takeaway:
        'Without relying on large neural networks, this physical arm system taught me firsthand how lens distortion, mechanical backlash, and calibration residuals couple in real manipulation.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
      ],
      nextSlug: 'kuhn',
      nextLabel: 'Imperfect-Information Game Solving: RL vs. CFR',
    },
    kuhn: {
      eyebrow: 'Selected Work / 05 · Sequential Decision-Making Study',
      title: 'Imperfect-Information Game Solving: RL vs. CFR',
      organization: 'Independent Study · Game Theory & Reinforcement Learning',
      date: 'Nov — Dec 2025',
      lead: 'Diagnosing policy oscillation and exploitability collapse in naive self-play RL against Counterfactual Regret Minimization (CFR / CFR+).',
      summary:
        'Built a clean Kuhn Poker experimental testbed in PyTorch to examine why standard on-policy self-play REINFORCE oscillates rather than converging to Nash equilibrium under imperfect information, and quantitatively benchmarked exact exploitability decay against OpenSpiel CFR and CFR+.',
      tags: ['Self-Play REINFORCE', 'CFR / CFR+', 'OpenSpiel', 'Nash Exploitability', 'PyTorch'],
      facts: [
        ['Testbed', 'Custom PyTorch Kuhn Poker + OpenSpiel'],
        ['Baseline Diagnosed', 'Naive Self-Play Policy-Gradient (REINFORCE)'],
        ['Game-Theoretic Ref', 'Counterfactual Regret Minimization (CFR / CFR+)'],
        ['Primary Metric', 'Exact Best-Response Exploitability vs. Iterations'],
      ],
      pipeline: ['Information-Set Encoding', 'PyTorch Self-Play REINFORCE', 'OpenSpiel CFR / CFR+', 'Exact Exploitability Benchmark'],
      sections: [
        {
          label: '01 / Custom Imperfect-Information Testbed',
          title: 'Isolating non-stationarity in minimal sequential games.',
          body: 'Implemented Kuhn Poker from scratch with explicit information-set representations and exact best-response exploitability calculation, making cyclic policy behavior transparent without environment confounding.',
          takeaway: 'Exact exploitability exposed hidden non-convergence that self-play win rates masked.',
        },
        {
          label: '02 / Diagnosing Self-Play RL Oscillation',
          title: 'Observing why last-iterate policy gradients cycle.',
          body: 'Tracked per-information-set bluffing and calling probabilities across training episodes, illustrating how naive self-play REINFORCE over-reacts to the opponent’s latest iterate instead of stabilizing around mixed Nash strategies.',
          takeaway: 'Connected empirical RL instability directly to game-theoretic average-strategy guarantees.',
        },
        {
          label: '03 / OpenSpiel CFR & CFR+ Benchmarking',
          title: 'Quantifying regret-minimization convergence curves.',
          body: 'Evaluated tabular CFR and CFR+ in OpenSpiel on the same metric, contrasting smooth O(1/√T) and accelerated CFR+ exploitability decay against high-variance RL iterates.',
          takeaway: 'Highlighted the value of regret-based average policies in non-stationary multi-agent settings.',
        },
        {
          label: '04 / Takeaway for Embodied Evaluation',
          title: 'Never confuse noisy proxy rewards with true worst-case robustness.',
          body: 'Comparing self-play reward against exact best-response exploitability shaped how I later approached robotics evaluation: always audit against adversarial or out-of-distribution stress cases rather than trusting nominal scores.',
          takeaway: 'Bridged theoretical decision-making rigor with practical engineering evaluation.',
        },
      ],
      takeaway:
        'A focused theoretical study that permanently sharpened how I think about non-stationarity, adversarial evaluation, and worst-case robustness.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
      ],
      nextSlug: 'scout',
      nextLabel: 'Hackathon Radar Scout',
    },
    scout: {
      eyebrow: 'Selected Work / 06 · Free Agent Skill & Open-Source Tooling',
      title: 'Hackathon Radar Scout',
      organization: 'Creator · Agensi Agent Skill & Bilingual Hackathon Catalogs',
      date: 'Dec 2026 — Present',
      lead: 'An agent skill and schema-verified open-source radar that verifies hackathon deadlines, student eligibility, and fine-print travel grants.',
      summary:
        'Born from personally digging through scattered event FAQs ahead of 48-hour hardware hackathons, Scout pairs curated offline catalogs (Hardware/XR & Software/AI) with live agent-driven verification—surfacing dated source links and catching crucial fine print such as finalist-only flight reimbursements.',
      tags: ['Agent Skill (Agensi)', 'Schema-Verified JSON', 'Bilingual EN / 中文', 'CI Verification'],
      facts: [
        ['Distribution', 'Free Agent Skill on Agensi + Open GitHub Pages'],
        ['Coverage', '33+ Global Hardware, Robotics, XR & AI Hackathons'],
        ['Verification Rule', 'Dated Official Sources + Fine-Print Travel Flags'],
        ['Languages', 'Full Bilingual Support (English / 简体中文)'],
      ],
      pipeline: ['Natural-Language Query', 'Offline Schema Catalogs', 'Live Official-Page Check', 'Dated Eligibility & Grant Brief'],
      sections: [
        {
          label: '01 / Built from Real Maker Pain Points',
          title: 'Solving fragmented deadlines and hidden travel-grant caveats.',
          body: 'International students planning hardware or XR hackathons often discover too late that travel stipends only reimburse finalists, cap regional airfare, or close early. Scout makes those caveats first-class structured outputs.',
          takeaway: 'Replaces hours of tab-hopping with an auditable, source-dated shortlist.',
        },
        {
          label: '02 / Agent-Native Skill Architecture',
          title: 'Using the user’s own agent search with deterministic guardrails.',
          body: 'Published as a free skill on Agensi so any compatible AI agent can combine fast offline catalog lookup with fresh web verification against organizer pages, returning explicit check dates and URLs.',
          takeaway: 'Lightweight, transparent, and zero lock-in—designed for both makers and AI agents.',
        },
        {
          label: '03 / Hardware & Software Dual Catalogs',
          title: 'Schema-verified JSON knowledge bases with automated CI.',
          body: 'Maintains separate open repositories for Hardware/Robotics/XR events and Software/AI events, complete with searchable bilingual web UIs and automated schema validation in CI.',
          takeaway: 'Keeps community contributions structured and machine-readable.',
        },
        {
          label: '04 / Example Prompt',
          title: '“Find XR hackathons open to students in China. Which ones cover flights, and when do I need to apply?”',
          body: 'Scout decomposes eligibility, location/visa constraints, reimbursement conditions, and registration deadlines into a crisp bilingual comparison table backed by official links.',
          takeaway: 'Built in the spirit of the 48-hour hardware hackathon community.',
        },
      ],
      takeaway:
        'A practical open-source tool combining structured knowledge schemas with agentic search—reflecting my love for building useful artifacts quickly and cleanly.',
      links: [
        { label: 'Try Free on Agensi', url: 'https://www.agensi.io/skills/hackathon-radar-scout' },
        { label: 'Hardware & XR Radar', url: 'https://alexdrives.github.io/hardware-hackathon-radar/' },
        { label: 'Software & AI Radar', url: 'https://github.com/AlexDrives/software-ai-hackathon-radar' },
      ],
      nextSlug: 'clean2clutter',
      nextLabel: 'From Clean Demos to Cluttered Scenes (CCC 2027)',
    },
  },
  zh: {
    clean2clutter: {
      eyebrow: '精选工作 / 01 · CCC 2027 在投论文（匿名评审中）',
      title: 'From Clean Demos to Cluttered Scenes',
      organization: 'Team fbfyfbf · RoboTwin 2.0 双臂 VLA 泛化评测与审计',
      date: '2026 / 12',
      lead: '形式化 6B 流匹配双臂 VLA 闭环控制器，并在 8,000 条 RoboTwin 2.0 仿真轨迹上系统审计“纯干净演示向杂乱场景迁移”的增益与评测偏差。',
      summary:
        '仅使用 2,500 条干净演示（50 任务 × 50 轨迹）进行微调，本工作定量拆解了统计量一致性校验、保相频域数据增广以及同场景配对评测如何决定双臂 VLA 从干净桌面（C2C）向高随机杂乱环境（C2R）的零样本泛化表现。',
      tags: ['RoboTwin 2.0', 'LingBot-VLA 2.0 (6B)', 'Flow Matching', '配对评测审计'],
      facts: [
        ['官方复测成绩', '82.22% C2C / 57.26% C2R（均值 69.74%）'],
        ['本地大样本校准', '8,000 条轨迹 · 83.00% C2C / 58.68% C2R'],
        ['Stage-2 净增益', '+7.21 pp 同场景配对（95% CI [3.15, 11.31]）'],
        ['评测偏差发现', '10 局短窗 +6.73 pp 偏高 · 47.2% 种子错配'],
      ],
      pipeline: ['2,500 条干净示范', 'Clean 统计量 + SHA-256 门控', '两阶段保相傅里叶增广', '8,000 轨迹同场景配对审计'],
      sections: [
        {
          label: '01 / 归一化统计量排障与哈希门控',
          title: '杜绝训推动作分位数静默漂移。',
          body: '定位出混用 clean/randomized 统计量引入的 0.20–0.29 rad 分位数偏移（曾直接把高分模型拉崩至个位数成功率）；重构 clean-only 统计量并在评测入口强制校验 SHA-256 摘要。',
          takeaway: '把数据统计量作为严格版本化工件管理，从机制上阻断静默失配。',
        },
        {
          label: '02 / 规则合规的保相频域强增广',
          title: '在不替换背景的前提下显著提升杂乱场景泛化。',
          body: '设计单图保相傅里叶幅值调制（扰动纹理与光照幅值谱同时保留几何相位），配合 40% 腕部相机 dropout、50 任务均匀采样与静止帧降权（0.3）。',
          takeaway: '在同场景配对下稳定分离出 +7.21 pp 的 C2R 净提升。',
        },
        {
          label: '03 / 评测窗口与种子偏差审计',
          title: '量化揭示短窗均值筛选如何扭曲模型对比结论。',
          body: '基于 8,000 条本地校准轨迹证明：常规 10-episode C2R 评测存在 +6.73 pp 选择性偏高，而按局号直接对比在随机场景中会产生高达 47.2% 的种子错配。',
          takeaway: '以严格的 (setting, task, seed) 逐局配对检验替代易漂移的小样本均值。',
        },
        {
          label: '04 / 异构算力与百倍数据加载提速',
          title: '支撑学生算力预算下的大规模后训练与校准。',
          body: '将内嵌 PNG 的 Parquet 转为 LeRobot v3 视频格式，单样本读取从 3.5s 压至 0.03s（100×）；在 AMD ROCm 与抢占式 Slurm 集群上稳定跑通训练，并在 DINOv2 消融中定位修复 StatefulDataLoader 续训重放 bug。',
          takeaway: '让高频消融与 8,000 轨迹本地校准成为可能。',
        },
      ],
      takeaway:
        '具身大模型的真实进展不仅取决于参数规模，更取决于数据管线不变量与评测统计学纪律——没有同场景配对与哈希门控，很多“提升”只是噪声幻觉。',
      links: [
        { label: '论文与项目主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: '匿名论文 PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
        { label: '开源代码与审计日志', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
      ],
      nextSlug: 'lingbot',
      nextLabel: '蚂蚁灵波具身大模型挑战赛',
    },
    lingbot: {
      eyebrow: '精选工作 / 02 · 全国具身大模型竞赛',
      title: '蚂蚁灵波具身大模型挑战赛（LingBot VLA）',
      organization: 'Team fbfyfbf（5 名本科生） · 仿真初赛与 48 小时双臂真机决赛',
      date: '2026 / 09 — 2026 / 11',
      lead: 'RoboTwin 2.0 仿真初赛在 1,855 支队伍中获第 6 名；48 小时松灵 Cobot Magic 双臂真机黑客松获决赛优胜奖。',
      summary:
        '发起并联合组建 5 人本科生团队，基于统一 6B 基座 LingBot-VLA 2.0 走完仿真到真机全闭环。48 小时真机决赛要求单一模型同时完成单臂抓放、化妆品收纳与 60–90 秒双臂长程桌面清扫；我主导现场遥操与零跳变 DAgger 采数，并参与异步 RTC 推理、训练 Infra 与 DeepSeek System-2 调度开发。',
      tags: ['LingBot-VLA 2.0 (6B)', '松灵双臂真机', '200 Hz DAgger', '异步 RTC', 'System-2 Harness'],
      facts: [
        ['仿真初赛排名', '第 6 / 1,855 队（官方复测总分 69.74）'],
        ['48h 现场数采', '共采集 646 条高质量真机示范（遥操 + DAgger）'],
        ['真机决赛成绩', '最佳轮次 53.05 · 决赛优胜奖'],
        ['腕部抓取 CNN', '20.5 万参数 · CPU 1.7 ms · 留出准确率 99.8%'],
      ],
      pipeline: ['200 Hz 零跳变 DAgger', 'YOLO v13 视觉框提示', '16 GB 异步 RTC + SG 滤波', 'DeepSeek 调度 + 抓取 CNN'],
      sections: [
        {
          label: '01 / 零跳变 200 Hz DAgger 接管管线',
          title: '在无平台暂停信号下实现安全人工接管与流式采数。',
          body: '主导 48 小时现场遥操共采 646 条示范。针对平台人工接管直接交还引发 7.19 rad/s 猛甩的问题，监控 200 Hz 遥操频率实现 0.22s 自动接管检测、无跳变交还与干净片段自动切分。',
          takeaway: '实现每 1–2 小时自动清洗加权与 8 卡开发机不停机续训。',
        },
        {
          label: '02 / 逐像素对齐的 YOLO v13 视觉框提示',
          title: '把多任务目标物与目的地显式锚定在三视角画面中。',
          body: '人工核验迭代 13 版 YOLO 检测器，在目标物画白框、目的地画橙框（训练 50% 画框 / 50% 原图），确保训练与真机推理逐像素一致。',
          takeaway: '支撑任务一与任务二在决赛未知布局下接近满分通过。',
        },
        {
          label: '03 / 16 GB 卡异步 RTC 与动作平滑',
          title: '消除块间停顿与夹爪高频抖动。',
          body: '在 16 GB 推理卡落地训练期随机前缀条件化与推理端异步 Real-Time Chunking，消除动作块间 0.4s 停顿；Savitzky-Golay 平滑叠加滞回滤波将夹爪抖动从每局 600+ 次压至 0–5 次。',
          takeaway: '在受限显存下跑出流畅稳定的双臂长程运动。',
        },
        {
          label: '04 / 第三轮掉分的诚实复盘（53.05 → 51.25）',
          title: '为什么数据更多、步数更多反而掉分？',
          body: '赛后权重与调度交叉评测锁定两大根因：熬夜疲劳导致晚批抓刷示范变慢（10.3s → 17–21s），而按新旧加权未设小批次上限使仅 3 条慢示范占去 7.3% 抓取权重；同时，99.8% 准确的腕部抓取 CNN 门控过于严苛，在抓空时拒绝切入“清扫”，把可恢复失误放大成整局卡死。',
          takeaway: '深刻验证了真机分布漂移、加权封顶与 System-2 兜底迟滞机制的必要性。',
        },
      ],
      takeaway:
        '48 小时把 6B VLA 推上双臂真机的极限经历，让我对数据分布卫生、物理控制接口与 System-2/1 边界形成了远超名次本身的工程体感。',
      links: [
        { label: '论文与项目主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: '团队仓库 (Fork)', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
      ],
      nextSlug: 'rna',
      nextLabel: 'RNA 三维结构离散表征与重建',
    },
    rna: {
      eyebrow: '精选工作 / 03 · 三维生物大分子表征科研',
      title: 'RNA 三维结构离散表征与重建',
      organization: '科研助理 · SE(3) 等变几何深度学习',
      date: '2025 / 10 — 2026 / 01',
      lead: '将面向蛋白质的 SE(3) 等变几何向量量化自编码器（GCP-VQVAE）扩展至独立 RNA 三维主链离散化与重建。',
      summary:
        '独立推进大型几何深度学习仓库从蛋白质肽平面向高柔性 RNA 主链的全链路改造：搭建同源控制的 RNAsolo 至 HDF5 管线，构建 RNA 刚体模板与 6 主链二面角特征，重构无 pair 表征的 AlphaFold2 风格 IPA 解码器，并用分块 FAPE 在单张 24 GB GPU 上完成分阶段训练。',
      tags: ['SE(3) 等变', 'GCP-VQVAE', 'AlphaFold2 IPA', 'RNA FAPE', 'PyTorch Geometric'],
      facts: [
        ['防泄漏划分', 'RNAsolo ≤ 3.0 Å · cd-hit-est 0.80 阈值'],
        ['Stage-3 坐标 MAE', '2.10 Å → 1.08 Å（40 epochs 精修）'],
        ['三维结构相似度', 'TM-score 0.55 → 0.79 · GDT-TS 0.74 → 0.90'],
        ['显存优化', '分块主干 FAPE 适配单张 24 GB RTX 3090'],
      ],
      pipeline: ['RNAsolo → cd-hit-est (0.80)', 'C4′-C1′-N 刚体帧 + 6 二面角', '离散码本 + AF2 IPA 解码', '分块 FAPE + 轨迹辅助监督'],
      sections: [
        {
          label: '01 / 同源隔离的 RNA 数据管线',
          title: '在结构离散化之前杜绝序列同源泄漏。',
          body: '从 RNAsolo 筛选高分辨率非冗余 X-ray/NMR 结构，使用 cd-hit-est 按 0.80 相似度严格切分 train/val/test，解耦导出 C4′-C1′-N 与六主链原子 HDF5 并保留缺失坐标掩码。',
          takeaway: '避免近似同源 RNA 跨集合导致的虚高重建指标。',
        },
        {
          label: '02 / 面向 RNA 化学的几何特征',
          title: '刻画碱基类型与六个柔性主链扭转角。',
          body: '引入碱基 one-hot、嘌呤/嘧啶特征、局部方向向量以及 α/β/γ/δ/ε/ζ 六个主链二面角正余弦编码，并从训练集动态统计 C4′-C1′-N 局部刚体模板。',
          takeaway: '脱离蛋白主链假设，构建与 RNA 主链几何一致的等变输入。',
        },
        {
          label: '03 / 无 Pair 表征 IPA 解码与分块 FAPE',
          title: '在单卡 24 GB 显存内实现轨迹级刚体帧迭代更新。',
          body: '将解码器改造为离散 VQ 码本驱动的 AlphaFold2 风格 IPA 结构模块，并对全解码轨迹施加内存分块优化的主干 FAPE 损失。',
          takeaway: '训练集指标稳步收敛（Loss 5.31 → 1.80，MAE 1.08 Å，TM-score 0.79）。',
        },
        {
          label: '04 / 客观的验证泛化分析',
          title: '直面确定性刚体近似在高柔性 RNA 上的边界。',
          body: '尽管训练集收敛良好，验证集泛化仍与蛋白基线存在差距——RNA 骨架刚性远低于肽平面、构象多态性强，单靠确定性刚体自编码容易欠拟合，也印证了扩散等生成式先验在 RNA 上的优势。',
          takeaway: '成为我系统掌握 SE(3) 几何先验与分析模型边界的重要起点。',
        },
      ],
      takeaway:
        '第一次从头啃下大型三维几何深度学习开源仓库，为后来做机器人三维空间推理与 Real2Sim 打下了扎实的几何与工程基础。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
      ],
      nextSlug: 'dice',
      nextLabel: '机械臂自主骰子感知与高速堆叠系统',
    },
    dice: {
      eyebrow: '精选工作 / 04 · 端到端机械臂课程项目',
      title: '机械臂自主骰子感知与高速堆叠系统',
      organization: '上海交通大学 · 《智能感知系统设计与实践》（100 / 100 · 全班 1 / 38）',
      date: '2026 / 03 — 2026 / 05',
      lead: '通过亚毫米级相机-机械臂标定补偿与高密度 OpenCV 感知，驱动四自由度吸盘臂在 26 秒内自主连叠 6 枚骰子。',
      summary:
        '独立搭建 OpenMV 采集、PC 端 OpenCV 识别定位与 4-DOF 吸盘机械臂控制的完整闭环。1.7 cm 见方的小骰子连续叠 6 层对累计误差极为敏感——通过棋盘格去畸变、438 点对半自动采集的“单应性 + 二次残差补偿”以及确定性安全路径规划，拿下课程满分与全班最快速度。',
      tags: ['相机标定与畸变校正', 'OpenCV / OpenMV', 'Homography + 二次残差', '4-DOF 吸盘臂', '3D IK 可视化'],
      facts: [
        ['课程评测', '100 / 100 满分 · 全班 38 人第 1 名'],
        ['堆叠速度', '26 秒稳定自主连叠 6 枚骰子'],
        ['标定精度', '平均误差 0.740 mm · RMSE 0.970 mm · P95 1.725 mm'],
        ['高密识别', '单帧视野稳定处理 27 枚密集骰子'],
      ],
      pipeline: ['棋盘格内参去畸变', '单帧 27 枚骰子分割识别', '438 点对单应性 + 二次残差', '串口 4-DOF 吸盘闭环堆叠'],
      sections: [
        {
          label: '01 / 畸变校正与高密度骰子感知',
          title: '以确定性传统视觉实现毫秒级精准检测。',
          body: '先用棋盘格标定消除画面边缘广角拉伸，再通过亮色骰体分割与连通域/颜色掩码同步提取骰子点数与易吸质心，单帧最多稳定识别 27 枚密集摆放骰子。',
          takeaway: '无需黑盒大模型即可在复杂桌面光照下稳定输出亚像素中心。',
        },
        {
          label: '02 / 438 组半自动像素-世界标定补偿',
          title: '把非线性映射误差压低至 0.740 mm。',
          body: '编写机械臂协同的半自动标定采集脚本，共收集 418 组半自动 + 20 组手工点对；横向对比拟合模型后采用 Homography + 二次残差补偿，验证集平均定位误差降至 0.740 mm。',
          takeaway: '彻底解决 1.5–2 mm 累计偏移导致 6 层骰子塔释放瞬间倾倒的难题。',
        },
        {
          label: '03 / 硬件闭环与离机可复现工程交付',
          title: '感知、YAML 路径规划与串口控制清晰解耦。',
          body: 'OpenMV 串口触发拍图 → PC 端 OpenCV 定位映射 → YAML 生成安全抬升与落放轨迹 → 串口驱动吸盘执行；同时沉淀离机复现命令与验证 Notebook，不连硬件即可跑通全套坐标转换测试。',
          takeaway: '现场验收 26 秒连叠 6 枚，创全班 38 人最快纪录。',
        },
        {
          label: '04 / 在线 3D 逆运动学（IK）可视化工具',
          title: '把抽象关节角求解变成直观交互工具。',
          body: '在前期运动学作业中独立开发在线 3D 逆运动学可视化工具，实时呈现任意目标位姿对应的机械臂关节构型；课程报告被任课老师选作下一届参考范例。',
          takeaway: '养成了调试三维几何与运动学时先做可视化诊断面板的习惯。',
        },
      ],
      takeaway:
        '这个纯物理闭环项目没有任何大模型光环，却最直接地锤炼了我对镜头畸变、机械间隙与标定残差耦合误差的真机直觉。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
      ],
      nextSlug: 'kuhn',
      nextLabel: '不完全信息博弈求解：自博弈 RL vs. CFR',
    },
    kuhn: {
      eyebrow: '精选工作 / 05 · 序贯决策与博弈均衡研究',
      title: '不完全信息博弈求解：自博弈 RL vs. CFR',
      organization: '独立研究 · 博弈论与强化学习',
      date: '2025 / 11 — 2025 / 12',
      lead: '在手写 Kuhn Poker 平台上剖析朴素自博弈 RL 的策略振荡机理，并与 OpenSpiel 中的反事实遗憾最小化（CFR / CFR+）对比收敛性。',
      summary:
        '使用 PyTorch 构建极简不完全信息博弈实验台，通过精确最佳响应可剥削度（Exploitability）揭示朴素自博弈策略梯度在非平稳博弈中循环振荡而非收敛至纳什均衡的本质原因，并以 OpenSpiel 的 CFR / CFR+ 作为博弈论基准进行定量对照。',
      tags: ['自博弈 REINFORCE', 'CFR / CFR+', 'OpenSpiel', '可剥削度分析', 'PyTorch'],
      facts: [
        ['实验环境', '自研 PyTorch Kuhn Poker + OpenSpiel'],
        ['诊断对象', '朴素自博弈策略梯度（REINFORCE）'],
        ['博弈论基准', '反事实遗憾最小化（CFR / CFR+）'],
        ['核心度量', '精确最佳响应 Exploitability 衰减曲线'],
      ],
      pipeline: ['信息集编码', 'PyTorch 自博弈 REINFORCE', 'OpenSpiel CFR / CFR+', '精确可剥削度对照'],
      sections: [
        {
          label: '01 / 可解析的不完全信息博弈试验台',
          title: '剥离环境干扰，直击非平稳优化核心。',
          body: '从零实现 Kuhn Poker 信息集状态机与精确最佳响应可剥削度计算，让训练过程中的策略循环无需借助猜测即可被准确量化。',
          takeaway: '精确可剥削度直接揭示了自博弈胜率曲线背后的隐性不收敛。',
        },
        {
          label: '02 / 剖析自博弈策略梯度振荡',
          title: '追踪末代策略如何在混合纳什均衡附近反复绕圈。',
          body: '逐信息集记录诈唬与跟注概率演化，直观展示朴素 REINFORCE 对对手最新策略过度响应、导致可剥削度周期性回弹的机理。',
          takeaway: '将实证训练不稳定与博弈论平均策略收敛定理建立起清晰联系。',
        },
        {
          label: '03 / OpenSpiel CFR 与 CFR+ 定量对照',
          title: '对比遗憾最小化家族的稳健收敛轨迹。',
          body: '在统一口径下复现表格型 CFR 与 CFR+，展示其平滑衰减至纳什均衡族的曲线，与高方差自博弈 RL 形成鲜明对照。',
          takeaway: '加深了对多智能体遗憾最小化与平均策略优势的理解。',
        },
        {
          label: '04 / 对具身评测方法论的延伸启发',
          title: '绝不把温和代理指标误认为最坏情况下的稳健性。',
          body: '用精确最佳响应检验策略的训练经历，直接塑造了我后来在机器人评测中的习惯——主动构造对抗扰动与分布外压力题，而非停留在标称均值。',
          takeaway: '把理论决策分析的严谨性延续到了机器人系统工程中。',
        },
      ],
      takeaway:
        '一段短而扎实的基础理论探究，深刻塑造了我此后看待非平稳训练、最坏情况鲁棒性与评测严谨性的方式。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
      ],
      nextSlug: 'scout',
      nextLabel: 'Hackathon Radar Scout',
    },
    scout: {
      eyebrow: '精选工作 / 06 · 免费 Agent 技能与开源工具',
      title: 'Hackathon Radar Scout',
      organization: '独立开发 · Agensi Agent 技能与双语全球赛事知识库',
      date: '2026 / 12 — 至今',
      lead: '为开发者与 AI 智能体打造的免费黑客松检索技能，结合离线结构化赛事库与实时官方页核查，自动标出截止日期、资格限制与差旅补助细则。',
      summary:
        '源于自己准备 48 小时硬件黑客松时反复翻查主办方 FAQ 的真实痛点：报名截止日与「仅决赛选手报销机票」等关键条款往往藏在角落。Scout 借助用户自己的智能体搜索能力实时核验官方公告，并沉淀出带自动化 CI 校验的中英双语硬件/软件赛事库。',
      tags: ['Agensi Agent 技能', 'Schema 校验 JSON', '中英双语', '自动化 CI'],
      facts: [
        ['发布形式', 'Agensi 免费技能 + GitHub Pages 双语检索站'],
        ['覆盖范围', '33+ 全球硬件、机器人、XR 与 AI 黑客松'],
        ['核查纪律', '强制附带官方来源 URL、核查日期与差旅细则提醒'],
        ['语言支持', '完整支持 English / 简体中文交互与展示'],
      ],
      pipeline: ['自然语言需求', '离线 Schema 赛事库', '官方公告实时核查', '带日期的资格与补助简报'],
      sections: [
        {
          label: '01 / 来自真实参赛痛点',
          title: '把藏在 FAQ 角落的资格与机票条款放到台前。',
          body: '跨国参加硬件或 XR 黑客松时，经常临近提交才发现差旅补助仅限决赛队伍或按地区封顶。Scout 将这些易错限制转化为一等结构化输出。',
          takeaway: '用一份可追溯来源的核查表替代数小时手工翻页。',
        },
        {
          label: '02 / Agent 原生技能设计',
          title: '零锁定复用用户自带智能体搜索并施加确定性核验护栏。',
          body: '作为免费技能发布于 Agensi，兼容主流 AI Agent：先读取离线结构化目录缩小范围，再实时检索主办方最新公告，返回明确核查日期与官方链接。',
          takeaway: '轻量、透明，同时服务人类参赛者与自动化 Agent。',
        },
        {
          label: '03 / 硬件与软件双开源知识库',
          title: '通过自动化 CI 维持结构化数据质量。',
          body: '分别维护 Hardware/XR 与 Software/AI 两个开源仓库及双语可搜索前端页面，配套 JSON Schema 校验保证社区贡献机器可读。',
          takeaway: '把一次性的信息整理沉淀为可持续演进的公共设施。',
        },
        {
          label: '04 / 典型交互示例',
          title: '“我在中国读大学。哪些 XR 黑客松可以报销机票？最晚哪天报名？”',
          body: 'Scout 自动拆解在读学生资格、地区与签证条件、差旅报销门槛与截止时间，输出带官方链接的清晰对照。',
          takeaway: '献给同样热爱 48 小时从零做出会动原型的黑客松社区。',
        },
      ],
      takeaway:
        '一个把结构化知识 Schema 与 Agent 实时检索结合的小而美作品，也是我喜欢快速把想法做成可用产品的写照。',
      links: [
        { label: '在 Agensi 免费使用', url: 'https://www.agensi.io/skills/hackathon-radar-scout' },
        { label: '硬件与 XR 赛事雷达', url: 'https://alexdrives.github.io/hardware-hackathon-radar/' },
        { label: '软件与 AI 赛事雷达', url: 'https://github.com/AlexDrives/software-ai-hackathon-radar' },
      ],
      nextSlug: 'clean2clutter',
      nextLabel: 'From Clean Demos to Cluttered Scenes (CCC 2027)',
    },
  },
}

export const getProjectDetail = (language, slug) =>
  projectDetails[language]?.[slug] || projectDetails.en[slug] || null
