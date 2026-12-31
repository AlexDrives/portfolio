export const projectDetails = {
  en: {
    clean2clutter: {
      eyebrow: 'Selected Work / 01 · CCC 2027 (Under Review)',
      title: 'From Clean Demos to Cluttered Scenes',
      organization: 'Team fbfyfbf · RoboTwin 2.0 Bimanual VLA',
      date: 'Dec 2026',
      lead: 'Auditing clean-only transfer of a 6B bimanual VLA across 8,000 RoboTwin 2.0 rollouts.',
      tags: ['RoboTwin 2.0', 'LingBot-VLA 6B', 'Flow Matching', 'Paired Audit'],
      facts: [
        ['Official Retest', '82.22% C2C / 57.26% C2R'],
        ['Local Calibration', '8,000 Rollouts (83.0% / 58.7%)'],
        ['Stage-2 Gain', '+7.21 pp Scene-Locked C2R'],
        ['Bias Exposed', '+6.73 pp 10-Ep · 47.2% Seed Drift'],
      ],
      pipeline: ['2,500 Clean Demos', 'Clean Stats + SHA-256 Gate', 'Phase-Preserving Fourier Aug', '8,000-Rollout Paired Audit'],
      sections: [
        {
          label: '01 / Hash-Gated Statistics',
          title: 'Fixing silent action-quantile shift.',
          body: 'Mixed clean/randomized stats shifted quantiles by 0.20–0.29 rad and collapsed performance; recomputed clean-only stats with mandatory SHA-256 verification.',
        },
        {
          label: '02 / Fourier Augmentation',
          title: 'Clutter robustness under strict rules.',
          body: 'Combined phase-preserving Fourier amplitude modulation, 40% wrist dropout, uniform 50-task sampling, and static-frame down-weighting (0.3).',
        },
        {
          label: '03 / Evaluation Auditing',
          title: 'Exposing short-window selection bias.',
          body: '8,000 rollouts revealed +6.73 pp bias in 10-episode C2R windows and 47.2% seed mismatch—replaced with exact (setting, task, seed) paired tests.',
        },
        {
          label: '04 / 100× Data Throughput',
          title: 'LeRobot v3 on ROCm & Slurm.',
          body: 'Converted Parquet PNGs to LeRobot v3 video (3.5s → 0.03s/sample) and fixed a StatefulDataLoader resume-replay bug.',
        },
      ],
      takeaway:
        'Embodied AI progress depends as much on data invariants and paired evaluation discipline as on model scale.',
      links: [
        { label: 'Project Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: 'Paper PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
        { label: 'Code & Audits', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
      ],
      nextSlug: 'lingbot',
      nextLabel: 'Ant LingBot Embodied AI Challenge',
    },
    lingbot: {
      eyebrow: 'Selected Work / 02 · National Robotics Challenge',
      title: 'Ant LingBot Embodied AI Challenge',
      organization: 'Team fbfyfbf (5 Undergrads) · Sim & 48h Real-Robot Finals',
      date: 'Sep — Nov 2026',
      lead: '6th / 1,855 in simulation prelims and Finals Excellence Award in a 48-hour AgileX Cobot Magic dual-arm hackathon.',
      tags: ['LingBot-VLA 6B', 'Cobot Magic', '200 Hz DAgger', 'Async RTC'],
      facts: [
        ['Prelim Rank', '6th / 1,855 Teams (69.74 Avg)'],
        ['48h Hardware Data', '646 Teleop + DAgger Demos'],
        ['Finals Peak', '53.05 Best · Excellence Award'],
        ['Grasp CNN', '205k Params · 1.7 ms · 99.8% Acc'],
      ],
      pipeline: ['200 Hz Zero-Jerk DAgger', 'YOLO v13 Box Prompts', '16 GB Async RTC + SG Filter', 'DeepSeek System-2 + Grasp CNN'],
      sections: [
        {
          label: '01 / Zero-Jerk DAgger',
          title: 'Safe intervention at 200 Hz.',
          body: 'Led 48h teleop gathering 646 demos; monitored 200 Hz streams for 0.22s takeover detection, eliminating 7.19 rad/s arm whip.',
        },
        {
          label: '02 / YOLO v13 Box Prompts',
          title: 'Pixel-aligned multi-task grounding.',
          body: 'Audited 13 YOLO iterations drawing white target boxes and orange destination boxes identically across training and hardware inference.',
        },
        {
          label: '03 / 16 GB Async RTC',
          title: 'Fluid motion without chunk stalls.',
          body: 'Paired async Real-Time Chunking (removing 0.4s pauses) with Savitzky-Golay + hysteresis filtering, cutting gripper chatter from 600+ to 0–5.',
        },
        {
          label: '04 / Round-3 Post-Mortem',
          title: 'Why more data dipped 53.05 → 51.25.',
          body: 'Late-night slow demos (10.3s → 17–21s) got amplified by uncapped recency weights (7.3% from 3 clips), while an overly strict grasp CNN deadlocked after misses.',
        },
      ],
      takeaway:
        'Shipping a 6B VLA onto real hardware in 48 hours proved data distribution hygiene and fault-tolerant System-2/1 boundaries matter as much as model weights.',
      links: [
        { label: 'Project Page', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: 'Team Repo', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
      ],
      nextSlug: 'rna',
      nextLabel: 'RNA 3D Structure Reconstruction',
    },
    rna: {
      eyebrow: 'Selected Work / 03 · 3D Geometric Deep Learning',
      title: 'RNA 3D Structure Reconstruction',
      organization: 'Research Assistant · SE(3)-Equivariant Representation',
      date: 'Oct 2025 — Jan 2026',
      lead: 'Extending protein SE(3)-equivariant GCP-VQVAE to standalone RNA 3D backbone tokenization and reconstruction.',
      tags: ['SE(3) Equivariance', 'GCP-VQVAE', 'AF2 IPA', 'RNA FAPE'],
      facts: [
        ['Homology Split', 'RNAsolo ≤ 3.0 Å · cd-hit c80'],
        ['Stage-3 MAE', '2.10 Å → 1.08 Å'],
        ['TM-score / GDT', '0.79 TM · 0.90 GDT-TS'],
        ['Memory Target', 'Chunked FAPE on 1× 24 GB GPU'],
      ],
      pipeline: ['RNAsolo → cd-hit (c80)', 'C4′-C1′-N Frame + 6 Dihedrals', 'VQ Tokens + AF2 IPA Decoder', 'Chunked FAPE Supervision'],
      sections: [
        {
          label: '01 / Leakage-Free Pipeline',
          title: 'Homology-controlled HDF5 curation.',
          body: 'Clustered non-redundant RNAsolo structures with cd-hit-est (0.80) before train/val/test splitting, preserving missing-coordinate masks.',
        },
        {
          label: '02 / RNA Geometric Features',
          title: 'Six backbone torsions & rigid templates.',
          body: 'Built nucleotide one-hot, purine/pyrimidine cues, α–ζ dihedral sin/cos encodings, and a dynamically estimated C4′-C1′-N frame.',
        },
        {
          label: '03 / Pair-Free IPA + FAPE',
          title: 'Fitting iterative decoding on 24 GB.',
          body: 'Replaced decoder with a pair-free AlphaFold2 IPA module trained under memory-chunked backbone FAPE and intermediate trajectory losses.',
        },
        {
          label: '04 / Honest Boundary',
          title: 'Where rigid frames meet RNA flexibility.',
          body: 'Training converged cleanly (1.08 Å / 0.79 TM), while validation lagged proteins—reflecting RNA conformational polymorphism and motivating generative priors.',
        },
      ],
      takeaway:
        'My foundational dive into SE(3) geometry and scientific data pipelines—directly powering my later 3D robotics and Real2Sim work.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
      ],
      nextSlug: 'dice',
      nextLabel: 'Autonomous Robotic Dice Stacking',
    },
    dice: {
      eyebrow: 'Selected Work / 04 · End-to-End Robotics Course Project',
      title: 'Autonomous Robotic Dice Stacking',
      organization: 'SJTU Intelligent Perception Systems · 100 / 100 (#1 / 38)',
      date: 'Mar — May 2026',
      lead: '0.740 mm camera-to-arm calibration and dense OpenCV vision driving a 4-DOF suction arm to stack 6 dice in 26 seconds.',
      tags: ['OpenCV / OpenMV', 'Calibration', 'Homography + Residual', '4-DOF Arm'],
      facts: [
        ['Course Score', '100 / 100 · Fastest (#1 / 38)'],
        ['Stacking Speed', '6 Dice Autonomously in 26s'],
        ['Mean Error', '0.740 mm (0.970 mm RMSE)'],
        ['Single View', 'Up to 27 Dense Dice Detected'],
      ],
      pipeline: ['Checkerboard Undistort', '27-Dice OpenCV Vision', '438-Pair Residual Calibration', '4-DOF Suction Execution'],
      sections: [
        {
          label: '01 / Classical Vision',
          title: 'Fast, deterministic 27-dice detection.',
          body: 'Removed wide-angle lens distortion via checkerboard calibration and segmented densely clustered dice centroids and pip counts in one view.',
        },
        {
          label: '02 / 438-Pair Calibration',
          title: 'Sub-millimeter nonlinear compensation.',
          body: 'Collected 418 semi-auto + 20 manual pixel-to-world pairs; Homography + quadratic residual compensation cut validation error to 0.740 mm.',
        },
        {
          label: '03 / Hardware Loop',
          title: 'Offline-verifiable motion stack.',
          body: 'Serial OpenMV capture → PC detection → YAML safe waypoints → suction actuation, backed by offline replay notebooks.',
        },
        {
          label: '04 / 3D IK Visualizer',
          title: 'Selected as next-cohort reference.',
          body: 'Built an interactive online 3D inverse-kinematics visualizer for joint inspection; report was chosen as the course exemplar.',
        },
      ],
      takeaway:
        'A pure classical perception-calibration-control system that sharpened my physical intuition for distortion, backlash, and millimeter tolerances.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
      ],
      nextSlug: 'kuhn',
      nextLabel: 'Game Solving: Self-Play RL vs. CFR',
    },
    kuhn: {
      eyebrow: 'Selected Work / 05 · Sequential Decision Study',
      title: 'Game Solving: Self-Play RL vs. CFR',
      organization: 'Independent Study · Game Theory & RL',
      date: 'Nov — Dec 2025',
      lead: 'Diagnosing policy oscillation in self-play REINFORCE against exact Nash exploitability decay of CFR / CFR+.',
      tags: ['Self-Play RL', 'CFR / CFR+', 'OpenSpiel', 'Exploitability'],
      facts: [
        ['Testbed', 'PyTorch Kuhn Poker + OpenSpiel'],
        ['Baseline', 'On-Policy Self-Play REINFORCE'],
        ['Benchmark', 'Tabular CFR & CFR+'],
        ['Metric', 'Exact Best-Response Exploitability'],
      ],
      pipeline: ['Info-Set Encoding', 'PyTorch REINFORCE', 'OpenSpiel CFR / CFR+', 'Exact Exploitability'],
      sections: [
        {
          label: '01 / Minimal Testbed',
          title: 'Exact exploitability over proxy win rates.',
          body: 'Built Kuhn Poker from scratch with exact best-response evaluation to expose cyclic behavior hidden by self-play rewards.',
        },
        {
          label: '02 / RL Oscillation',
          title: 'Why last-iterate gradients cycle.',
          body: 'Tracked per-information-set bluffing and calling rates showing naive REINFORCE chasing the opponent’s latest iterate.',
        },
        {
          label: '03 / CFR / CFR+ Reference',
          title: 'Smooth regret-minimizing convergence.',
          body: 'Benchmarked OpenSpiel CFR and CFR+ on the exact same exploitability metric to contrast average-strategy stability.',
        },
        {
          label: '04 / Robotics Carryover',
          title: 'Stress-test worst-case behavior.',
          body: 'Directly shaped how I evaluate robot policies—auditing adversarial and out-of-distribution edge cases rather than nominal means.',
        },
      ],
      takeaway:
        'A focused study that permanently raised my bar for worst-case auditing under non-stationarity.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
      ],
      nextSlug: 'scout',
      nextLabel: 'Hackathon Radar Scout',
    },
    scout: {
      eyebrow: 'Selected Work / 06 · Free Agent Skill',
      title: 'Hackathon Radar Scout',
      organization: 'Creator · Agensi Skill & Bilingual Open Catalogs',
      date: 'Dec 2026 — Present',
      lead: 'An agent skill and schema-verified radar that checks hackathon deadlines, student eligibility, and fine-print travel grants.',
      tags: ['Agensi Skill', 'Schema JSON', 'Bilingual EN / 中文', 'CI Verified'],
      facts: [
        ['Platform', 'Free on Agensi + GitHub Pages'],
        ['Coverage', '33+ Hardware, XR & AI Events'],
        ['Guardrail', 'Dated Sources + Travel Caveats'],
        ['Languages', 'English & Simplified Chinese'],
      ],
      pipeline: ['Natural-Language Query', 'Offline Schema Catalogs', 'Live Organizer Check', 'Dated Grant Brief'],
      sections: [
        {
          label: '01 / Maker Pain Point',
          title: 'Surfacing hidden travel-grant caveats.',
          body: 'Flags critical fine print—like finalist-only flight reimbursements or regional caps—before students miss deadlines.',
        },
        {
          label: '02 / Agent-Native Design',
          title: 'Zero lock-in live verification.',
          body: 'Combines fast offline catalogs with the user’s own AI agent search to verify organizer pages and attach check dates.',
        },
        {
          label: '03 / Dual Open Catalogs',
          title: 'Hardware/XR & Software/AI repos.',
          body: 'Maintains two bilingual, schema-checked JSON repositories with automated CI validation and searchable web UIs.',
        },
        {
          label: '04 / Live Prompt',
          title: '“Find XR hackathons open to students in China with flight grants.”',
          body: 'Returns eligibility, reimbursement conditions, official URLs, and upcoming deadlines in one scannable brief.',
        },
      ],
      takeaway:
        'A fast, practical artifact pairing structured JSON schemas with agentic web verification.',
      links: [
        { label: 'Try Free on Agensi', url: 'https://www.agensi.io/skills/hackathon-radar-scout' },
        { label: 'Hardware Radar', url: 'https://alexdrives.github.io/hardware-hackathon-radar/' },
        { label: 'Software Radar', url: 'https://github.com/AlexDrives/software-ai-hackathon-radar' },
      ],
      nextSlug: 'clean2clutter',
      nextLabel: 'From Clean Demos to Cluttered Scenes',
    },
  },
  zh: {
    clean2clutter: {
      eyebrow: '精选工作 / 01 · CCC 2027 在投论文',
      title: 'From Clean Demos to Cluttered Scenes',
      organization: 'Team fbfyfbf · RoboTwin 2.0 双臂 VLA',
      date: '2026 / 12',
      lead: '在 8,000 条 RoboTwin 2.0 轨迹上系统审计 6B 双臂 VLA 从干净演示向杂乱场景的迁移。',
      tags: ['RoboTwin 2.0', 'LingBot-VLA 6B', 'Flow Matching', '配对审计'],
      facts: [
        ['官方复测', '82.22% C2C / 57.26% C2R'],
        ['本地校准', '8,000 轨迹（83.0% / 58.7%）'],
        ['Stage-2 增益', '+7.21 pp 同场景配对'],
        ['偏差发现', '+6.73 pp 短窗 · 47.2% 种子错配'],
      ],
      pipeline: ['2,500 条干净示范', 'Clean 统计量 + SHA-256', '保相傅里叶频域增广', '8,000 轨迹配对审计'],
      sections: [
        {
          label: '01 / 统计量哈希门控',
          title: '消除训推分位数静默漂移。',
          body: '定位混用统计量导致的 0.20–0.29 rad 偏移；重构 clean-only 统计量并在评测入口强制 SHA-256 校验。',
        },
        {
          label: '02 / 保相傅里叶增广',
          title: '合规规则下提升杂乱泛化。',
          body: '结合单图保相幅值调制、40% 腕部 dropout、50 任务均匀采样与静止帧降权（0.3）。',
        },
        {
          label: '03 / 评测偏差审计',
          title: '揭示短窗均值筛选失真。',
          body: '8,000 条轨迹证实 10 局短窗存在 +6.73 pp 偏高与 47.2% 种子错配，改为精确同场景配对检验。',
        },
        {
          label: '04 / 百倍数据吞吐',
          title: 'ROCm 与 Slurm 集群工程。',
          body: '将 Parquet 转为 LeRobot v3 视频（3.5s → 0.03s/样本），修复 StatefulDataLoader 续训重放 bug。',
        },
      ],
      takeaway:
        '具身大模型的真实进展，同样取决于数据不变量与配对评测统计学纪律。',
      links: [
        { label: '论文主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: '论文 PDF', url: 'https://alexdrives.github.io/robotwin-clean2clutter/paper/main_control_8p_noauthor.pdf' },
        { label: '开源代码', url: 'https://github.com/AlexDrives/robotwin-clean2clutter' },
      ],
      nextSlug: 'lingbot',
      nextLabel: '蚂蚁灵波具身大模型挑战赛',
    },
    lingbot: {
      eyebrow: '精选工作 / 02 · 全国具身竞赛',
      title: '蚂蚁灵波具身大模型挑战赛',
      organization: 'Team fbfyfbf（5 名本科生） · 仿真初赛与 48h 真机决赛',
      date: '2026 / 09 — 2026 / 11',
      lead: 'RoboTwin 初赛第 6 / 1,855 队；48 小时松灵双臂真机黑客松获决赛优胜奖。',
      tags: ['LingBot-VLA 6B', '松灵双臂', '200 Hz DAgger', '异步 RTC'],
      facts: [
        ['初赛排名', '第 6 / 1,855 队（均值 69.74）'],
        ['48h 数采', '646 条真机遥操 + DAgger'],
        ['决赛最佳', '53.05 · 决赛优胜奖'],
        ['抓取 CNN', '20.5 万参数 · 1.7 ms · 99.8%'],
      ],
      pipeline: ['200 Hz 零跳变 DAgger', 'YOLO v13 视觉框提示', '16 GB 异步 RTC + 平滑', 'DeepSeek 调度 + 抓取 CNN'],
      sections: [
        {
          label: '01 / 零跳变 DAgger',
          title: '200 Hz 安全接管与流式采数。',
          body: '主导 48h 现场遥操采 646 条示范；监控 200 Hz 流实现 0.22s 自动接管检测，消除 7.19 rad/s 猛甩。',
        },
        {
          label: '02 / YOLO v13 框提示',
          title: '训推逐像素对齐的视觉锚定。',
          body: '人工核验迭代 13 版 YOLO，在目标画白框、目的地画橙框，支撑任务一、二未知布局近满分。',
        },
        {
          label: '03 / 16 GB 异步 RTC',
          title: '消除块间停顿与夹爪抖动。',
          body: '落地异步 Real-Time Chunking 消除 0.4s 停顿；Savitzky-Golay + 滞回滤波将抖动从 600+ 压至 0–5 次。',
        },
        {
          label: '04 / 第三轮掉分复盘',
          title: '为何数据更多反而 53.05 → 51.25？',
          body: '熬夜慢示范（10.3s → 17–21s）被无封顶新旧加权放大（3 条占 7.3%）；过于严苛的抓取 CNN 导致抓空死锁。',
        },
      ],
      takeaway:
        '48 小时真机闭环证明：数据分布卫生与容错的 System-2/1 边界，和模型权重同样关键。',
      links: [
        { label: '项目主页', url: 'https://alexdrives.github.io/robotwin-clean2clutter/' },
        { label: '团队仓库', url: 'https://github.com/AlexDrives/lingbot-competiton-fbfyfbf' },
      ],
      nextSlug: 'rna',
      nextLabel: 'RNA 三维结构离散表征与重建',
    },
    rna: {
      eyebrow: '精选工作 / 03 · 三维几何深度学习科研',
      title: 'RNA 三维结构离散表征与重建',
      organization: '科研助理 · SE(3) 等变几何表征',
      date: '2025 / 10 — 2026 / 01',
      lead: '将蛋白 SE(3) 等变 GCP-VQVAE 扩展至独立 RNA 三维主链离散化与重建。',
      tags: ['SE(3) 等变', 'GCP-VQVAE', 'AF2 IPA', 'RNA FAPE'],
      facts: [
        ['同源控制', 'RNAsolo ≤ 3.0 Å · cd-hit c80'],
        ['Stage-3 MAE', '2.10 Å → 1.08 Å'],
        ['结构相似度', '0.79 TM-score · 0.90 GDT-TS'],
        ['显存适配', '分块 FAPE 跑通单卡 24 GB'],
      ],
      pipeline: ['RNAsolo → cd-hit (c80)', 'C4′-C1′-N 刚体帧 + 6 二面角', '离散码本 + AF2 IPA', '分块 FAPE 轨迹监督'],
      sections: [
        {
          label: '01 / 防泄漏数据管线',
          title: '先做序列同源隔离，再谈重建。',
          body: '用 cd-hit-est（0.80）严格划分 RNAsolo 非冗余代表集并导出带缺失掩码的 HDF5。',
        },
        {
          label: '02 / RNA 几何特征',
          title: '六个柔性主链二面角与刚体模板。',
          body: '引入碱基编码、α–ζ 六主链二面角正余弦与训练集动态统计的 C4′-C1′-N 刚体模板。',
        },
        {
          label: '03 / 无 Pair IPA + FAPE',
          title: '单卡 24 GB 稳定迭代解码。',
          body: '构建离散码本驱动的 AlphaFold2 风格 IPA 解码器，辅以分块主干 FAPE 与中间轨迹监督。',
        },
        {
          label: '04 / 泛化边界反思',
          title: '直面刚体近似在柔性 RNA 上的极限。',
          body: '训练集收敛良好（1.08 Å / 0.79 TM），验证集弱于蛋白基线——印证高柔性结构对生成式先验的需求。',
        },
      ],
      takeaway:
        '我系统掌握 SE(3) 几何深度学习与科学数据管线的起点，直接服务了后续三维机器人研究。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/RNA-GCP-VQVAE' },
      ],
      nextSlug: 'dice',
      nextLabel: '机械臂自主骰子感知与堆叠',
    },
    dice: {
      eyebrow: '精选工作 / 04 · 端到端机械臂课程项目',
      title: '机械臂自主骰子感知与堆叠',
      organization: '上海交通大学 · 满分 100 / 100（全班 1 / 38）',
      date: '2026 / 03 — 2026 / 05',
      lead: '0.740 mm 相机-机械臂标定补偿与高密 OpenCV 感知，驱动 4-DOF 吸盘臂 26 秒连叠 6 枚骰子。',
      tags: ['OpenCV / OpenMV', '残差标定', '4-DOF 吸盘臂', '3D IK 工具'],
      facts: [
        ['课程成绩', '100 / 100 · 全班最快（1 / 38）'],
        ['堆叠速度', '26 秒自主连叠 6 枚骰子'],
        ['定位精度', '均值 0.740 mm（RMSE 0.970 mm）'],
        ['单帧识别', '支持 27 枚密集骰子'],
      ],
      pipeline: ['棋盘格内参去畸变', '27 枚高密 OpenCV 识别', '438 点对二次残差标定', '串口 4-DOF 吸盘堆叠'],
      sections: [
        {
          label: '01 / 传统视觉感知',
          title: '毫秒级、确定性的高密度识别。',
          body: '棋盘格去畸变消除边缘拉伸，连通域与掩码同步提取单帧最多 27 枚骰子的点数与抓吸中心。',
        },
        {
          label: '02 / 438 点对标定',
          title: '把非线性映射误差压到 0.740 mm。',
          body: '自写半自动采集脚本收集 438 组像素-世界点对，Homography + 二次残差显著消除 6 层塔倾倒。',
        },
        {
          label: '03 / 离机可复现闭环',
          title: '清晰解耦感知、规划与串口执行。',
          body: 'OpenMV 串口触发 → PC 检测映射 → YAML 安全路径 → 吸盘动作，并附完整离机测试 Notebook。',
        },
        {
          label: '04 / 在线 3D IK 工具',
          title: '入选下届课程参考范例。',
          body: '独立编写在线三维逆运动学可视化工具直观排查关节构型，前期报告获老师选为下届范例。',
        },
      ],
      takeaway:
        '不靠大模型，却最直接地锤炼了我对镜头畸变、机械间隙与亚毫米标定残差的真机直觉。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/Dice-detection-and-auto-stacking-with-OpenMV-and-OpenCV' },
      ],
      nextSlug: 'kuhn',
      nextLabel: '不完全信息博弈：RL vs. CFR',
    },
    kuhn: {
      eyebrow: '精选工作 / 05 · 序贯决策研究',
      title: '不完全信息博弈：RL vs. CFR',
      organization: '独立研究 · 博弈论与强化学习',
      date: '2025 / 11 — 2025 / 12',
      lead: '在 Kuhn Poker 上剖析自博弈 REINFORCE 策略振荡，并以精确可剥削度对照 CFR / CFR+。',
      tags: ['自博弈 RL', 'CFR / CFR+', 'OpenSpiel', '可剥削度'],
      facts: [
        ['试验台', 'PyTorch Kuhn Poker + OpenSpiel'],
        ['诊断对象', '朴素自博弈 REINFORCE'],
        ['理论基准', '表格型 CFR 与 CFR+'],
        ['核心指标', '精确最佳响应 Exploitability'],
      ],
      pipeline: ['信息集状态编码', 'PyTorch 自博弈 RL', 'OpenSpiel CFR / CFR+', '精确可剥削度对照'],
      sections: [
        {
          label: '01 / 极简试验台',
          title: '用精确可剥削度替代胜率幻觉。',
          body: '从零实现 Kuhn Poker 信息集与精确最佳响应计算，直观暴露自博弈隐藏的策略循环。',
        },
        {
          label: '02 / 策略梯度振荡',
          title: '末代策略绕着混合均衡兜圈。',
          body: '追踪各信息集诈唬与跟注概率，展示朴素 REINFORCE 对对手最新策略过度响应的周期性回弹。',
        },
        {
          label: '03 / CFR 基准对照',
          title: '遗憾最小化的平滑收敛。',
          body: '同口径对比 OpenSpiel CFR / CFR+，凸显平均策略在非平稳多智能体博弈中的收敛优势。',
        },
        {
          label: '04 / 延续至机器人评测',
          title: '坚持用最坏情况检验系统。',
          body: '这一研究直接影响了我后来做机器人评测的方式——主动构造对抗扰动，而非迷信标称均值。',
        },
      ],
      takeaway:
        '一段短而扎实的理论探究，让我从此更重视非平稳优化与最坏情况鲁棒性审计。',
      links: [
        { label: 'GitHub 开源仓库', url: 'https://github.com/AlexDrives/kuhn_poker-exp' },
      ],
      nextSlug: 'scout',
      nextLabel: 'Hackathon Radar Scout',
    },
    scout: {
      eyebrow: '精选工作 / 06 · 免费 Agent 技能',
      title: 'Hackathon Radar Scout',
      organization: '独立开发 · Agensi 技能与双语开源赛事库',
      date: '2026 / 12 — 至今',
      lead: '为开发者与 AI 智能体打造的免费黑客松检索技能，实时核验截止日期、资格限制与差旅报销条款。',
      tags: ['Agensi 技能', 'Schema JSON', '中英双语', 'CI 校验'],
      facts: [
        ['发布渠道', 'Agensi 免费技能 + GitHub Pages'],
        ['赛事覆盖', '33+ 全球硬件、XR 与 AI 赛事'],
        ['核查护栏', '强制附带核查日期与差旅细则'],
        ['双语支持', 'English / 简体中文'],
      ],
      pipeline: ['自然语言需求', '离线 Schema 赛事库', '官方公告实时核查', '带日期的资格简报'],
      sections: [
        {
          label: '01 / 真实参赛痛点',
          title: '把藏在 FAQ 角落的机票条款放到台前。',
          body: '自动标出「仅决赛选手报销机票」或地区额度封顶等关键限制，省去逐页翻查。',
        },
        {
          label: '02 / Agent 原生架构',
          title: '复用用户自有智能体，零锁定核验。',
          body: '结合离线目录与实时网页搜索，对照主办方最新公告输出带核查日期的结构化摘要。',
        },
        {
          label: '03 / 双语开源知识库',
          title: '硬件/XR 与软件/AI 双仓库维护。',
          body: '提供双语检索站与自动化 JSON Schema CI 校验，方便社区与 AI Agent 共同使用。',
        },
        {
          label: '04 / 典型问法',
          title: '“我在中国读大学，哪些 XR 黑客松报销机票？”',
          body: '一次性汇总学生资格、机票报销门槛、官方链接与最晚报名日期。',
        },
      ],
      takeaway:
        '把结构化知识 Schema 与 Agent 实时检索结合的实用小工具，献给热爱 48 小时造物的社区。',
      links: [
        { label: '在 Agensi 免费使用', url: 'https://www.agensi.io/skills/hackathon-radar-scout' },
        { label: '硬件赛事雷达', url: 'https://alexdrives.github.io/hardware-hackathon-radar/' },
        { label: '软件赛事雷达', url: 'https://github.com/AlexDrives/software-ai-hackathon-radar' },
      ],
      nextSlug: 'clean2clutter',
      nextLabel: 'From Clean Demos to Cluttered Scenes',
    },
  },
}

export const getProjectDetail = (language, slug) =>
  projectDetails[language]?.[slug] || projectDetails.en[slug] || null
