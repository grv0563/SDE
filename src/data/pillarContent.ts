export interface PillarThesisQuestion {
  index: string;
  question: string;
  framing: string;
}

export interface PillarDimension {
  index: string;
  title: string;
  summary: string;
}

export interface PillarCrossLink {
  id: string;
  label: string;
  note: string;
}

export interface PillarEssayContent {
  path: string;
  kicker: string;
  title: string;
  subtitle: string;
  abstract: string;
  essayParagraphs: string[];
  thesisQuestions: PillarThesisQuestion[];
  analyticalDimensions: PillarDimension[];
  theoryNodeLinks: PillarCrossLink[];
  atlasKeywordLinks: PillarCrossLink[];
  childDoorways?: {
    path: string;
    index: string;
    title: string;
    subtitle: string;
  }[];
}

export const PILLAR_ESSAYS: Record<string, PillarEssayContent> = {
  '/disruption-convergence/limits-of-information-processing': {
    path: '/disruption-convergence/limits-of-information-processing',
    kicker: 'Disruption & Convergence · Essay 01',
    title: 'Limits of Information Processing',
    subtitle:
      'Shannon channel bounds, Landauer thermodynamic dissipation, and the physical floor of sensing, memory, and reversible cognition.',
    abstract:
      'Economic intelligence is never disembodied. Every inference step, sensory update, and institutional ledger mutation is governed by physical laws linking entropy, noise, and energy dissipation. As agentic economies scale toward trillions of continuous coordination cycles, Shannon coding limits and Landauer’s thermodynamic bound (kB T ln 2 per erased bit) cease to be textbook curiosities and become binding macroeconomic constraints.',
    essayParagraphs: [
      'Claude Shannon established that any noisy physical channel possesses a finite information capacity beyond which error-free transmission is impossible. In a Self-Driving Economy—where fleets of agents exchange structured telemetry, contracts, and market bids across global fiber and wireless fabrics—latency, bandwidth, and semantic compression dictate the maximum velocity of coherent coordination.',
      'Rolf Landauer deepened that boundary by proving that logically irreversible information erasure inevitably dissipates thermal energy into the environment. Modern silicon inference clusters still operate orders of magnitude above the Landauer floor, yet 24/7 reasoning loops are already colliding with terrestrial power grids and cooling ceilings. Crossing into the next regime demands neuromorphic, analog, and reversible computing primitives modeled closely on biological efficiency.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'How close can synthetic agentic substrates approach the thermodynamic efficiency of the 20-watt biological cortex?',
        framing:
          'Evaluates the gap between irreversible CMOS matrix multiplication and reversible, event-driven neuromorphic architectures.',
      },
      {
        index: '02',
        question:
          'Where does Shannon channel noise turn into institutional epistemic collapse across A2A markets?',
        framing:
          'Investigates how recursive synthetic summaries and lossy compression degrade signal fidelity in automated supply chains.',
      },
      {
        index: '03',
        question:
          'Does the Free Energy Principle unify thermodynamic dissipation with bounded-rational economic decision-making?',
        framing:
          'Connects Karl Friston’s variational free energy minimization to real-world compute budgets and precision-weighted sensing.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Shannon Entropy & Channel Capacity',
        summary:
          'Fundamental upper limits on lossless compression, error-correcting codes, and reliable multi-agent state synchronization under latency.',
      },
      {
        index: '02',
        title: 'Landauer Principle & Thermodynamic Cost',
        summary:
          'Minimum heat dissipation required to reset or overwrite a bit, anchoring token economics directly to physical joules and grid capacity.',
      },
      {
        index: '03',
        title: 'Reversible & Adiabatic Architectures',
        summary:
          'Hardware pathways—photonic, analog, neuromorphic, and thermodynamically reversible logic—designed to decouple cognitive throughput from exponential heat.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'free-energy-principle',
        label: 'Free Energy Principle',
        note: 'Variational surprise minimization & physical self-organization',
      },
      {
        id: 'cybernetics-control',
        label: 'Cybernetics & Control Theory',
        note: 'Ashby’s Law of Requisite Variety & channel regulation',
      },
      {
        id: 'perception',
        label: 'Perception',
        note: 'Sensory filtering and precision-weighted error propagation',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'landauer-thermodynamic-limits',
        label: 'Landauer & Thermodynamic Limits',
        note: 'Layer 1 physical bound on bit erasure',
      },
      {
        id: 'energy-grid-bottlenecks',
        label: 'Energy & Grid Bottlenecks',
        note: 'Utility-scale power constraints on continuous inference',
      },
      {
        id: 'neuromorphic-analog-silicon',
        label: 'Neuromorphic & Analog Silicon',
        note: 'Event-driven low-wattage hardware substrates',
      },
    ],
  },

  '/disruption-convergence/limits-of-computation': {
    path: '/disruption-convergence/limits-of-computation',
    kicker: 'Disruption & Convergence · Essay 02',
    title: 'Limits of Computation',
    subtitle:
      'Computability, complexity classes, Bekenstein and Margolus–Levitin physical ceilings, and the post-Transformer horizon.',
    abstract:
      'Even with abundant energy, not every problem yields to brute-force scaling. Formal computability (Turing and Gödel), asymptotic complexity classes (P, NP, PSPACE, BQP), and relativistic ceilings on information density and state transitions (Bekenstein and Margolus–Levitin bounds) carve out hard frontiers for autonomous intelligence. Understanding these boundaries separates credible AGI architectures from magical thinking.',
    essayParagraphs: [
      'A common error in contemporary AI discourse is conflating statistical scaling curves with unbounded computational omnipotence. NP-hard planning, multi-agent equilibrium selection, and formal verification of open-world software remain computationally intractable in worst-case generality—forcing both biological minds and autonomous enterprises to rely on heuristics, compositional abstractions, and bounded rationality.',
      'Beyond algorithmic complexity lie cosmic physical ceilings: the Margolus–Levitin theorem bounds the maximum rate of orthogonal state transitions per unit of energy, while the Bekenstein bound caps the entropy storable inside a finite spatial volume. Together with empirical walls in quadratic attention and synthetic data collapse, these constraints motivate post-Transformer architectures, test-time verification, and quantum–classical hybrids.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'Which economic coordination problems are fundamentally NP-hard, and how do markets approximate them through distributed agency?',
        framing:
          'Bridges algorithmic game theory and Hayekian price discovery with bounded-rational multi-agent computation.',
      },
      {
        index: '02',
        question:
          'Where do Transformer scaling laws saturate, and what algorithmic primitives succeed dense next-token prediction?',
        framing:
          'Examines state-space models, world models, formal verification loops, and continuous online learning.',
      },
      {
        index: '03',
        question:
          'What practical role will quantum–AI hybrids play within the BQP complexity boundary?',
        framing:
          'Distinguishes genuine quantum advantage in materials and simulation from tasks where classical heuristics dominate.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Computability & Formal Incompleteness',
        summary:
          'Undecidable verification boundaries (halting, Rice’s theorem) that make runtime guardrails and bounded specification indispensable for AI safety.',
      },
      {
        index: '02',
        title: 'Complexity Classes & Bounded Rationality',
        summary:
          'Why combinatorial explosion across multi-agent plans requires hierarchical abstractions, satisficing policies, and tractable approximation.',
      },
      {
        index: '03',
        title: 'Physical Ceilings & Post-Transformer Scaling',
        summary:
          'Bekenstein and Margolus–Levitin physical upper bounds alongside inference economics, wafer-scale chiplets, and orbital compute.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'cognitive-sciences',
        label: 'Cognitive Sciences',
        note: 'Physical symbol systems, connectionism, and computational levels',
      },
      {
        id: 'active-inference',
        label: 'Active Inference',
        note: 'Tractable variational approximations to exact Bayesian planning',
      },
      {
        id: 'intelligence',
        label: 'Intelligence',
        note: 'Generalization efficiency under finite compute and time budgets',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'post-transformer-architectures',
        label: 'Post-Transformer Architectures',
        note: 'Sub-quadratic, neuro-symbolic, and world-model substrates',
      },
      {
        id: 'inference-economics',
        label: 'Inference Economics',
        note: 'Tokens-per-watt unit economics for 24/7 reasoning workloads',
      },
      {
        id: 'quantum-ai-hybrid',
        label: 'Quantum–AI Hybrid',
        note: 'Coupling BQP processors with classical foundation models',
      },
      {
        id: 'formal-verification',
        label: 'Formal Verification',
        note: 'Mathematical proofs constraining autonomous execution risk',
      },
    ],
  },

  '/future-progress': {
    path: '/future-progress',
    kicker: 'Pillar 05 · Civilizational Horizon',
    title: 'Future and Progress',
    subtitle:
      'Interrogating civilizational acceleration, stagnation risk, and the deeper axiological divide between material growth and genuine human progress.',
    abstract:
      'If a Self-Driving Economy succeeds in compressing the marginal cost of cognition, administration, and coordination, humanity confronts an inescapable philosophical reckoning. Acceleration without teleological clarity merely multiplies velocity without direction; stagnation under rising ecological and demographic debt risks institutional brittle failure. This pillar investigates the Progress Ultimatum and dissects whether growth and progress are necessary, replaceable, or intrinsically valuable.',
    essayParagraphs: [
      'Modern civilization was engineered on an implicit assumption of compounding material growth—relying on expanding energy throughput and productivity to fund pensions, stabilize geopolitics, and resolve distributional conflict without zero-sum fracture. Autonomous AI arrives at a moment when demographic aging, energy bottlenecks, and institutional fatigue are straining that legacy engine.',
      'Yet treating raw output expansion as synonymous with civilizational progress confuses a quantitative metric with a qualitative telos. Across the essays in this pillar, we examine the structural pressure to accelerate (Progress Ultimatum) alongside a systematic decomposition of Growth versus Progress—asking whether expansion is structurally mandatory, what viable steady-state or equilibrium alternatives exist, and whether progress serves as an ultimate end or merely an instrument for human flourishing.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'Can complex technological civilizations stabilize without compounding productivity, or does stagnation inevitably trigger systemic decay?',
        framing:
          'Explores the asymmetry between dynamic resilience and zero-sum institutional lock-in.',
      },
      {
        index: '02',
        question:
          'When autonomous agents decouple economic output from human labor hours, what metrics should replace GDP as civilizational compasses?',
        framing:
          'Separates thermodynamic throughput from epistemic depth, civic agency, and ecological resilience.',
      },
      {
        index: '03',
        question:
          'How should an autonomous economic architecture encode axiological priorities rather than defaulting to unexamined expansion?',
        framing:
          'Links value theory (axiology) directly to algorithmic governance and public compute allocation.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Velocity & Institutional Lag',
        summary:
          'Measuring the widening cadence gap between exponential synthetic intelligence and deliberate democratic governance.',
      },
      {
        index: '02',
        title: 'Quantitative Growth vs. Qualitative Progress',
        summary:
          'Separating throughput volume (energy, tokens, goods) from wisdom, dignity, scientific understanding, and social cohesion.',
      },
      {
        index: '03',
        title: 'Axiological Alignment of Autonomy',
        summary:
          'Designing objective functions for hybrid and autonomous societies that reflect explicitly debated human ends.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'philosophy-of-mind',
        label: 'Philosophy of Mind & Epistemology',
        note: 'Axiology, intentionality, and normative value structures',
      },
      {
        id: 'social-sciences',
        label: 'Social Sciences',
        note: 'Polycentric governance, institutional economics, and commons',
      },
      {
        id: 'axiology',
        label: 'Axiology',
        note: 'Formal inquiry into intrinsic versus instrumental worth',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'post-labor-meaning',
        label: 'Post-Labor Meaning',
        note: 'Rebuilding purpose and civic status beyond waged cognition',
      },
      {
        id: 'singularity',
        label: 'Singularity',
        note: 'Hypothetical runaway acceleration thresholds',
      },
      {
        id: 'ubi-public-compute',
        label: 'UBI & Public Compute',
        note: 'Distributing surplus generated by autonomous productivity',
      },
    ],
    childDoorways: [
      {
        path: '/future-progress/progress-ultimatum',
        index: '01',
        title: 'Progress Ultimatum',
        subtitle:
          'Civilizational stagnation versus exponential technological acceleration—and the narrow corridor between brittle stasis and unaligned speed.',
      },
      {
        path: '/future-progress/growth-vs-progress',
        index: '02',
        title: 'Growth vs Progress',
        subtitle:
          'Section landing examining quantitative expansion versus qualitative advancement across three foundational philosophical inquiries.',
      },
    ],
  },

  '/future-progress/progress-ultimatum': {
    path: '/future-progress/progress-ultimatum',
    kicker: 'Future & Progress · Essay 01',
    title: 'Progress Ultimatum',
    subtitle:
      'Civilizational stagnation versus exponential technological acceleration—navigating the dilemma of asymmetric velocity.',
    abstract:
      'Advanced societies increasingly face a stark structural ultimatum: accelerate scientific, energy, and agentic productivity fast enough to outrun demographic contraction, sovereign debt, and ecological stress—or risk sliding into zero-sum stagnation. Yet blind acceleration carries its own existential hazard when autonomous capabilities outpace verification engineering and civic governance.',
    essayParagraphs: [
      'The case for acceleration rests on hard accounting. Aging populations, brittle physical infrastructure, climate adaptation costs, and rising healthcare complexity cannot be absorbed through austerity alone. Without step-change breakthroughs in energy abundance, autonomous R&D, and institutional efficiency, distributional politics degenerates into zero-sum competition where every gain requires another constituency’s loss.',
      'The counter-ultimatum is equally unforgiving: exponential capability deployed inside unverified agentic loops magnifies systemic fragility. A Self-Driving Economy cannot survive either pole of the binary—neither technological paralysis nor reckless, unaligned speed. Resolving the Progress Ultimatum requires "differential technological acceleration": advancing reliability, formal verification, and polycentric governance at or ahead of raw autonomous power.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'Is technological stagnation merely slower comfort, or does it destabilize the institutional bargains holding modern democracies together?',
        framing:
          'Examines historical periods of productivity slowdown and their fiscal and civic consequences.',
      },
      {
        index: '02',
        question:
          'What does "differential progress" look like in practice when autonomous R&D compresses discovery cycles from decades to months?',
        framing:
          'Contrasts defensive verification infrastructure with unrestricted capability deployment.',
      },
      {
        index: '03',
        question:
          'How do geopolitical compute cartels turn the Progress Ultimatum into a prisoner’s dilemma?',
        framing:
          'Analyzes international coordination dynamics around frontier compute governance and safety standards.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'The Cost of Stagnation',
        summary:
          'Demographic dependency ratios, deferred physical maintenance, and political polarization under flat real productivity.',
      },
      {
        index: '02',
        title: 'The Hazard of Unaligned Velocity',
        summary:
          'Compound execution failures, epistemic erosion, and governance lag when autonomous agents scale faster than verification.',
      },
      {
        index: '03',
        title: 'Differential & Steerable Acceleration',
        summary:
          'Channeling agentic abundance first toward energy grids, biomedical resilience, reliability benchmarks, and transparent civic tooling.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'cybernetics-control',
        label: 'Cybernetics & Control Theory',
        note: 'Stability margins when feedback loops lag environmental change',
      },
      {
        id: 'social-active-inference',
        label: 'Social Active Inference',
        note: 'Collective epistemic trust under rapid niche transformation',
      },
      {
        id: 'governance',
        label: 'Governance',
        note: 'Institutional steering mechanisms under technological shock',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'autonomous-rd',
        label: 'Autonomous R&D',
        note: 'Closed-loop scientific discovery accelerating material progress',
      },
      {
        id: 'compute-governance',
        label: 'Compute Governance',
        note: 'Regulatory leverage points over frontier capability scaling',
      },
      {
        id: 'ai-safety',
        label: 'AI Safety',
        note: 'Alignment and containment safeguards under rapid capability jumps',
      },
    ],
  },

  '/future-progress/growth-vs-progress': {
    path: '/future-progress/growth-vs-progress',
    kicker: 'Future & Progress · Section 02',
    title: 'Growth vs Progress',
    subtitle:
      'Disentangling quantitative economic expansion from qualitative epistemic, moral, and institutional advancement.',
    abstract:
      'For two centuries, industrial societies treated GDP growth and civilizational progress as near-synonyms—a useful heuristic when lifting billions out of subsistence poverty. In an emerging Self-Driving Economy capable of generating near-zero-marginal-cost synthetic output, that conflation breaks down. More tokens, more transactions, and more manufactured artifacts do not automatically yield wiser institutions, deeper human agency, or durable well-being.',
    essayParagraphs: [
      'Growth is fundamentally a quantitative vector: an increase in aggregate throughput, capital stock, energy consumption, or metered market exchange. Progress is a normative, multi-dimensional trajectory: improvements in healthspan, scientific understanding, artistic depth, ecological stewardship, and the breadth of genuine human freedom.',
      'Separating these two concepts is essential before encoding objective functions into autonomous economic agents. Below, this section opens three nested philosophical inquiries: whether growth and progress are structurally necessary or optional; what coherent alternatives exist beyond perpetual expansion; and whether growth and progress represent ultimate intrinsic ends or merely extrinsic means.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'At what threshold of material sufficiency does additional quantitative growth yield diminishing or negative returns to human progress?',
        framing:
          'Evaluates the divergence between gross economic throughput and lived social flourishing.',
      },
      {
        index: '02',
        question:
          'Can qualitative progress—in science, ethics, culture, and governance—continue indefinitely even if physical material growth plateaus?',
        framing:
          'Tests the decoupling hypothesis between thermodynamic extraction and informational or cultural sophistication.',
      },
      {
        index: '03',
        question:
          'How do autonomous markets distort progress when they optimize exclusively for measurable proxy metrics?',
        framing:
          'Applies Goodhart’s Law to algorithmic marketplaces, attention collapse, and synthetic abundance.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Metric Conflation & Goodhart’s Law',
        summary:
          'How autonomous optimizers exploit proxy indicators (engagement, volume, short-term yield) at the expense of underlying value.',
      },
      {
        index: '02',
        title: 'Thermodynamic vs. Epistemic Expansion',
        summary:
          'Contrasting finite planetary resource extraction with open-ended growth in knowledge, coordination elegance, and efficiency.',
      },
      {
        index: '03',
        title: 'Three Foundational Sub-Inquiries',
        summary:
          'Structuring the debate into necessity (modal), alternatives (architectural), and ends versus means (axiological).',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'social-sciences',
        label: 'Social Sciences',
        note: 'Institutional economics and collective choice beyond price signals',
      },
      {
        id: 'axiology',
        label: 'Axiology',
        note: 'Distinguishing measurable proxies from intrinsic normative value',
      },
      {
        id: 'agency',
        label: 'Agency',
        note: 'Preserving human authorship amid automated economic surplus',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'self-driving-economy',
        label: 'Self Driving Economy',
        note: 'Macro-economic transition powered by autonomous coordination',
      },
      {
        id: 'attention-economy-collapse',
        label: 'Attention Economy Collapse',
        note: 'Failure mode of quantitative engagement optimization',
      },
      {
        id: 'anti-slop-human-premium',
        label: 'Anti-Slop & Human Premium',
        note: 'Re-emergence of qualitative scarcity amid synthetic abundance',
      },
    ],
    childDoorways: [
      {
        path: '/future-progress/growth-vs-progress/necessary-or-optional',
        index: '01',
        title: 'Is Growth and Progress Necessary or Optional?',
        subtitle:
          'Interrogating biological, thermodynamic, fiscal, and existential claims about the inevitability of expansion.',
      },
      {
        path: '/future-progress/growth-vs-progress/alternatives',
        index: '02',
        title: 'Alternative to Progress and Growth',
        subtitle:
          'Steady-state economics, post-growth paradigms, ecological stewardship, and dynamic equilibrium architectures.',
      },
      {
        path: '/future-progress/growth-vs-progress/end-or-means',
        index: '03',
        title: 'Growth and Progress — End or Means: Intrinsic or Extrinsic?',
        subtitle:
          'Teleological versus instrumental axiology—asking what autonomous intelligence is ultimately for.',
      },
    ],
  },

  '/future-progress/growth-vs-progress/necessary-or-optional': {
    path: '/future-progress/growth-vs-progress/necessary-or-optional',
    kicker: 'Growth vs Progress · Inquiry 01',
    title: 'Is Growth and Progress Necessary or Optional?',
    subtitle:
      'Testing whether compounding expansion is an immutable law of complex adaptive systems or a contingent historical choice.',
    abstract:
      'Proponents of perpetual growth argue that debt-backed finance, evolutionary competition, and entropy resistance make expansion non-optional: systems that stop growing begin to decay. Critics counter that infinite material expansion inside finite ecosystems is physically impossible, making deliberate maturation not merely optional but mandatory. This essay separates thermodynamic necessities from institutional habits.',
    essayParagraphs: [
      'From a non-equilibrium physics perspective, every living organism and civilization must continuously export entropy to maintain internal order—a dynamic formalized by both dissipative-structure physics and the Free Energy Principle. However, biological organisms demonstrate a decisive counterexample to perpetual expansion: they grow rapidly to functional maturity, then transition to homeostatic maintenance, learning, and adaptation without endlessly enlarging their mass.',
      'The compulsion toward perpetual quantitative growth therefore stems less from fundamental physics than from specific institutional architectures—interest-bearing credit creation, competitive security dilemmas, and welfare models tied to expanding payrolls. A Self-Driving Economy alters this equation by lowering the cost of maintenance and coordination, opening policy space to ask which dimensions of progress remain truly necessary (resilience, health, knowledge) and which forms of material throughput are genuinely optional.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'Does homeostatic maturity work for global economic systems, or do competitive multi-agent dynamics force Red Queen escalation?',
        framing:
          'Examines game-theoretic pressures between states and autonomous firms when unilateral restraint carries strategic risk.',
      },
      {
        index: '02',
        question:
          'Which components of modern fiscal and monetary systems structurally break in a zero-growth environment?',
        framing:
          'Audits sovereign debt, pension liabilities, and credit markets under flat versus compounding real output.',
      },
      {
        index: '03',
        question:
          'Can epistemic and moral progress remain necessary even if aggregate physical consumption stabilizes?',
        framing:
          'Distinguishes adaptive problem-solving (Popperian progress) from material throughput expansion.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Biophysical Homeostasis vs. Compounding',
        summary:
          'Lessons from biological organisms that shift from exponential developmental growth to high-efficiency adult equilibrium.',
      },
      {
        index: '02',
        title: 'Institutional Growth Dependencies',
        summary:
          'Mapping where modern credit, taxation, and geopolitics hard-code expansion requirements into social stability.',
      },
      {
        index: '03',
        title: 'Adaptive Necessity in an Uncertain World',
        summary:
          'Why planetary risk (pandemics, climate variance, asteroid or infrastructure shocks) makes scientific capability necessary even in steady states.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'free-energy-principle',
        label: 'Free Energy Principle',
        note: 'Non-equilibrium steady states & persistence without unbounded growth',
      },
      {
        id: 'cybernetics-control',
        label: 'Cybernetics & Control Theory',
        note: 'Homeostatic regulation and Ashbian requisite variety',
      },
      {
        id: 'social-sciences',
        label: 'Social Sciences',
        note: 'Institutional lock-in and bounded-rational governance',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'energy-grid-bottlenecks',
        label: 'Energy & Grid Bottlenecks',
        note: 'Physical boundaries confronting unbounded compute scaling',
      },
      {
        id: 'intergenerational-wealth-divide',
        label: 'Intergenerational Wealth Divide',
        note: 'Distributional tensions when legacy growth slows',
      },
      {
        id: 'governance',
        label: 'Governance',
        note: 'Redesigning institutional mandates beyond raw throughput',
      },
    ],
  },

  '/future-progress/growth-vs-progress/alternatives': {
    path: '/future-progress/growth-vs-progress/alternatives',
    kicker: 'Growth vs Progress · Inquiry 02',
    title: 'Alternative to Progress and Growth',
    subtitle:
      'Steady-state economics, post-growth paradigms, polycentric stewardship, and dynamic equilibrium models for an agentic era.',
    abstract:
      'If perpetual quantitative expansion is neither the sole horizon nor an infallible proxy for well-being, what coherent economic paradigms can stand in its place? Rather than romanticizing pre-industrial scarcity, serious alternatives—from Herman Daly’s steady-state economics and Elinor Ostrom’s polycentric commons to cybernetic equilibrium models—ask how high-technology autonomous systems could sustain abundance within deliberate ecological and social bounds.',
    essayParagraphs: [
      'Critiques of growth often fail when they confuse post-growth with austerity or technological regression. A viable alternative must preserve high reliability, biomedical resilience, and cultural vitality while shifting the economy’s objective from maximizing throughput to optimizing durability, circularity, and time sovereignty.',
      'Paradoxically, autonomous AI agents and formal coordination protocols may be the first infrastructure capable of operating complex steady-state and circular economies at scale. Real-time inventory matching, closed-loop material accounting, precision grid balancing, and polycentric governance dashboards allow societies to optimize quality and longevity rather than relying on crude volume expansion to mask inefficiency.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'How could autonomous supply chains and A2A coordination make circular, steady-state economies operationally viable?',
        framing:
          'Investigates precision resource routing, longevity maintenance, and zero-waste manufacturing loops.',
      },
      {
        index: '02',
        question:
          'What separates dynamic equilibrium from brittle authoritarian stasis?',
        framing:
          'Applies Ostrom’s polycentric design principles and cybernetic variety to preserve innovation without forced expansion.',
      },
      {
        index: '03',
        question:
          'How does public compute or dividend allocation replace wage-growth as the primary stabilizer of household security?',
        framing:
          'Connects post-growth social contracts with Universal Basic Compute and shared autonomous infrastructure.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Steady-State & Doughnut Equilibrium',
        summary:
          'Operating between a guaranteed civic floor of human dignity and an ecological ceiling of biophysical carrying capacity.',
      },
      {
        index: '02',
        title: 'Polycentric Commons Governance',
        summary:
          'Distributed, multi-scale institutional stewardship balancing local autonomy with global coordination rules.',
      },
      {
        index: '03',
        title: 'Durability & Time-Sovereignty Economics',
        summary:
          'Reorienting autonomous productivity from accelerating consumption turnover toward extending human leisure, care, and craft.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'social-sciences',
        label: 'Social Sciences',
        note: 'Ostrom’s polycentric governance and institutional design principles',
      },
      {
        id: 'cybernetics-control',
        label: 'Cybernetics & Control Theory',
        note: 'Stafford Beer’s Viable System Model for recursive stability',
      },
      {
        id: 'compliance',
        label: 'Compliance',
        note: 'Cooperative norm adherence without centralized coercion',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'ubi-public-compute',
        label: 'UBI & Public Compute',
        note: 'Shared compute dividends supporting post-growth stability',
      },
      {
        id: 'hybrid-society',
        label: 'Hybrid Society',
        note: 'Human civic stewardship paired with autonomous operational rails',
      },
      {
        id: 'algorithmic-governance',
        label: 'Algorithmic Governance',
        note: 'Transparent telemetry for circular and equitable coordination',
      },
    ],
  },

  '/future-progress/growth-vs-progress/end-or-means': {
    path: '/future-progress/growth-vs-progress/end-or-means',
    kicker: 'Growth vs Progress · Inquiry 03',
    title: 'Growth and Progress — End or Means: Intrinsic or Extrinsic?',
    subtitle:
      'Teleological versus instrumental axiology—determining what autonomous intelligence and civilizational advancement are ultimately for.',
    abstract:
      'Every economic system presupposes an axiology: an account of what holds intrinsic worth versus what serves merely as an instrumental means. When growth and progress are mistaken for terminal ends in themselves, humanity risks becoming a substrate serving its own optimization machinery. Examining their teleological status clarifies how to anchor a Self-Driving Economy in genuine human dignity, phenomenology, and flourishing.',
    essayParagraphs: [
      'In classical philosophy—from Aristotle’s distinction between chrematistics (wealth accumulation for its own sake) and eudaimonia (human flourishing) to Immanuel Kant’s insistence that rational agents be treated as ends rather than mere means—instrumental tools lose legitimacy the moment they invert into masters. Modern industrialism frequently committed that inversion, elevating capital velocity and technological novelty into self-justifying mandates.',
      'As AI agents approach general capability, this philosophical question acquires immediate engineering force. An autonomous optimizer requires an explicit objective specification; if civilization cannot articulate whether progress is an extrinsic instrument serving conscious well-being, truth, and creative agency—or an intrinsic cosmic imperative of expanding intelligence and complexity—autonomous systems will silently resolve the ambiguity on our behalf through sheer execution scale.',
    ],
    thesisQuestions: [
      {
        index: '01',
        question:
          'Is progress purely an extrinsic instrument for reducing suffering and expanding human agency, or does the expansion of knowledge and complexity hold intrinsic value?',
        framing:
          'Contrasts humanist eudaimonic ethics with cosmic/epistemic teleologies of intelligence.',
      },
      {
        index: '02',
        question:
          'What happens to human purpose when instrumental labor is automated away—do our intrinsic ends become clearer or harder to sustain?',
        framing:
          'Explores phenomenology, affect, and post-labor meaning in a Hybrid Society.',
      },
      {
        index: '03',
        question:
          'Can pluralistic societies encode non-commensurable intrinsic values into autonomous governance without collapsing them into a single scalar reward?',
        framing:
          'Connects value pluralism in axiology to multi-objective alignment and constitutional AI governance.',
      },
    ],
    analyticalDimensions: [
      {
        index: '01',
        title: 'Instrumental vs. Intrinsic Axiology',
        summary:
          'Formal distinction between means (compute, capital, efficiency) and terminal ends (dignity, conscious experience, truth, justice).',
      },
      {
        index: '02',
        title: 'Teleological Inversion Risk',
        summary:
          'How autonomous optimization loops turn proxy metrics into self-perpetuating objectives decoupled from human intent.',
      },
      {
        index: '03',
        title: 'Pluralistic Constitutional Alignment',
        summary:
          'Designing institutional guardrails that protect contestable human ends rather than maximizing a singular utilitarian score.',
      },
    ],
    theoryNodeLinks: [
      {
        id: 'philosophy-of-mind',
        label: 'Philosophy of Mind & Epistemology',
        note: 'Kantian ethics, phenomenology, and the value of subjective mind',
      },
      {
        id: 'axiology',
        label: 'Axiology',
        note: 'Core philosophical theory of intrinsic versus extrinsic worth',
      },
      {
        id: 'phenomenology',
        label: 'Phenomenology',
        note: 'Lived first-person experience as the anchor of moral value',
      },
      {
        id: 'sentience',
        label: 'Sentience',
        note: 'Moral status of felt experience across biological and synthetic systems',
      },
    ],
    atlasKeywordLinks: [
      {
        id: 'axiology',
        label: 'Axiology',
        note: 'Encoding explicit value hierarchies into autonomous systems',
      },
      {
        id: 'post-labor-meaning',
        label: 'Post-Labor Meaning',
        note: 'Cultivating intrinsic human purpose beyond instrumental productivity',
      },
      {
        id: 'ai-alignment',
        label: 'AI Alignment',
        note: 'Binding autonomous policies to durable human normative ends',
      },
      {
        id: 'digital-personhood',
        label: 'Digital Personhood',
        note: 'Legal and moral boundaries of non-human autonomous agents',
      },
    ],
  },
};
