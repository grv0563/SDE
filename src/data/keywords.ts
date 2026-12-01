import type { ClusterId, KeywordNode, PageId } from '../types/discourse';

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

export const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  'sde-what': 'SDE: What',
  'disruption-patterns': 'AI Disruption Patterns',
  'grand-convergence': 'Grand Convergence',
  'reliability-index': 'Agent Reliability Index',
  about: 'About',
  contact: 'Contact',
};

export function getGoogleResearchUrl(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export const KEYWORDS: KeywordNode[] = [
  {
    id: 'self-driving-economy',
    label: 'Self Driving Economy',
    sphereLabel: 'Self Driving Economy',
    cluster: 'autonomous-systems',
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
    prominence: 'primary',
    summary:
      'End-to-end commercial discovery, evaluation, negotiation, purchasing, and post-sale fulfillment delegated by consumers or businesses to authorized AI agents.',
    discourseContext:
      'Disrupts search advertising, checkout funnels, and brand loyalty as purchasing decisions compress into structured constraint satisfaction.',
    relatedIds: ['agentic-marketplaces', 'consumer-ai', 'agentic-web', 'token'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Commerce" AI shopping agents payments',
  },
  {
    id: 'agent-human-communication',
    label: 'Agent–Human Communication',
    sphereLabel: 'Agent–Human Comm.',
    cluster: 'human-hybrid',
    summary:
      'The protocols, linguistic interfaces, uncertainty disclosures, and shared mental models through which humans convey intent to agents and receive legible rationales in return.',
    discourseContext:
      'Poor calibration in agent-human communication creates automation bias or distrust; clarity of intent and provenance is foundational to safe delegation.',
    relatedIds: ['agent-human-collaboration', 'hybrid-organization', 'perception', 'agent-reliability'],
    relatedPage: 'sde-what',
    searchQuery: 'human AI agent communication interaction protocols',
  },
  {
    id: 'agent-human-collaboration',
    label: 'Agent–Human Collaboration',
    sphereLabel: 'Agent–Human Collab.',
    cluster: 'human-hybrid',
    summary:
      'Coordinated joint work in which humans contribute contextual judgment, ethical framing, and novel synthesis while AI agents contribute scale, recall, simulation, and execution.',
    discourseContext:
      'Moves past passive command-response tooling toward reciprocal workflows with clear handoffs, checkpoints, and shared accountability.',
    relatedIds: ['agent-human-communication', 'hybrid-economy', 'hybrid-society', 'agent-taxonomy'],
    relatedPage: 'sde-what',
    searchQuery: 'human AI agent collaboration workflow research',
  },
  {
    id: 'agent-taxonomy',
    label: 'Agent Taxonomy',
    sphereLabel: 'Agent Taxonomy',
    cluster: 'human-hybrid',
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
    summary:
      'Production-grade multi-agent systems embedded within corporate ERP, CRM, engineering, and treasury infrastructure under strict auditability, access controls, and SLA guarantees.',
    discourseContext:
      'Represents the core bottleneck of current enterprise AI adoption: bridging experimental demos to repeatable, compliant production reliability.',
    relatedIds: ['enterprise-ai', 'agentic-organization', 'agent-reliability', 'compliance'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Enterprise Agentic AI" production deployment governance',
  },
  {
    id: 'enterprise-ai',
    label: 'Enterprise AI',
    sphereLabel: 'Enterprise AI',
    cluster: 'agentic-economy',
    summary:
      'The broader institutional deployment of predictive models, retrieval architectures, analytics, and automated reasoning across commercial organizations.',
    discourseContext:
      'Historically centered on decision support and insights, Enterprise AI is rapidly refactoring around action-capable agentic workflows.',
    relatedIds: ['enterprise-agentic-ai', 'consumer-ai', 'compliance', 'governance'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Enterprise AI" transformation agentic workflows',
  },
  {
    id: 'consumer-ai',
    label: 'Consumer AI',
    sphereLabel: 'Consumer AI',
    cluster: 'agentic-economy',
    summary:
      'Personal AI companions, assistants, and delegated consumer agents serving everyday life—spanning search, travel, household logistics, learning, and retail.',
    discourseContext:
      'Drives behavioral shifts in how individuals interface with the open web, moving from manual browsing to intent delegation.',
    relatedIds: ['agentic-commerce', 'agent-taxonomy', 'agentic-web', 'enterprise-ai'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Consumer AI" personal agents everyday adoption',
  },
  {
    id: 'agency',
    label: 'Agency',
    sphereLabel: 'Agency',
    cluster: 'mind-philosophy',
    prominence: 'primary',
    summary:
      'The capacity of an entity to form or enact intentions, evaluate counterfactual paths, and exercise causal authorship over outcomes in an uncertain world.',
    discourseContext:
      'Separates passive statistical intelligence from consequential action—forcing philosophy, law, and computer science to redefine delegated responsibility.',
    relatedIds: ['agents', 'intelligence', 'cognition', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'philosophy of agency AI systems autonomous agents',
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    sphereLabel: 'Intelligence',
    cluster: 'mind-philosophy',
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
    summary:
      'The active sensory and multimodal grounding process through which biological minds or AI agents construct structured representations from raw environmental signals.',
    discourseContext:
      'Grounding language models in real-time multimodal perception is essential for transitioning agents from text sandboxes into physical and economic reality.',
    relatedIds: ['cognition', 'phenomenology', 'ai-agents', 'semantic-web'],
    relatedPage: 'grand-convergence',
    searchQuery: 'multimodal perception grounded AI agents philosophy',
  },
  {
    id: 'cognition',
    label: 'Cognition',
    sphereLabel: 'Cognition',
    cluster: 'mind-philosophy',
    summary:
      'The internal processes of representation, working memory, abstraction, inference, planning, and metacognitive self-monitoring that organize intelligent behavior.',
    discourseContext:
      'Debates examine how test-time compute, symbolic verification, and neural architectures approximate or diverge from human cognitive architecture.',
    relatedIds: ['intelligence', 'perception', 'phenomenology', 'affect'],
    relatedPage: 'grand-convergence',
    searchQuery: 'machine cognition cognitive architecture AI reasoning',
  },
  {
    id: 'phenomenology',
    label: 'Phenomenology',
    sphereLabel: 'Phenomenology',
    cluster: 'mind-philosophy',
    summary:
      'The philosophical study of lived, first-person subjective experience and intentionality—asking what it is like to experience a world from within.',
    discourseContext:
      'As AI systems display fluent linguistic reflection, phenomenology anchors rigorous boundaries between functional simulation and subjective consciousness.',
    relatedIds: ['affect', 'perception', 'cognition', 'axiology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'phenomenology artificial intelligence consciousness debate',
  },
  {
    id: 'affect',
    label: 'Affect',
    sphereLabel: 'Affect',
    cluster: 'mind-philosophy',
    summary:
      'Valenced motivational states, emotions, and salience signals that anchor biological priorities, social trust, and value weighting under uncertainty.',
    discourseContext:
      'In hybrid societies, affective computing raises both opportunities for humane interfaces and risks of synthetic emotional manipulation.',
    relatedIds: ['phenomenology', 'axiology', 'agent-human-communication', 'cognition'],
    relatedPage: 'grand-convergence',
    searchQuery: 'affective computing emotion AI alignment discourse',
  },
  {
    id: 'axiology',
    label: 'Axiology',
    sphereLabel: 'Axiology',
    cluster: 'mind-philosophy',
    summary:
      'The formal theory of value—examining what societies deem intrinsically worthwhile, ethical, fair, or desirable when encoding objectives into autonomous systems.',
    discourseContext:
      'Because optimization amplifies whatever metric it targets, axiology sits at the center of AI alignment, public governance, and economic objective design.',
    relatedIds: ['ai-safety', 'governance', 'agency', 'phenomenology'],
    relatedPage: 'grand-convergence',
    searchQuery: 'axiology value theory AI alignment ethics',
  },
  {
    id: 'governance',
    label: 'Governance',
    sphereLabel: 'Governance',
    cluster: 'governance-frontier',
    prominence: 'primary',
    summary:
      'The institutional rules, oversight mechanisms, audit rights, liability frameworks, and democratic checks that steer how autonomous systems operate in public and private domains.',
    discourseContext:
      'Effective AI governance balances innovation velocity with enforceable accountability across borders, compute clusters, and agent deployments.',
    relatedIds: ['compliance', 'ai-safety', 'agent-reliability', 'self-driving-society'],
    relatedPage: 'grand-convergence',
    searchQuery: 'AI governance agentic systems policy framework',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    sphereLabel: 'Compliance',
    cluster: 'governance-frontier',
    summary:
      'Verifiable adherence of AI agents and enterprise deployments to statutory law, fiduciary obligations, data privacy mandates, and domain-specific audit standards.',
    discourseContext:
      'Shifts from periodic manual attestation toward continuous, machine-checkable policy enforcement embedded directly inside agent execution loops.',
    relatedIds: ['governance', 'enterprise-agentic-ai', 'agent-reliability', 'ai-safety'],
    relatedPage: 'reliability-index',
    searchQuery: 'AI compliance agentic AI regulatory auditing',
  },
  {
    id: 'singularity',
    label: 'Singularity',
    sphereLabel: 'Singularity',
    cluster: 'governance-frontier',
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
    prominence: 'primary',
    summary:
      'Artificial General Intelligence—systems matching or surpassing skilled human capability across the broad spectrum of economically valuable cognitive tasks.',
    discourseContext:
      'Current debate focuses on operational definitions, economic labor impact, evaluation benchmarks, and whether capability scaling alone yields reliable general agency.',
    relatedIds: ['asi', 'intelligence', 'singularity', 'ai-safety'],
    relatedPage: 'grand-convergence',
    searchQuery: 'AGI Artificial General Intelligence mainstream debate',
  },
  {
    id: 'asi',
    label: 'ASI',
    sphereLabel: 'ASI',
    cluster: 'governance-frontier',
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
    prominence: 'primary',
    summary:
      'The engineering, mathematical, and socio-technical discipline dedicated to ensuring advanced AI and autonomous agents remain aligned, controllable, robust, and free from catastrophic failure.',
    discourseContext:
      'Spans mechanistic interpretability, red-teaming, formal guardrails, sandboxing, and multi-agent systemic risk mitigation.',
    relatedIds: ['agent-reliability', 'governance', 'axiology', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"AI Safety" alignment agentic systems research',
  },
  {
    id: 'agentic-web',
    label: 'Agentic Web',
    sphereLabel: 'Agentic Web',
    cluster: 'agentic-economy',
    prominence: 'primary',
    summary:
      'The next architectural layer of the internet designed natively for software agents—featuring structured tool registries, authenticated identity, capability negotiation, and machine-readable protocols.',
    discourseContext:
      'Re-architects a web historically built for human eyeballs and clicks into an execution substrate for autonomous actors.',
    relatedIds: ['semantic-web', 'a2a-coordination', 'agentic-marketplaces', 'agentic-commerce'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Web" protocol architecture AI agents',
  },
  {
    id: 'semantic-web',
    label: 'Semantic Web',
    sphereLabel: 'Semantic Web',
    cluster: 'agentic-economy',
    summary:
      'The foundational vision of machine-interpretable linked data, ontologies, and formal schemas enabling software to reason unambiguously over web knowledge.',
    discourseContext:
      'Long constrained by manual markup friction, Semantic Web principles are experiencing a renaissance as structured grounding for reliable AI agents.',
    relatedIds: ['agentic-web', 'perception', 'a2a-coordination', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Semantic Web" knowledge graphs Agentic Web AI',
  },
  {
    id: 'a2a-coordination',
    label: 'A2A Communication & Coordination',
    sphereLabel: 'A2A Coordination',
    cluster: 'agentic-economy',
    prominence: 'primary',
    summary:
      'Agent-to-Agent protocols enabling heterogeneous AI systems across different organizations to authenticate, discover skills, delegate subtasks, resolve conflicts, and settle outcomes.',
    discourseContext:
      'Standardized A2A coordination is to the Self Driving Economy what TCP/IP and SWIFT were to the information and financial eras.',
    relatedIds: ['agentic-web', 'agentic-marketplaces', 'agent-reliability', 'token'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"A2A" agent to agent communication coordination protocol AI',
  },
  {
    id: 'agent-reliability',
    label: 'Agent Reliability',
    sphereLabel: 'Agent Reliability',
    cluster: 'governance-frontier',
    prominence: 'primary',
    summary:
      'The measurable consistency, factual calibration, policy adherence, and recovery resilience of an AI agent executing consequential multi-step workflows under real-world drift.',
    discourseContext:
      'Compounding error rates across multi-step loops make Agent Reliability the primary engineering gate separating experimental demos from autonomous economic infrastructure.',
    relatedIds: ['ai-safety', 'compliance', 'enterprise-agentic-ai', 'a2a-coordination'],
    relatedPage: 'reliability-index',
    searchQuery: '"Agent Reliability" benchmark evaluation AI agents',
  },
  {
    id: 'token',
    label: 'Token',
    sphereLabel: 'Token',
    cluster: 'agentic-economy',
    summary:
      'Both the atomic computational unit of language-model inference (metered cognitive work) and the programmable economic unit of metered settlement across autonomous networks.',
    discourseContext:
      'As inference costs fall and agentic volume surges, token throughput and token pricing become primary macroeconomic indicators of machine productivity.',
    relatedIds: ['autonomous-economy', 'agentic-commerce', 'a2a-coordination', 'test-time-compute'],
    relatedPage: 'disruption-patterns',
    searchQuery: 'AI token economics inference compute agentic economy',
  },
  {
    id: 'multi-agent-systems',
    label: 'Multi-Agent Systems',
    sphereLabel: 'Multi-Agent Systems',
    cluster: 'autonomous-systems',
    prominence: 'primary',
    summary:
      'Coordinated ensembles of specialized AI agents that decompose goals, exchange state, critique outputs, and resolve complex workflows beyond any single model’s span.',
    discourseContext:
      'Shifts engineering focus from monolithic model prompting toward orchestration topologies, consensus verification, and emergent coordination dynamics.',
    relatedIds: ['a2a-coordination', 'agentic-workflows', 'ai-agents', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Multi-Agent Systems" AI orchestration discourse',
  },
  {
    id: 'model-context-protocol',
    label: 'Model Context Protocol (MCP)',
    sphereLabel: 'MCP',
    cluster: 'agentic-economy',
    prominence: 'primary',
    summary:
      'An open interoperability standard connecting AI agents and foundation models cleanly to external tools, enterprise data stores, and live operational context.',
    discourseContext:
      'Widely compared to a universal USB-C port for agentic software, MCP eliminates brittle bespoke integrations across the emerging Agentic Web.',
    relatedIds: ['tool-calling', 'agentic-web', 'a2a-coordination', 'enterprise-agentic-ai'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Model Context Protocol" MCP AI agents standard',
  },
  {
    id: 'computer-use',
    label: 'Computer Use',
    sphereLabel: 'Computer Use',
    cluster: 'autonomous-systems',
    summary:
      'The capability of multimodal AI agents to perceive live screens and operate graphical user interfaces directly through cursor, keyboard, and browser actions.',
    discourseContext:
      'Unlocks legacy enterprise and consumer software lacking APIs while raising urgent sandboxing, prompt-injection, and permission challenges.',
    relatedIds: ['ai-agents', 'perception', 'agentic-workflows', 'agent-reliability'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Computer Use" AI agents GUI automation',
  },
  {
    id: 'reasoning-models',
    label: 'Reasoning Models',
    sphereLabel: 'Reasoning Models',
    cluster: 'mind-philosophy',
    prominence: 'primary',
    summary:
      'Frontier AI systems trained via reinforcement learning to generate structured internal deliberation chains, verify intermediate hypotheses, and solve hard multi-step problems.',
    discourseContext:
      'Marked a decisive global inflection point in AGI discourse by demonstrating reliable gains on mathematics, code verification, and scientific planning.',
    relatedIds: ['test-time-compute', 'cognition', 'agi', 'world-models'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Reasoning Models" AI AGI deliberation scaling',
  },
  {
    id: 'test-time-compute',
    label: 'Test-Time Compute',
    sphereLabel: 'Test-Time Compute',
    cluster: 'mind-philosophy',
    summary:
      'A scaling paradigm that improves problem-solving accuracy by allocating additional compute during inference—enabling search, self-critique, and verification before committing an action.',
    discourseContext:
      'Redefines global compute economics by trading latency and token expenditure for higher reliability on high-stakes autonomous decisions.',
    relatedIds: ['reasoning-models', 'token', 'agent-reliability', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Test-Time Compute" inference scaling AGI AI',
  },
  {
    id: 'agentic-workflows',
    label: 'Agentic Workflows',
    sphereLabel: 'Agentic Workflows',
    cluster: 'agentic-economy',
    summary:
      'Iterative, stateful execution architectures combining planning, tool invocation, reflection, and deterministic guardrails to automate end-to-end business processes.',
    discourseContext:
      'Forms the practical bridge between single-prompt copilots and fully autonomous Self Driving Organizations.',
    relatedIds: ['multi-agent-systems', 'tool-calling', 'enterprise-agentic-ai', 'human-in-the-loop'],
    relatedPage: 'disruption-patterns',
    searchQuery: '"Agentic Workflows" enterprise AI automation patterns',
  },
  {
    id: 'embodied-ai',
    label: 'Embodied AI',
    sphereLabel: 'Embodied AI',
    cluster: 'autonomous-systems',
    prominence: 'primary',
    summary:
      'AI agents grounded in physical robotics, autonomous vehicles, industrial manipulators, and humanoid platforms capable of perceiving and acting in real-world environments.',
    discourseContext:
      'Extends the Self Driving Economy beyond digital knowledge work into logistics, manufacturing, agriculture, and physical infrastructure.',
    relatedIds: ['world-models', 'perception', 'self-driving-economy', 'ai-agents'],
    relatedPage: 'sde-what',
    searchQuery: '"Embodied AI" physical AI robotics agents',
  },
  {
    id: 'world-models',
    label: 'World Models',
    sphereLabel: 'World Models',
    cluster: 'mind-philosophy',
    summary:
      'Learned internal simulators of physical, spatial, and causal dynamics that allow an AI agent to predict how environments respond to candidate actions before executing them.',
    discourseContext:
      'Considered by many researchers a prerequisite for general physical reasoning, sample-efficient Embodied AI, and robust AGI.',
    relatedIds: ['embodied-ai', 'perception', 'cognition', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"World Models" AI AGI physical simulation reasoning',
  },
  {
    id: 'ai-alignment',
    label: 'AI Alignment',
    sphereLabel: 'AI Alignment',
    cluster: 'governance-frontier',
    prominence: 'primary',
    summary:
      'The technical and normative challenge of steering autonomous agents and AGI systems so their goals, constraints, and edge-case behaviors remain faithful to human intent.',
    discourseContext:
      'Connects empirical post-training methods with deeper axiological questions regarding pluralism, oversight, and instrumental convergence.',
    relatedIds: ['ai-safety', 'axiology', 'mechanistic-interpretability', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"AI Alignment" AGI safety agentic systems debate',
  },
  {
    id: 'human-in-the-loop',
    label: 'Human-in-the-Loop',
    sphereLabel: 'Human-in-the-Loop',
    cluster: 'human-hybrid',
    summary:
      'An operational governance pattern inserting explicit human review, approval, or override checkpoints into high-consequence autonomous agent workflows.',
    discourseContext:
      'Core design primitive of Hybrid Organizations—balancing agent velocity against fiduciary accountability and automation-bias safeguards.',
    relatedIds: ['hybrid-organization', 'agent-human-collaboration', 'agent-reliability', 'compliance'],
    relatedPage: 'sde-what',
    searchQuery: '"Human-in-the-Loop" AI agents oversight enterprise',
  },
  {
    id: 'agent-memory',
    label: 'Agent Memory',
    sphereLabel: 'Agent Memory',
    cluster: 'mind-philosophy',
    summary:
      'Structured short-term working context and long-term episodic, semantic, and procedural storage enabling AI agents to personalize, audit history, and improve across sessions.',
    discourseContext:
      'Transforms stateless models into durable institutional actors while introducing new privacy, forgetting, and memory-poisoning security surfaces.',
    relatedIds: ['cognition', 'ai-agents', 'agent-reliability', 'semantic-web'],
    relatedPage: 'sde-what',
    searchQuery: '"Agent Memory" persistent AI agents architecture',
  },
  {
    id: 'tool-calling',
    label: 'Tool Calling',
    sphereLabel: 'Tool Calling',
    cluster: 'agentic-economy',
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
    prominence: 'primary',
    summary:
      'National and regional initiatives to cultivate domestic compute infrastructure, indigenous foundation models, local linguistic data, and autonomous regulatory capacity.',
    discourseContext:
      'Central to global geopolitics as nations treat frontier AI capacity and agentic infrastructure as strategic public utilities.',
    relatedIds: ['compute-governance', 'global-ai-governance', 'governance', 'self-driving-society'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Sovereign AI" global geopolitics national AI infrastructure',
  },
  {
    id: 'compute-governance',
    label: 'Compute Governance',
    sphereLabel: 'Compute Governance',
    cluster: 'governance-frontier',
    summary:
      'Policy and technical frameworks using physical compute clusters, chip supply chains, and training-run thresholds as verifiable levers for frontier AI oversight.',
    discourseContext:
      'Debated globally as a tractable regulatory choke point for monitoring AGI development while balancing open-weight research access.',
    relatedIds: ['global-ai-governance', 'sovereign-ai', 'ai-safety', 'agi'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Compute Governance" AGI policy global AI regulation',
  },
  {
    id: 'mechanistic-interpretability',
    label: 'Mechanistic Interpretability',
    sphereLabel: 'Interpretability',
    cluster: 'governance-frontier',
    summary:
      'The scientific effort to reverse-engineer neural network weights into human-understandable features and circuits in order to audit how models reason internally.',
    discourseContext:
      'Viewed as an essential diagnostic microscope for verifying alignment, detecting hidden objectives, and certifying frontier AGI systems.',
    relatedIds: ['ai-alignment', 'ai-safety', 'cognition', 'agent-reliability'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Mechanistic Interpretability" AI safety AGI circuits',
  },
  {
    id: 'agent-identity',
    label: 'Agent Identity & Trust',
    sphereLabel: 'Agent Identity',
    cluster: 'governance-frontier',
    summary:
      'Cryptographic credentials, delegated authorization chains, and portable reputation proofs verifying who an AI agent represents and what actions it is permitted to execute.',
    discourseContext:
      'Indispensable plumbing for Agentic Commerce and A2A Coordination, distinguishing legitimate delegated agents from unauthorized bots.',
    relatedIds: ['a2a-coordination', 'agentic-commerce', 'agent-reliability', 'compliance'],
    relatedPage: 'reliability-index',
    searchQuery: '"Agent Identity" cryptographic trust AI agents authentication',
  },
  {
    id: 'universal-basic-compute',
    label: 'Universal Basic Compute',
    sphereLabel: 'Basic Compute',
    cluster: 'human-hybrid',
    summary:
      'An emerging socioeconomic proposal to distribute baseline access to AI inference and agentic productivity capacity broadly across citizens as automation expands.',
    discourseContext:
      'Extends classic Universal Basic Income debates into the Self Driving Economy by treating intelligence throughput as a foundational civic endowment.',
    relatedIds: ['self-driving-economy', 'self-driving-society', 'hybrid-economy', 'token'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Universal Basic Compute" AGI economic distribution debate',
  },
  {
    id: 'global-ai-governance',
    label: 'Global AI Governance',
    sphereLabel: 'Global AI Governance',
    cluster: 'governance-frontier',
    prominence: 'primary',
    summary:
      'Multilateral treaties, international AI safety institutes, shared incident registries, and cross-border standards coordinating frontier AGI risks and equitable global diffusion.',
    discourseContext:
      'Reflects global consensus that autonomous agents and frontier AGI transcend national borders, requiring interoperable safety and accountability norms.',
    relatedIds: ['governance', 'compute-governance', 'sovereign-ai', 'ai-safety'],
    relatedPage: 'grand-convergence',
    searchQuery: '"Global AI Governance" international AGI treaties safety institutes',
  },
];

export const STARTER_KEYWORD_IDS = [
  'self-driving-economy',
  'agent-taxonomy',
  'a2a-coordination',
  'agent-reliability',
  'agi',
  'axiology',
];
