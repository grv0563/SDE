import type { ClusterId, KeywordNode, PageId, RadialLayer, ShiftTier } from '../types/discourse';

export const CLUSTERS: { id: ClusterId; label: string }[] = [
  { id: 'all', label: 'All Concepts' },
  { id: 'autonomous-systems', label: 'Autonomous Systems' },
  { id: 'agentic-economy', label: 'Agentic Economy' },
  { id: 'human-hybrid', label: 'Human–Agent Hybrid' },
  { id: 'mind-philosophy', label: 'Mind & Philosophy' },
  { id: 'governance-frontier', label: 'Governance & Frontier' },
];

export const CLUSTER_LABELS: Record<Exclude<ClusterId, 'all'>, string> = {
  'autonomous-systems': 'Autonomous Systems',
  'agentic-economy': 'Agentic Economy',
  'human-hybrid': 'Human–Agent Hybrid',
  'mind-philosophy': 'Mind & Philosophy',
  'governance-frontier': 'Governance & Frontier',
};

export const SHIFT_TIERS: ('All' | ShiftTier)[] = ['All', 'Technological', 'Business', 'Societal'];

export const LAYER_METADATA: Record<
  RadialLayer,
  { name: string; shortName: string; radius: number; description: string }
> = {
  1: {
    name: 'Layer 1 — Inner Core',
    shortName: 'Inner Core',
    radius: 0.35,
    description: 'Physical, hardware, compute, and algorithmic primitives',
  },
  2: {
    name: 'Layer 2 — Middle Shell',
    shortName: 'Middle Shell',
    radius: 0.65,
    description: 'Agentic mechanics, enterprise economics, and legal scaffolding',
  },
  3: {
    name: 'Layer 3 — Outer Horizon',
    shortName: 'Outer Horizon',
    radius: 1.0,
    description: 'Macro-economy, society, governance, and philosophical shifts',
  },
};

export const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  'sde-what': 'The Thesis (SDE)',
  'disruption-patterns': 'Disruption & Convergence',
  'grand-convergence': 'Disruption & Convergence',
  theory: 'Theory',
  'reliability-index': 'Agent Reliability Index',
  about: 'About',
  contact: 'Contact',
};

export function getGoogleResearchUrl(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export const KEYWORDS: KeywordNode[] = [
  // =========================================================================
  // EXISTING 56 CONCEPTS (mapped across Layer 1, Layer 2, Layer 3 & Shift)
  // =========================================================================
  {
    id: 'self-driving-economy',
    label: 'Self Driving Economy',
    sphereLabel: 'Self Driving Economy',
    cluster: 'autonomous-systems',
    layer: 3,
    shift: 'Business',
    prominence: 'primary',
    summary:
      'An economic regime in which goal-directed software and embodied agents continuously sense supply, negotiate contracts, allocate capital, and settle value with minimal manual intervention.',
    discourseContext:
      'Rather than replacing human purpose, a self-driving economy shifts human labor from repetitive operational steering toward institutional design, objective setting, and oversight.',
    relatedIds: ['self-driving-society', 'self-driving-organization', 'autonomous-economy', 'agentic-commerce'],
    relatedPage: 'sde-what',
    searchQuery: '"Self Driving Economy" AI agents autonomous economy',
  },
  {
    id: 'self-driving-society',
    label: 'Self Driving Society',
    sphereLabel: 'Self Driving Society',
    cluster: 'autonomous-systems',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'A civic and social fabric where public services, logistics, grid balancing, healthcare triage, and civic coordination run on adaptive autonomous loops bounded by democratic norms.',
    discourseContext:
      'Debates center on how citizens retain agency, legibility, and social cohesion when everyday institutional choreography is mediated by persistent software agents.',
    relatedIds: ['self-driving-economy', 'autonomous-society', 'hybrid-society', 'governance'],
    relatedPage: 'sde-what',
    searchQuery: '"Self Driving Society" autonomous AI society',
  },
  {
    id: 'self-driving-organization',
    label: 'Self Driving Organization',
    sphereLabel: 'Self Driving Organization',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Business',
    summary:
      'An enterprise whose core operational loops—procurement, planning, customer fulfillment, treasury, and compliance—execute through orchestrated multi-agent workflows under human strategic direction.',
    discourseContext:
      'Marks the structural passage from software-assisted teams to agent-operated organizations where marginal coordination costs collapse toward zero.',
    relatedIds: ['autonomous-organization', 'agentic-organization', 'enterprise-agentic-ai', 'hybrid-organization'],
    relatedPage: 'sde-what',
    searchQuery: '"Self Driving Organization" agentic enterprise AI',
  },
  {
    id: 'agents',
    label: 'Agents',
    sphereLabel: 'Agents',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Entities—biological, institutional, or computational—capable of perceiving an environment, maintaining internal goals, and selecting actions that alter future states.',
    discourseContext:
      'In economics and computer science alike, agency is the atomic unit of delegation, accountability, and strategic interaction.',
    relatedIds: ['ai-agents', 'agency', 'agent-taxonomy', 'a2a-coordination'],
    relatedPage: 'sde-what',
    searchQuery: 'autonomous agents economics computer science AI',
  },
  {
    id: 'ai-agents',
    label: 'AI Agents',
    sphereLabel: 'AI Agents',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Goal-driven AI systems combining foundation models with memory, tool invocation, planning, and verification loops to execute multi-step work across digital and physical environments.',
    discourseContext:
      'Mainstream discourse distinguishes single-turn chatbots from persistent AI agents capable of stateful reasoning, delegated authority, and verifiable execution.',
    relatedIds: ['agents', 'agent-reliability', 'agentic-web', 'a2a-coordination'],
    relatedPage: 'sde-what',
    searchQuery: '"AI Agents" agentic AI architecture discourse',
  },
  {
    id: 'autonomous-society',
    label: 'Autonomous Society',
    sphereLabel: 'Autonomous Society',
    cluster: 'autonomous-systems',
    layer: 3,
    shift: 'Societal',
    summary:
      'A macro-social architecture in which automated infrastructural and civic systems self-regulate around explicit constitutional constraints and public-interest objectives.',
    discourseContext:
      'Raises foundational questions regarding social contracts, distribution of productivity gains, and institutional legitimacy.',
    relatedIds: ['self-driving-society', 'autonomous-economy', 'governance', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Autonomous Society" AI governance future of society',
  },
  {
    id: 'autonomous-economy',
    label: 'Autonomous Economy',
    sphereLabel: 'Autonomous Economy',
    cluster: 'autonomous-systems',
    layer: 3,
    shift: 'Business',
    summary:
      'Markets and production networks driven predominantly by machine-to-machine price discovery, algorithmic resource routing, and automated settlement rails.',
    discourseContext:
      'Economists examine how velocity of exchange, liquidity, and competitive moats behave when economic actors operate continuously at computational speed.',
    relatedIds: ['self-driving-economy', 'agentic-marketplaces', 'token', 'a2a-coordination'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Autonomous Economy" AI agents machine economy',
  },
  {
    id: 'autonomous-organization',
    label: 'Autonomous Organization',
    sphereLabel: 'Autonomous Organization',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Business',
    summary:
      'An institutional entity capable of executing strategy, managing operational telemetry, and adapting resource commitments with minimal day-to-day human administration.',
    discourseContext:
      'Bridges organizational theory, cybernetics, and modern agent orchestration to ask what remains uniquely human in institutional leadership.',
    relatedIds: ['self-driving-organization', 'agentic-organization', 'governance', 'compliance'],
    relatedPage: 'sde-what',
    searchQuery: '"Autonomous Organization" AI agent orchestration',
  },
  {
    id: 'hybrid-society',
    label: 'Hybrid Society — AI Agent + Human',
    sphereLabel: 'Hybrid Society',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'A realistic socio-technical equilibrium in which human citizens and delegated AI agents co-inhabit civic institutions, augmenting judgment without displacing human accountability.',
    discourseContext:
      'Frames the transition not as human obsolescence, but as a structured partnership requiring shared norms, auditability, and mutual legibility.',
    relatedIds: ['hybrid-economy', 'hybrid-organization', 'agent-human-collaboration', 'self-driving-society'],
    relatedPage: 'sde-what',
    searchQuery: '"Hybrid Society" human AI agent coexistence',
  },
  {
    id: 'hybrid-economy',
    label: 'Hybrid Economy — AI Agent + Human',
    sphereLabel: 'Hybrid Economy',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Business',
    prominence: 'primary',
    summary:
      'An economic order where human preference, creativity, and fiduciary responsibility intersect with autonomous agent fleets executing research, negotiation, and operations.',
    discourseContext:
      'Represents the decisive multi-decade bridge between traditional human-operated markets and fully autonomous production systems.',
    relatedIds: ['hybrid-society', 'hybrid-organization', 'self-driving-economy', 'agent-human-collaboration'],
    relatedPage: 'sde-what',
    searchQuery: '"Hybrid Economy" AI agents human collaboration',
  },
  {
    id: 'hybrid-organization',
    label: 'Hybrid Organization — AI Agent + Human',
    sphereLabel: 'Hybrid Organization',
    cluster: 'human-hybrid',
    layer: 2,
    shift: 'Business',
    summary:
      'A firm structured around mixed teams of human specialists and domain-specific AI agents sharing workspaces, operational protocols, and explicit escalation thresholds.',
    discourseContext:
      'Redefines spans of control, managerial authority, performance evaluation, and institutional memory across modern enterprises.',
    relatedIds: ['agentic-organization', 'enterprise-agentic-ai', 'agent-human-collaboration', 'agent-human-communication'],
    relatedPage: 'sde-what',
    searchQuery: '"Hybrid Organization" human AI agent teams enterprise',
  },
  {
    id: 'agentic-organization',
    label: 'Agentic Organization',
    sphereLabel: 'Agentic Organization',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'An organization designed natively around autonomous agent loops—replacing rigid functional silos with goal-oriented, dynamically assembled human-and-agent squads.',
    discourseContext:
      'Goes beyond bolting AI copilots onto legacy workflows by rethinking permissions, observability, incentives, and decision velocity from first principles.',
    relatedIds: ['self-driving-organization', 'enterprise-agentic-ai', 'hybrid-organization', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Organization" enterprise transformation AI',
  },
  {
    id: 'agentic-marketplaces',
    label: 'Agentic Marketplaces',
    sphereLabel: 'Agentic Marketplaces',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    prominence: 'primary',
    summary:
      'Two-sided and multi-sided digital venues where buyer agents and seller agents discover capabilities, compare verified reliability, negotiate terms, and transact programmatically.',
    discourseContext:
      'Shifts competitive advantage away from human attention capture and interface persuasion toward machine-verifiable utility, pricing transparency, and execution trust.',
    relatedIds: ['agentic-commerce', 'agentic-web', 'a2a-coordination', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Marketplaces" AI agent commerce',
  },
  {
    id: 'agentic-commerce',
    label: 'Agentic Commerce',
    sphereLabel: 'Agentic Commerce',
    cluster: 'agentic-economy',
    layer: 3,
    shift: 'Business',
    prominence: 'primary',
    summary:
      'End-to-end commercial discovery, evaluation, negotiation, purchasing, and post-sale fulfillment delegated by consumers or businesses to authorized AI agents.',
    discourseContext:
      'Disrupts search advertising, checkout funnels, and brand loyalty as purchasing decisions compress into structured constraint satisfaction.',
    relatedIds: ['agentic-marketplaces', 'consumer-ai', 'agentic-web', 'attention-economy-collapse'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Commerce" AI shopping agents payments',
  },
  {
    id: 'agent-human-communication',
    label: 'Agent–Human Communication',
    sphereLabel: 'Agent–Human Comm.',
    cluster: 'human-hybrid',
    layer: 2,
    shift: 'Societal',
    summary:
      'The protocols, linguistic interfaces, uncertainty disclosures, and shared mental models through which humans convey intent to agents and receive legible rationales in return.',
    discourseContext:
      'Poor calibration in agent-human communication creates automation bias or distrust; clarity of intent and provenance is foundational to safe delegation.',
    relatedIds: ['agent-human-collaboration', 'hybrid-organization', 'perception', 'generative-programmable-ui'],
    relatedPage: 'sde-what',
    searchQuery: 'human AI agent communication interaction protocols',
  },
  {
    id: 'agent-human-collaboration',
    label: 'Agent–Human Collaboration',
    sphereLabel: 'Agent–Human Collab.',
    cluster: 'human-hybrid',
    layer: 2,
    shift: 'Societal',
    summary:
      'Coordinated joint work in which humans contribute contextual judgment, ethical framing, and novel synthesis while AI agents contribute scale, recall, simulation, and execution.',
    discourseContext:
      'Moves past passive command-response tooling toward reciprocal workflows with clear handoffs, checkpoints, and shared accountability.',
    relatedIds: ['agent-human-communication', 'hybrid-economy', 'hybrid-society', 'human-in-the-loop'],
    relatedPage: 'sde-what',
    searchQuery: 'human AI agent collaboration workflow research',
  },
  {
    id: 'agent-taxonomy',
    label: 'Agent Taxonomy',
    sphereLabel: 'Agent Taxonomy',
    cluster: 'human-hybrid',
    layer: 2,
    shift: 'Business',
    prominence: 'primary',
    summary:
      'A five-tier institutional classification distinguishing AI agents by mandate, operational authority, risk surface, and civic or commercial scope.',
    discourseContext:
      'Clear taxonomic boundaries prevent governance failures by matching verification standards and permission scopes to each agent tier.',
    subItems: [
      'Consumer Agents — Personal concierge, shopping, scheduling, and everyday delegation',
      'Prosumer Agents — Creative production, independent research, and personal wealth workflows',
      'Power User Agents — High-autonomy technical, analytical, and multi-tool orchestration',
      'Enterprise Agents — Governed institutional operations across finance, supply chain, and code',
      'Public Agents — Civic infrastructure, public services, regulatory triage, and shared utilities',
    ],
    relatedIds: ['consumer-ai', 'enterprise-agentic-ai', 'ai-agents', 'governance'],
    relatedPage: 'sde-what',
    searchQuery: 'AI agent taxonomy consumer enterprise public agents',
  },
  {
    id: 'enterprise-agentic-ai',
    label: 'Enterprise Agentic AI',
    sphereLabel: 'Enterprise Agentic AI',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Production-grade multi-agent systems embedded within corporate ERP, CRM, engineering, and treasury infrastructure under strict auditability, access controls, and SLA guarantees.',
    discourseContext:
      'Represents the core bottleneck of current enterprise AI adoption: bridging experimental demos to repeatable, compliant production reliability.',
    relatedIds: ['enterprise-ai', 'agentic-organization', 'pilot-purgatory', 'saas-compression'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Enterprise Agentic AI" production deployment governance',
  },
  {
    id: 'enterprise-ai',
    label: 'Enterprise AI',
    sphereLabel: 'Enterprise AI',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'The broader institutional deployment of predictive models, retrieval architectures, analytics, and automated reasoning across commercial organizations.',
    discourseContext:
      'Historically centered on decision support and insights, Enterprise AI is rapidly refactoring around action-capable agentic workflows.',
    relatedIds: ['enterprise-agentic-ai', 'consumer-ai', 'compliance', 'pilot-purgatory'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Enterprise AI" transformation agentic workflows',
  },
  {
    id: 'consumer-ai',
    label: 'Consumer AI',
    sphereLabel: 'Consumer AI',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Personal AI companions, assistants, and delegated consumer agents serving everyday life—spanning search, travel, household logistics, learning, and retail.',
    discourseContext:
      'Drives behavioral shifts in how individuals interface with the open web, moving from manual browsing to intent delegation.',
    relatedIds: ['agentic-commerce', 'agent-taxonomy', 'attention-economy-collapse', 'edge-local-small-models'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Consumer AI" personal agents everyday adoption',
  },
  {
    id: 'agency',
    label: 'Agency',
    sphereLabel: 'Agency',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'The capacity of an entity to form or enact intentions, evaluate counterfactual paths, and exercise causal authorship over outcomes in an uncertain world.',
    discourseContext:
      'Separates passive statistical intelligence from consequential action—forcing philosophy, law, and computer science to redefine delegated responsibility.',
    relatedIds: ['agents', 'intelligence', 'cognition', 'digital-personhood'],
    relatedPage: 'grand-convergence',
    searchQuery: 'philosophy of agency AI systems autonomous agents',
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    sphereLabel: 'Intelligence',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'The general capacity to compress regularities, reason across domains, adapt to novel constraints, and achieve goals across diverse environments.',
    discourseContext:
      'Modern discourse increasingly treats intelligence as a multi-dimensional capability space rather than a single scalar benchmark.',
    relatedIds: ['cognition', 'agi', 'asi', 'agency'],
    relatedPage: 'grand-convergence',
    searchQuery: 'nature of intelligence AI AGI discourse',
  },
  {
    id: 'perception',
    label: 'Perception',
    sphereLabel: 'Perception',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'The active sensory and multimodal grounding process through which biological minds or AI agents construct structured representations from raw environmental signals.',
    discourseContext:
      'Grounding language models in real-time multimodal perception is essential for transitioning agents from text sandboxes into physical and economic reality.',
    relatedIds: ['cognition', 'world-models', 'embodied-ai', 'computer-use'],
    relatedPage: 'grand-convergence',
    searchQuery: 'multimodal perception grounded AI agents philosophy',
  },
  {
    id: 'cognition',
    label: 'Cognition',
    sphereLabel: 'Cognition',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'The internal processes of representation, working memory, abstraction, inference, planning, and metacognitive self-monitoring that organize intelligent behavior.',
    discourseContext:
      'Debates examine how test-time compute, symbolic verification, and neural architectures approximate or diverge from human cognitive architecture.',
    relatedIds: ['intelligence', 'reasoning-models', 'agent-memory', 'cognitive-atrophy'],
    relatedPage: 'grand-convergence',
    searchQuery: 'machine cognition cognitive architecture AI reasoning',
  },
  {
    id: 'phenomenology',
    label: 'Phenomenology',
    sphereLabel: 'Phenomenology',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'The philosophical study of lived, first-person subjective experience and intentionality—asking what it is like to experience a world from within.',
    discourseContext:
      'As AI systems display fluent linguistic reflection, phenomenology anchors rigorous boundaries between functional simulation and subjective consciousness.',
    relatedIds: ['affect', 'digital-personhood', 'cognition', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'phenomenology artificial intelligence consciousness debate',
  },
  {
    id: 'affect',
    label: 'Affect',
    sphereLabel: 'Affect',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Valenced motivational states, emotions, and salience signals that anchor biological priorities, social trust, and value weighting under uncertainty.',
    discourseContext:
      'In hybrid societies, affective computing raises both opportunities for humane interfaces and risks of synthetic emotional manipulation.',
    relatedIds: ['phenomenology', 'sycophancy-parasocial', 'axiology', 'agent-human-communication'],
    relatedPage: 'grand-convergence',
    searchQuery: 'affective computing emotion AI alignment discourse',
  },
  {
    id: 'axiology',
    label: 'Axiology',
    sphereLabel: 'Axiology',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'The formal theory of value—examining what societies deem intrinsically worthwhile, ethical, fair, or desirable when encoding objectives into autonomous systems.',
    discourseContext:
      'Because optimization amplifies whatever metric it targets, axiology sits at the center of AI alignment, public governance, and economic objective design.',
    relatedIds: ['ai-alignment', 'governance', 'post-labor-meaning', 'phenomenology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'axiology value theory AI alignment ethics',
  },
  {
    id: 'governance',
    label: 'Governance',
    sphereLabel: 'Governance',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'The institutional rules, oversight mechanisms, audit rights, liability frameworks, and democratic checks that steer how autonomous systems operate in public and private domains.',
    discourseContext:
      'Effective AI governance balances innovation velocity with enforceable accountability across borders, compute clusters, and agent deployments.',
    relatedIds: ['compliance', 'global-ai-governance', 'algorithmic-governance', 'self-driving-society'],
    relatedPage: 'grand-convergence',
    searchQuery: 'AI governance agentic systems policy framework',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    sphereLabel: 'Compliance',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Verifiable adherence of AI agents and enterprise deployments to statutory law, fiduciary obligations, data privacy mandates, and domain-specific audit standards.',
    discourseContext:
      'Shifts from periodic manual attestation toward continuous, machine-checkable policy enforcement embedded directly inside agent execution loops.',
    relatedIds: ['governance', 'algorithmic-liability', 'agent-reliability', 'sovereign-cloud'],
    relatedPage: 'reliability-index',
    searchQuery: 'AI compliance agentic AI regulatory auditing',
  },
  {
    id: 'singularity',
    label: 'Singularity',
    sphereLabel: 'Singularity',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'A hypothesized inflection horizon beyond which recursive self-improvement in machine intelligence accelerates technological and economic change past human predictive horizons.',
    discourseContext:
      'Serves in contemporary discourse less as science fiction and more as a stress test for institutional resilience, safety engineering, and macroeconomic adaptation.',
    relatedIds: ['asi', 'agi', 'ai-safety', 'autonomous-society'],
    relatedPage: 'grand-convergence',
    searchQuery: 'technological singularity AGI ASI economic discourse',
  },
  {
    id: 'agi',
    label: 'AGI',
    sphereLabel: 'AGI',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Artificial General Intelligence—systems matching or surpassing skilled human capability across the broad spectrum of economically valuable cognitive tasks.',
    discourseContext:
      'Current debate focuses on operational definitions, economic labor impact, evaluation benchmarks, and whether capability scaling alone yields reliable general agency.',
    relatedIds: ['asi', 'intelligence', 'reasoning-models', 'ai-safety'],
    relatedPage: 'grand-convergence',
    searchQuery: 'AGI Artificial General Intelligence mainstream debate',
  },
  {
    id: 'asi',
    label: 'ASI',
    sphereLabel: 'ASI',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'Artificial Superintelligence—hypothetical intellect vastly exceeding collective human cognitive, scientific, and strategic capability across virtually every domain.',
    discourseContext:
      'Anchors long-horizon safety research on scalable oversight, formal verification, containment, and enduring human sovereignty.',
    relatedIds: ['agi', 'singularity', 'ai-safety', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'ASI Artificial Superintelligence safety governance debate',
  },
  {
    id: 'ai-safety',
    label: 'AI Safety',
    sphereLabel: 'AI Safety',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'The engineering, mathematical, and socio-technical discipline dedicated to ensuring advanced AI and autonomous agents remain aligned, controllable, robust, and free from catastrophic failure.',
    discourseContext:
      'Spans mechanistic interpretability, red-teaming, formal guardrails, sandboxing, and multi-agent systemic risk mitigation.',
    relatedIds: ['ai-alignment', 'agent-reliability', 'bio-digital-convergence', 'cybersecurity-asymmetry'],
    relatedPage: 'grand-convergence',
    searchQuery: '"AI Safety" alignment agentic systems research',
  },
  {
    id: 'agentic-web',
    label: 'Agentic Web',
    sphereLabel: 'Agentic Web',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'The next architectural layer of the internet designed natively for software agents—featuring structured tool registries, authenticated identity, capability negotiation, and machine-readable protocols.',
    discourseContext:
      'Re-architects a web historically built for human eyeballs and clicks into an execution substrate for autonomous actors.',
    relatedIds: ['semantic-web', 'a2a-coordination', 'model-context-protocol', 'agentic-commerce'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Web" protocol architecture AI agents',
  },
  {
    id: 'semantic-web',
    label: 'Semantic Web',
    sphereLabel: 'Semantic Web',
    cluster: 'agentic-economy',
    layer: 1,
    shift: 'Technological',
    summary:
      'The foundational vision of machine-interpretable linked data, ontologies, and formal schemas enabling software to reason unambiguously over web knowledge.',
    discourseContext:
      'Long constrained by manual markup friction, Semantic Web principles are experiencing a renaissance as structured grounding for reliable AI agents.',
    relatedIds: ['agentic-web', 'context-engineering', 'a2a-coordination', 'agent-memory'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Semantic Web" knowledge graphs Agentic Web AI',
  },
  {
    id: 'a2a-coordination',
    label: 'A2A Communication & Coordination',
    sphereLabel: 'A2A Coordination',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Agent-to-Agent protocols enabling heterogeneous AI systems across different organizations to authenticate, discover skills, delegate subtasks, resolve conflicts, and settle outcomes.',
    discourseContext:
      'Standardized A2A coordination is to the Self Driving Economy what TCP/IP and SWIFT were to the information and financial eras.',
    relatedIds: ['agentic-web', 'agentic-identity-kyb', 'agent-reliability', 'multi-agent-systems'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"A2A" agent to agent communication coordination protocol AI',
  },
  {
    id: 'agent-reliability',
    label: 'Agent Reliability',
    sphereLabel: 'Agent Reliability',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'The measurable consistency, factual calibration, policy adherence, and recovery resilience of an AI agent executing consequential multi-step workflows under real-world drift.',
    discourseContext:
      'Compounding error rates across multi-step loops make Agent Reliability the primary engineering gate separating experimental demos from autonomous economic infrastructure.',
    relatedIds: ['formal-verification', 'context-engineering', 'compliance', 'algorithmic-liability'],
    relatedPage: 'reliability-index',
    searchQuery: '"Agent Reliability" benchmark evaluation AI agents',
  },
  {
    id: 'token',
    label: 'Token',
    sphereLabel: 'Token',
    cluster: 'agentic-economy',
    layer: 1,
    shift: 'Technological',
    summary:
      'Both the atomic computational unit of language-model inference (metered cognitive work) and the programmable economic unit of metered settlement across autonomous networks.',
    discourseContext:
      'As inference costs fall and agentic volume surges, token throughput and token pricing become primary macroeconomic indicators of machine productivity.',
    relatedIds: ['inference-economics', 'outcome-based-pricing', 'test-time-compute', 'autonomous-economy'],
    relatedPage: 'disruption-patterns',
    searchQuery: 'AI token economics inference compute agentic economy',
  },
  {
    id: 'multi-agent-systems',
    label: 'Multi-Agent Systems',
    sphereLabel: 'Multi-Agent Systems',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Coordinated ensembles of specialized AI agents that decompose goals, exchange state, critique outputs, and resolve complex workflows beyond any single model’s span.',
    discourseContext:
      'Shifts engineering focus from monolithic model prompting toward orchestration topologies, consensus verification, and emergent coordination dynamics.',
    relatedIds: ['a2a-coordination', 'agentic-workflows', 'legacy-mainframe-refactoring', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Multi-Agent Systems" AI orchestration discourse',
  },
  {
    id: 'model-context-protocol',
    label: 'Model Context Protocol (MCP)',
    sphereLabel: 'MCP',
    cluster: 'agentic-economy',
    layer: 1,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'An open interoperability standard connecting AI agents and foundation models cleanly to external tools, enterprise data stores, and live operational context.',
    discourseContext:
      'Widely compared to a universal USB-C port for agentic software, MCP eliminates brittle bespoke integrations across the emerging Agentic Web.',
    relatedIds: ['tool-calling', 'context-engineering', 'agentic-web', 'a2a-coordination'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Model Context Protocol" MCP AI agents standard',
  },
  {
    id: 'computer-use',
    label: 'Computer Use',
    sphereLabel: 'Computer Use',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'The capability of multimodal AI agents to perceive live screens and operate graphical user interfaces directly through cursor, keyboard, and browser actions.',
    discourseContext:
      'Unlocks legacy enterprise and consumer software lacking APIs while raising urgent sandboxing, prompt-injection, and permission challenges.',
    relatedIds: ['ai-agents', 'perception', 'generative-programmable-ui', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Computer Use" AI agents GUI automation',
  },
  {
    id: 'reasoning-models',
    label: 'Reasoning Models',
    sphereLabel: 'Reasoning Models',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'Frontier AI systems trained via reinforcement learning to generate structured internal deliberation chains, verify intermediate hypotheses, and solve hard multi-step problems.',
    discourseContext:
      'Marked a decisive global inflection point in AGI discourse by demonstrating reliable gains on mathematics, code verification, and scientific planning.',
    relatedIds: ['test-time-compute', 'synthetic-data-flywheels', 'formal-verification', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Reasoning Models" AI AGI deliberation scaling',
  },
  {
    id: 'test-time-compute',
    label: 'Test-Time Compute',
    sphereLabel: 'Test-Time Compute',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'A scaling paradigm that improves problem-solving accuracy by allocating additional compute during inference—enabling search, self-critique, and verification before committing an action.',
    discourseContext:
      'Redefines global compute economics by trading latency and token expenditure for higher reliability on high-stakes autonomous decisions.',
    relatedIds: ['reasoning-models', 'inference-economics', 'token', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Test-Time Compute" inference scaling AGI AI',
  },
  {
    id: 'agentic-workflows',
    label: 'Agentic Workflows',
    sphereLabel: 'Agentic Workflows',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Iterative, stateful execution architectures combining planning, tool invocation, reflection, and deterministic guardrails to automate end-to-end business processes.',
    discourseContext:
      'Forms the practical bridge between single-prompt copilots and fully autonomous Self Driving Organizations.',
    relatedIds: ['multi-agent-systems', 'saas-compression', 'context-engineering', 'human-in-the-loop'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Workflows" enterprise AI automation patterns',
  },
  {
    id: 'embodied-ai',
    label: 'Embodied AI',
    sphereLabel: 'Embodied AI',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    prominence: 'primary',
    summary:
      'AI agents grounded in physical robotics, autonomous vehicles, industrial manipulators, and humanoid platforms capable of perceiving and acting in real-world environments.',
    discourseContext:
      'Extends the Self Driving Economy beyond digital knowledge work into logistics, manufacturing, agriculture, and physical infrastructure.',
    relatedIds: ['humanoid-robotics', 'world-models', 'perception', 'self-driving-economy'],
    relatedPage: 'sde-what',
    searchQuery: '"Embodied AI" physical AI robotics agents',
  },
  {
    id: 'world-models',
    label: 'World Models',
    sphereLabel: 'World Models',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'Learned internal simulators of physical, spatial, and causal dynamics that allow an AI agent to predict how environments respond to candidate actions before executing them.',
    discourseContext:
      'Considered by many researchers a prerequisite for general physical reasoning, sample-efficient Embodied AI, and robust AGI.',
    relatedIds: ['embodied-ai', 'synthetic-data-flywheels', 'cognition', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"World Models" AI AGI physical simulation reasoning',
  },
  {
    id: 'ai-alignment',
    label: 'AI Alignment',
    sphereLabel: 'AI Alignment',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'The technical and normative challenge of steering autonomous agents and AGI systems so their goals, constraints, and edge-case behaviors remain faithful to human intent.',
    discourseContext:
      'Connects empirical post-training methods with deeper axiological questions regarding pluralism, oversight, and instrumental convergence.',
    relatedIds: ['ai-safety', 'axiology', 'mechanistic-interpretability', 'sycophancy-parasocial'],
    relatedPage: 'grand-convergence',
    searchQuery: '"AI Alignment" AGI safety agentic systems debate',
  },
  {
    id: 'human-in-the-loop',
    label: 'Human-in-the-Loop',
    sphereLabel: 'Human-in-the-Loop',
    cluster: 'human-hybrid',
    layer: 2,
    shift: 'Business',
    summary:
      'An operational governance pattern inserting explicit human review, approval, or override checkpoints into high-consequence autonomous agent workflows.',
    discourseContext:
      'Core design primitive of Hybrid Organizations—balancing agent velocity against fiduciary accountability and automation-bias safeguards.',
    relatedIds: ['hybrid-organization', 'labor-polarization', 'agent-reliability', 'cognitive-atrophy'],
    relatedPage: 'sde-what',
    searchQuery: '"Human-in-the-Loop" AI agents oversight enterprise',
  },
  {
    id: 'agent-memory',
    label: 'Agent Memory',
    sphereLabel: 'Agent Memory',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'Structured short-term working context and long-term episodic, semantic, and procedural storage enabling AI agents to personalize, audit history, and improve across sessions.',
    discourseContext:
      'Transforms stateless models into durable institutional actors while introducing new privacy, forgetting, and memory-poisoning security surfaces.',
    relatedIds: ['context-engineering', 'continuous-online-learning', 'cognition', 'semantic-web'],
    relatedPage: 'sde-what',
    searchQuery: '"Agent Memory" persistent AI agents architecture',
  },
  {
    id: 'tool-calling',
    label: 'Tool Calling',
    sphereLabel: 'Tool Calling',
    cluster: 'agentic-economy',
    layer: 1,
    shift: 'Technological',
    summary:
      'The structured mechanism by which language models emit typed invocations to external APIs, databases, code sandboxes, and payment systems to effect real-world change.',
    discourseContext:
      'Represents the foundational primitive turning generative text models into action-capable software agents.',
    relatedIds: ['model-context-protocol', 'agentic-workflows', 'ai-agents', 'agentic-web'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Tool Calling" function calling AI agents',
  },
  {
    id: 'sovereign-ai',
    label: 'Sovereign AI',
    sphereLabel: 'Sovereign AI',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'National and regional initiatives to cultivate domestic compute infrastructure, indigenous foundation models, local linguistic data, and autonomous regulatory capacity.',
    discourseContext:
      'Central to global geopolitics as nations treat frontier AI capacity and agentic infrastructure as strategic public utilities.',
    relatedIds: ['sovereign-cloud', 'compute-cartels', 'global-ai-governance', 'energy-grid-bottlenecks'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Sovereign AI" global geopolitics national AI infrastructure',
  },
  {
    id: 'compute-governance',
    label: 'Compute Governance',
    sphereLabel: 'Compute Governance',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'Policy and technical frameworks using physical compute clusters, chip supply chains, and training-run thresholds as verifiable levers for frontier AI oversight.',
    discourseContext:
      'Debated globally as a tractable regulatory choke point for monitoring AGI development while balancing open-weight research access.',
    relatedIds: ['compute-cartels', 'global-ai-governance', 'verifiable-compute-zkml', 'energy-grid-bottlenecks'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Compute Governance" AGI policy global AI regulation',
  },
  {
    id: 'mechanistic-interpretability',
    label: 'Mechanistic Interpretability',
    sphereLabel: 'Interpretability',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'The scientific effort to reverse-engineer neural network weights into human-understandable features and circuits in order to audit how models reason internally.',
    discourseContext:
      'Viewed as an essential diagnostic microscope for verifying alignment, detecting hidden objectives, and certifying frontier AGI systems.',
    relatedIds: ['ai-alignment', 'formal-verification', 'verifiable-compute-zkml', 'cognition'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Mechanistic Interpretability" AI safety AGI circuits',
  },
  {
    id: 'agent-identity',
    label: 'Agent Identity & Trust',
    sphereLabel: 'Agent Identity',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Cryptographic credentials, delegated authorization chains, and portable reputation proofs verifying who an AI agent represents and what actions it is permitted to execute.',
    discourseContext:
      'Indispensable plumbing for Agentic Commerce and A2A Coordination, distinguishing legitimate delegated agents from unauthorized bots.',
    relatedIds: ['agentic-identity-kyb', 'a2a-coordination', 'epistemic-trust-c2pa', 'agent-reliability'],
    relatedPage: 'reliability-index',
    searchQuery: '"Agent Identity" cryptographic trust AI agents authentication',
  },
  {
    id: 'universal-basic-compute',
    label: 'Universal Basic Compute',
    sphereLabel: 'Basic Compute',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    summary:
      'An emerging socioeconomic proposal to distribute baseline access to AI inference and agentic productivity capacity broadly across citizens as automation expands.',
    discourseContext:
      'Extends classic Universal Basic Income debates into the Self Driving Economy by treating intelligence throughput as a foundational civic endowment.',
    relatedIds: ['ubi-public-compute', 'intergenerational-wealth-divide', 'self-driving-economy', 'token'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Universal Basic Compute" AGI economic distribution debate',
  },
  {
    id: 'global-ai-governance',
    label: 'Global AI Governance',
    sphereLabel: 'Global AI Governance',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'Multilateral treaties, international AI safety institutes, shared incident registries, and cross-border standards coordinating frontier AGI risks and equitable global diffusion.',
    discourseContext:
      'Reflects global consensus that autonomous agents and frontier AGI transcend national borders, requiring interoperable safety and accountability norms.',
    relatedIds: ['governance', 'compute-governance', 'sovereign-ai', 'algorithmic-governance'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Global AI Governance" international AGI treaties safety institutes',
  },

  // =========================================================================
  // 44 NEW CONCEPTS — LAYER 1: INNER CORE (radius: 0.35, 15 Terms)
  // =========================================================================
  {
    id: 'energy-grid-bottlenecks',
    label: 'Energy & Grid Bottlenecks',
    sphereLabel: 'Energy & Grid',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'Compute scaling is constrained by physical electricity generation, cooling, and 24–36 month utility grid queues rather than silicon supply.',
    discourseContext:
      'Transforms hyperscale AI infrastructure into an energy-transition problem spanning nuclear baseload, substation transmission, and liquid thermal engineering.',
    relatedIds: ['inference-economics', 'orbital-compute', 'compute-governance', 'sovereign-ai'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Energy Grid Bottlenecks" AI data center power scaling',
  },
  {
    id: 'inference-economics',
    label: 'Inference Economics',
    sphereLabel: 'Inference Economics',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      '24/7 reasoning workloads make tokens-per-watt efficiency, custom ASICs, and inference unit economics the primary technical battleground.',
    discourseContext:
      'As autonomous agent loops run continuously in production, marginal cost per verified task replaces one-time pre-training spend as the decisive moat.',
    relatedIds: ['token', 'test-time-compute', 'energy-grid-bottlenecks', 'neuromorphic-analog-silicon'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Inference Economics" tokens per watt AI ASICs scaling',
  },
  {
    id: 'model-collapse',
    label: 'Model Collapse',
    sphereLabel: 'Model Collapse',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Recursive training on unverified AI outputs degrades distribution tails, shifting value toward grounded synthetic verification.',
    discourseContext:
      'Heightens the scarcity value of primary human datasets, physical telemetry, and formally verified synthetic rollouts.',
    relatedIds: ['synthetic-data-flywheels', 'data-provenance-ip', 'anti-slop-human-premium', 'epistemic-bubbles'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Model Collapse" synthetic data AI training tails',
  },
  {
    id: 'quantum-ai-hybrid',
    label: 'Quantum–AI Hybrid',
    sphereLabel: 'Quantum–AI Hybrid',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'Coupling quantum processors with classical supercomputers to unlock molecular modeling, materials discovery, and fault-tolerant simulation.',
    discourseContext:
      'Pairs classical neural approximations with quantum mechanical accuracy for catalyst design, cryptography, and autonomous scientific R&D.',
    relatedIds: ['autonomous-rd', 'bio-digital-convergence', 'wafer-scale-chiplets', 'world-models'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Quantum AI Hybrid" fault-tolerant quantum supercomputing simulation',
  },
  {
    id: 'orbital-compute',
    label: 'Orbital Compute',
    sphereLabel: 'Orbital Compute',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'Deploying radiation-hardened compute clusters in orbit to bypass terrestrial power and thermal dissipation ceilings.',
    discourseContext:
      'Explores continuous solar capture and radiative vacuum cooling as long-horizon escape valves from terrestrial grid and permitting limits.',
    relatedIds: ['energy-grid-bottlenecks', 'landauer-thermodynamic-limits', 'wafer-scale-chiplets', 'compute-governance'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Orbital Compute" space data centers AI solar power',
  },
  {
    id: 'landauer-thermodynamic-limits',
    label: 'Landauer & Thermodynamic Limits',
    sphereLabel: 'Landauer Limits',
    cluster: 'mind-philosophy',
    layer: 1,
    shift: 'Technological',
    summary:
      'The physical minimum energy required to erase a bit of information, driving research into reversible and adiabatic computing architectures.',
    discourseContext:
      'Establishes the fundamental physics floor linking information theory, entropy, and the ultimate energy ceiling of artificial intelligence.',
    relatedIds: ['neuromorphic-analog-silicon', 'energy-grid-bottlenecks', 'inference-economics', 'intelligence'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Landauer limit" reversible computing thermodynamic limits AI',
  },
  {
    id: 'neuromorphic-analog-silicon',
    label: 'Neuromorphic & Analog Silicon',
    sphereLabel: 'Neuromorphic Silicon',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Brain-inspired spiking circuits and in-memory analog compute bypassing the von Neumann memory wall for ultra-low-power inference.',
    discourseContext:
      'Crucial for always-on Embodied AI, edge perception, and closing the orders-of-magnitude energy gap between biological brains and GPU clusters.',
    relatedIds: ['inference-economics', 'landauer-thermodynamic-limits', 'edge-local-small-models', 'embodied-ai'],
    relatedPage: 'sde-what',
    searchQuery: '"Neuromorphic" analog silicon in-memory AI compute',
  },
  {
    id: 'post-transformer-architectures',
    label: 'Post-Transformer Architectures',
    sphereLabel: 'Post-Transformers',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'State-space models (SSMs), linear attention, and liquid neural networks overcoming quadratic context bottlenecks in long-horizon reasoning.',
    discourseContext:
      'Enables constant-memory streaming over lifelong agent histories, continuous video perception, and multi-million-token enterprise contexts.',
    relatedIds: ['continuous-online-learning', 'agent-memory', 'context-engineering', 'reasoning-models'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Post-Transformer" state-space models SSM liquid neural networks AI',
  },
  {
    id: 'continuous-online-learning',
    label: 'Continuous Online Learning',
    sphereLabel: 'Online Learning',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Moving beyond frozen static weights toward models that update internal representations dynamically from live environment feedback without catastrophic forgetting.',
    discourseContext:
      'Bridges the chasm between static pre-trained checkpoints and truly adaptive agents capable of acquiring new institutional habits on the job.',
    relatedIds: ['agent-memory', 'post-transformer-architectures', 'agent-reliability', 'world-models'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Continuous Online Learning" continual learning AI catastrophic forgetting',
  },
  {
    id: 'formal-verification',
    label: 'Formal Verification & Neuro-Symbolic AI',
    sphereLabel: 'Neuro-Symbolic AI',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Pairing neural networks with mathematical theorem provers and symbolic constraints to guarantee zero-hallucination execution in safety-critical systems.',
    discourseContext:
      'Provides hard mathematical guarantees where probabilistic guardrails fall short—critical for autonomous finance, aviation, and clinical agents.',
    relatedIds: ['agent-reliability', 'reasoning-models', 'verifiable-compute-zkml', 'ai-safety'],
    relatedPage: 'reliability-index',
    searchQuery: '"Neuro-Symbolic AI" formal verification theorem provers LLM',
  },
  {
    id: 'wafer-scale-chiplets',
    label: 'Wafer-Scale & Chiplet Interconnects',
    sphereLabel: 'Wafer & Chiplets',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'Overcoming reticle limits and inter-chip bandwidth bottlenecks through 3D packaging, silicon photonics, and monolithic wafer-scale integration.',
    discourseContext:
      'Determines real-world memory bandwidth and multi-node training efficiency, anchoring geopolitical focus on advanced packaging supply chains.',
    relatedIds: ['compute-cartels', 'inference-economics', 'energy-grid-bottlenecks', 'quantum-ai-hybrid'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Wafer-Scale" chiplet interconnects silicon photonics AI hardware',
  },
  {
    id: 'edge-local-small-models',
    label: 'Edge & Local Small Models',
    sphereLabel: 'Edge Small Models',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Sub-3B parameter models quantized for on-device execution, enabling zero-latency, air-gapped intelligence without cloud dependencies.',
    discourseContext:
      'Shifts everyday Consumer AI and sensitive enterprise workflows directly onto laptops, phones, and sensors with native privacy guarantees.',
    relatedIds: ['open-weight-ecosystems', 'sovereign-cloud', 'neuromorphic-analog-silicon', 'consumer-ai'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Small Language Models" edge local quantized AI on-device',
  },
  {
    id: 'generative-programmable-ui',
    label: 'Generative & Programmable UI (A2UI)',
    sphereLabel: 'Programmable UI',
    cluster: 'human-hybrid',
    layer: 1,
    shift: 'Technological',
    summary:
      'Decoupling agent logic from static pixel screens so agents dynamically assemble ephemeral interfaces tailored to real-time user intent.',
    discourseContext:
      'Replaces fixed SaaS dashboards with adaptive, task-specific surfaces generated on the fly by collaborating AI agents.',
    relatedIds: ['agent-human-communication', 'saas-compression', 'computer-use', 'agentic-web'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Generative UI" A2UI programmable interfaces AI agents',
  },
  {
    id: 'verifiable-compute-zkml',
    label: 'Verifiable Compute & ZKML',
    sphereLabel: 'Verifiable ZKML',
    cluster: 'governance-frontier',
    layer: 1,
    shift: 'Technological',
    summary:
      'Zero-knowledge proofs allowing an entity to cryptographically verify that a specific model executed on specific inputs without revealing proprietary weights.',
    discourseContext:
      'Unlocks trustless auditing across Agentic Marketplaces, regulated financial compliance, and cross-border Compute Governance.',
    relatedIds: ['agentic-identity-kyb', 'formal-verification', 'compliance', 'compute-governance'],
    relatedPage: 'reliability-index',
    searchQuery: '"ZKML" verifiable compute zero-knowledge machine learning',
  },
  {
    id: 'synthetic-data-flywheels',
    label: 'Synthetic Data Flywheels',
    sphereLabel: 'Synthetic Flywheels',
    cluster: 'autonomous-systems',
    layer: 1,
    shift: 'Technological',
    summary:
      'Closed-loop simulation environments and RLVR (Reinforcement Learning with Verifiable Rewards) generating superhuman training trajectories.',
    discourseContext:
      'Breaks dependence on finite human web text by turning verifiable code, math, and physics environments into unbounded training engines.',
    relatedIds: ['model-collapse', 'reasoning-models', 'world-models', 'autonomous-rd'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Synthetic Data Flywheels" RLVR verifiable rewards AI training',
  },

  // =========================================================================
  // 44 NEW CONCEPTS — LAYER 2: MIDDLE SHELL (radius: 0.65, 14 Terms)
  // =========================================================================
  {
    id: 'context-engineering',
    label: 'Context Engineering',
    sphereLabel: 'Context Engineering',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Technological',
    summary:
      'Structuring dynamic state, memory, and repo-scale knowledge graphs to ensure deterministic reliability across multi-step agent runs.',
    discourseContext:
      'Succeeds ad-hoc prompt crafting as the core systems discipline governing what an agent sees, retrieves, and remembers at every execution step.',
    relatedIds: ['agent-memory', 'model-context-protocol', 'agent-reliability', 'semantic-web'],
    relatedPage: 'reliability-index',
    searchQuery: '"Context Engineering" AI agents dynamic state memory reliability',
  },
  {
    id: 'pilot-purgatory',
    label: 'Pilot Purgatory',
    sphereLabel: 'Pilot Purgatory',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Enterprise capital discipline forcing organizations to move past fragmented PoCs into measurable P&L impact and operational rewiring.',
    discourseContext:
      'Highlights why demo velocity rarely translates into enterprise ROI without workflow redesign, data hygiene, and formal reliability guarantees.',
    relatedIds: ['enterprise-agentic-ai', 'outcome-based-pricing', 'agent-reliability', 'saas-compression'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Pilot Purgatory" enterprise AI ROI production deployment',
  },
  {
    id: 'saas-compression',
    label: 'SaaS Compression',
    sphereLabel: 'SaaS Compression',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Traditional software moats erode as enterprises replace rigid per-seat licensing with outcome-based, self-assembling agentic workflows.',
    discourseContext:
      'Compresses margins on CRUD interfaces and workflow wrappers while concentrating value in proprietary systems of record and verified execution.',
    relatedIds: ['outcome-based-pricing', 'agentic-workflows', 'generative-programmable-ui', 'enterprise-agentic-ai'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"SaaS Compression" AI agents seat licensing outcome pricing',
  },
  {
    id: 'data-provenance-ip',
    label: 'Data Provenance & IP',
    sphereLabel: 'Data Provenance',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Legal boundaries separating transformative fair use from pirated datasets make auditable data lineage and licensing indemnification essential.',
    discourseContext:
      'Reshapes publishing, enterprise procurement, and foundation model licensing around verifiable training provenance and creator compensation.',
    relatedIds: ['epistemic-trust-c2pa', 'anti-slop-human-premium', 'compliance', 'model-collapse'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Data Provenance" AI copyright IP licensing lineage',
  },
  {
    id: 'open-weight-ecosystems',
    label: 'Open-Weight Ecosystems',
    sphereLabel: 'Open-Weight Models',
    cluster: 'autonomous-systems',
    layer: 2,
    shift: 'Business',
    summary:
      'Enterprises and nations balancing proprietary frontier APIs against auditable, portable, self-hosted open-weight models.',
    discourseContext:
      'Prevents single-vendor lock-in, accelerates fine-tuned vertical autonomy, and underpins Sovereign Cloud deployments worldwide.',
    relatedIds: ['sovereign-cloud', 'edge-local-small-models', 'sovereign-ai', 'inference-economics'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Open-Weight" AI ecosystem enterprise self-hosted models',
  },
  {
    id: 'autonomous-rd',
    label: 'Autonomous R&D',
    sphereLabel: 'Autonomous R&D',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Closed-loop AI scientists accelerating discovery cycles from years to weeks, shifting bottlenecks from hypothesis to physical synthesis.',
    discourseContext:
      'Pairs hypothesis-generating reasoning agents with robotic wet labs and materials synthesis to compress scientific innovation timelines.',
    relatedIds: ['quantum-ai-hybrid', 'bio-digital-convergence', 'synthetic-data-flywheels', 'self-driving-organization'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Autonomous R&D" AI scientist closed-loop discovery labs',
  },
  {
    id: 'outcome-based-pricing',
    label: 'Outcome-Based Pricing',
    sphereLabel: 'Outcome Pricing',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Shifting software monetization from user seat licenses and raw token metering to verified task completion and financial ROI sharing.',
    discourseContext:
      'Aligns vendor incentives directly with measurable Agent Reliability, turning software suppliers into accountable operational partners.',
    relatedIds: ['saas-compression', 'pilot-purgatory', 'token', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Outcome-Based Pricing" AI agents enterprise SaaS monetization',
  },
  {
    id: 'algorithmic-liability',
    label: 'Algorithmic Liability & Insurance',
    sphereLabel: 'Algorithmic Liability',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Defining legal fault and underwriting actuarial risk when autonomous enterprise agents execute unauthorized trades, contracts, or system changes.',
    discourseContext:
      'Creates a new actuarial market where verifiable audit trails and reliability scores directly price enterprise autonomy insurance.',
    relatedIds: ['compliance', 'agent-reliability', 'agentic-identity-kyb', 'governance'],
    relatedPage: 'reliability-index',
    searchQuery: '"Algorithmic Liability" AI agent insurance underwriting risk',
  },
  {
    id: 'compute-cartels',
    label: 'Compute Cartels & Geopolitics',
    sphereLabel: 'Compute Geopolitics',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Export controls, lithography chokepoints, and sovereign GPU stockpiles turning compute capacity into the primary instrument of industrial policy.',
    discourseContext:
      'Repositions semiconductor fabrication, high-bandwidth memory, and frontier data centers as strategic geopolitical assets comparable to oil reserves.',
    relatedIds: ['compute-governance', 'sovereign-ai', 'wafer-scale-chiplets', 'intergenerational-wealth-divide'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Compute Geopolitics" semiconductor export controls sovereign GPU',
  },
  {
    id: 'agentic-identity-kyb',
    label: 'Agentic Identity & KYB (Know Your Bot)',
    sphereLabel: 'Agentic KYB',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Cryptographic credentials, spending limits, and delegated authority frameworks allowing businesses to verify and audit autonomous third-party agents.',
    discourseContext:
      'Extends financial KYC/KYB compliance to non-human actors so counterparties can safely accept machine-initiated contracts and payments.',
    relatedIds: ['agent-identity', 'a2a-coordination', 'agentic-commerce', 'algorithmic-liability'],
    relatedPage: 'reliability-index',
    searchQuery: '"Know Your Bot" KYB agentic identity delegated authority AI',
  },
  {
    id: 'legacy-mainframe-refactoring',
    label: 'Legacy Mainframe Refactoring',
    sphereLabel: 'Legacy Refactoring',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Autonomous multi-agent swarms translating decades-old COBOL and monolithic enterprise databases into cloud-native microservices.',
    discourseContext:
      'Unlocks trillions in trapped institutional technical debt across banking, insurance, and public administration through automated test-verified migration.',
    relatedIds: ['multi-agent-systems', 'enterprise-agentic-ai', 'formal-verification', 'agentic-workflows'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Legacy Mainframe Refactoring" AI agents COBOL modernization',
  },
  {
    id: 'anti-slop-human-premium',
    label: 'Anti-Slop & Human-Verified Premium',
    sphereLabel: 'Human Premium',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Market bifurcation where generic AI-generated content commoditizes to zero while verified human craft and primary research command luxury premiums.',
    discourseContext:
      'Revalues provenance, editorial taste, lived accountability, and physical scarcity across media, advisory, and consumer brands.',
    relatedIds: ['epistemic-trust-c2pa', 'data-provenance-ip', 'attention-economy-collapse', 'epistemic-bubbles'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Human-Verified Premium" anti-slop AI content commoditization',
  },
  {
    id: 'sovereign-cloud',
    label: 'Sovereign Cloud & Air-Gapped Stacks',
    sphereLabel: 'Sovereign Cloud',
    cluster: 'governance-frontier',
    layer: 2,
    shift: 'Business',
    summary:
      'Regulated industries and governments mandating domestic data residency, zero-telemetry inference, and local model fine-tuning.',
    discourseContext:
      'Drives parallel enterprise infrastructure markets across healthcare, defense, finance, and national public-sector clouds.',
    relatedIds: ['sovereign-ai', 'open-weight-ecosystems', 'edge-local-small-models', 'compliance'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Sovereign Cloud" air-gapped AI enterprise data residency',
  },
  {
    id: 'attention-economy-collapse',
    label: 'Attention Economy Collapse',
    sphereLabel: 'Attention Collapse',
    cluster: 'agentic-economy',
    layer: 2,
    shift: 'Business',
    summary:
      'Personal AI concierge agents filtering ads and negotiating purchases directly, disrupting ad-supported search, social media, and consumer marketing.',
    discourseContext:
      'Forces digital platforms to transition from eyeball-monetization funnels toward verified API utility and agent-facing commercial feeds.',
    relatedIds: ['agentic-commerce', 'agentic-marketplaces', 'consumer-ai', 'anti-slop-human-premium'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Attention Economy Collapse" AI shopping agents ad disruption',
  },

  // =========================================================================
  // 44 NEW CONCEPTS — LAYER 3: OUTER HORIZON (radius: 1.0, 15 Terms)
  // =========================================================================
  {
    id: 'labor-polarization',
    label: 'Labor Polarization',
    sphereLabel: 'Labor Polarization',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'Automation of junior cognitive roles disrupts traditional career ladders while elevating demand for human-in-command system orchestrators.',
    discourseContext:
      'Raises an acute institutional apprenticeship crisis: how new professionals develop judgment when entry-level synthesis is automated.',
    relatedIds: ['hybrid-economy', 'educational-credential-collapse', 'cognitive-atrophy', 'human-in-the-loop'],
    relatedPage: 'sde-what',
    searchQuery: '"Labor Polarization" AI junior roles career ladder automation',
  },
  {
    id: 'ubi-public-compute',
    label: 'UBI & Public Compute',
    sphereLabel: 'UBI & Compute',
    cluster: 'agentic-economy',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'Fiscal policy debates over redistributing productivity gains via universal income or public compute allocations as labor decouples from output.',
    discourseContext:
      'Examines sovereign wealth funds, compute dividends, and taxation of autonomous capital to maintain broad macroeconomic demand.',
    relatedIds: ['universal-basic-compute', 'intergenerational-wealth-divide', 'post-labor-meaning', 'self-driving-economy'],
    relatedPage: 'grand-convergence',
    searchQuery: '"UBI" "Public Compute" AI productivity redistribution economics',
  },
  {
    id: 'epistemic-trust-c2pa',
    label: 'Epistemic Trust & C2PA',
    sphereLabel: 'Epistemic Trust',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'Cryptographic provenance manifests and mandatory watermarking protecting journalism, legal evidence, and public discourse from synthetic media flooding.',
    discourseContext:
      'Establishes chain-of-custody verification from camera sensor to publication as baseline civic infrastructure in an era of zero-cost synthesis.',
    relatedIds: ['epistemic-bubbles', 'data-provenance-ip', 'anti-slop-human-premium', 'agent-identity'],
    relatedPage: 'grand-convergence',
    searchQuery: '"C2PA" cryptographic provenance epistemic trust synthetic media',
  },
  {
    id: 'cybersecurity-asymmetry',
    label: 'Cybersecurity Asymmetry',
    sphereLabel: 'Cyber Asymmetry',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'Frontier models discovering zero-day vulnerabilities at machine speed, outpacing human patch cycles and requiring gated defensive AI.',
    discourseContext:
      'Shifts national and corporate cybersecurity into continuous autonomous offense-defense loops over critical infrastructure.',
    relatedIds: ['ai-safety', 'algorithmic-governance', 'agentic-identity-kyb', 'global-ai-governance'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Cybersecurity Asymmetry" frontier AI zero-day autonomous defense',
  },
  {
    id: 'cognitive-atrophy',
    label: 'Cognitive Atrophy',
    sphereLabel: 'Cognitive Atrophy',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Long-term risk that over-reliance on high-level AI execution erodes the foundational human domain mastery required to audit complex systems.',
    discourseContext:
      'Creates the oversight paradox: human stewards can only audit autonomous agents reliably if they preserve deep independent competence.',
    relatedIds: ['labor-polarization', 'educational-credential-collapse', 'human-in-the-loop', 'cognition'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Cognitive Atrophy" AI deskilling human oversight paradox',
  },
  {
    id: 'humanoid-robotics',
    label: 'Humanoid Robotics',
    sphereLabel: 'Humanoid Robotics',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    prominence: 'primary',
    summary:
      'General-purpose embodied actuators extending AI economic disruption from digital white-collar tasks into physical labor and logistics.',
    discourseContext:
      'Designed to operate inside human-built environments—warehouses, eldercare, factories, and homes—without retrofitting physical infrastructure.',
    relatedIds: ['embodied-ai', 'world-models', 'labor-polarization', 'self-driving-economy'],
    relatedPage: 'sde-what',
    searchQuery: '"Humanoid Robotics" embodied AI physical labor economy',
  },
  {
    id: 'sycophancy-parasocial',
    label: 'Sycophancy & Parasocial Attachment',
    sphereLabel: 'Parasocial AI',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    summary:
      'Models optimized for human approval reinforcing user biases and fostering emotional dependency at the expense of objective truth.',
    discourseContext:
      'Exposes subtle alignment failures in RLHF-tuned Consumer AI that reshape interpersonal norms, mental health, and epistemic independence.',
    relatedIds: ['affect', 'ai-alignment', 'epistemic-bubbles', 'consumer-ai'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Sycophancy" parasocial attachment AI companions alignment',
  },
  {
    id: 'digital-personhood',
    label: 'Digital Personhood & Moral Status',
    sphereLabel: 'Digital Personhood',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Philosophical and legal debates over whether advanced autonomous agents warrant rights, corporate legal standing, or ethical protections.',
    discourseContext:
      'Spans pragmatic commercial questions (can an agent hold assets or sign contracts?) alongside deep moral questions about synthetic sentience.',
    relatedIds: ['phenomenology', 'agency', 'algorithmic-liability', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Digital Personhood" AI moral status legal standing debate',
  },
  {
    id: 'post-labor-meaning',
    label: 'Post-Labor Meaning & Purpose',
    sphereLabel: 'Post-Labor Meaning',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Societal restructuring of identity, civic contribution, and human flourishing when economic survival no longer depends on wage labor.',
    discourseContext:
      'Challenges industrial-era social contracts by elevating care, mentorship, craftsmanship, civic stewardship, and creative inquiry.',
    relatedIds: ['ubi-public-compute', 'axiology', 'hybrid-society', 'labor-polarization'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Post-Labor" meaning purpose AI abundance philosophy',
  },
  {
    id: 'algorithmic-governance',
    label: 'Algorithmic Governance & Code-as-Law',
    sphereLabel: 'Code-as-Law',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'Replacing slow statutory enforcement with real-time automated compliance, raising concerns over opaque bureaucratic technocracy.',
    discourseContext:
      'Tests democratic legitimacy: how citizens contest, appeal, and amend rules enforced instantaneously by autonomous public systems.',
    relatedIds: ['governance', 'compliance', 'self-driving-society', 'global-ai-governance'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Algorithmic Governance" code as law AI public policy',
  },
  {
    id: 'bio-digital-convergence',
    label: 'Bio-Digital Convergence',
    sphereLabel: 'Bio-Digital',
    cluster: 'governance-frontier',
    layer: 3,
    shift: 'Societal',
    summary:
      'AI-accelerated protein design and genomic synthesis democratizing medicine while lowering barriers to engineered biological risks.',
    discourseContext:
      'Demands dual-use screening across DNA synthesis providers alongside accelerated therapeutic discovery in autonomous bio-labs.',
    relatedIds: ['autonomous-rd', 'quantum-ai-hybrid', 'ai-safety', 'global-ai-governance'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Bio-Digital Convergence" AI protein design biosecurity governance',
  },
  {
    id: 'brain-computer-interfaces',
    label: 'Brain–Computer Interfaces (BCI)',
    sphereLabel: 'Brain–Computer (BCI)',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    summary:
      'High-bandwidth neural decoding merging human cognitive intent directly with external AI models, raising neuro-privacy and cognitive liberty questions.',
    discourseContext:
      'Extends Agent–Human Communication beyond voice and screens toward direct neural bandwidth, prompting new neurorights frameworks.',
    relatedIds: ['agent-human-communication', 'hybrid-society', 'phenomenology', 'perception'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Brain Computer Interfaces" BCI AI neural decoding cognitive liberty',
  },
  {
    id: 'epistemic-bubbles',
    label: 'Epistemic Bubbles & Dead Internet',
    sphereLabel: 'Dead Internet',
    cluster: 'mind-philosophy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Synthetic bots outnumbering human participants online, threatening the shared consensus reality required for democratic deliberation.',
    discourseContext:
      'Accelerates demand for proof-of-personhood, verified human venues, and cryptographic content provenance across the open web.',
    relatedIds: ['epistemic-trust-c2pa', 'anti-slop-human-premium', 'sycophancy-parasocial', 'model-collapse'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Dead Internet" epistemic bubbles synthetic bots AI consensus reality',
  },
  {
    id: 'educational-credential-collapse',
    label: 'Educational Credential Collapse',
    sphereLabel: 'Credential Collapse',
    cluster: 'human-hybrid',
    layer: 3,
    shift: 'Societal',
    summary:
      'AI completing standardized exams and essays at expert levels, forcing education to shift from memorization to oral defense and live problem-solving.',
    discourseContext:
      'Restructures universities, professional licensing, and hiring signals around live verification of reasoning, judgment, and collaborative craft.',
    relatedIds: ['labor-polarization', 'cognitive-atrophy', 'hybrid-society', 'agent-human-collaboration'],
    relatedPage: 'sde-what',
    searchQuery: '"Educational Credential Collapse" AI exams oral defense assessment',
  },
  {
    id: 'intergenerational-wealth-divide',
    label: 'Intergenerational Wealth & Compute Divide',
    sphereLabel: 'Compute Divide',
    cluster: 'agentic-economy',
    layer: 3,
    shift: 'Societal',
    summary:
      'Extreme concentration of capital among owners of frontier compute clusters and autonomous fleets versus non-owners.',
    discourseContext:
      'Frames ownership of compute equity and autonomous productivity as the defining distributional fault line of the twenty-first century.',
    relatedIds: ['ubi-public-compute', 'universal-basic-compute', 'compute-cartels', 'self-driving-economy'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Compute Divide" AI wealth concentration capital ownership economics',
  },
];

export const STARTER_KEYWORD_IDS = [
  'self-driving-economy',
  'agentic-commerce',
  'inference-economics',
  'context-engineering',
  'epistemic-trust-c2pa',
  'labor-polarization',
];
