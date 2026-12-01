import type {
  AgentTaxonomyTier,
  ConvergenceAxis,
  DisruptionPattern,
  PageId,
} from '../types/discourse';

export const EXTERNAL_LINKS = {
  reliabilityIndexUrl: 'https://agentreliabilityindex.com',
  reliabilityIndexLabel: 'agentreliabilityindex.com',
  contactUrl: 'https://gauravshakya.com',
  contactLabel: 'gauravshakya.com',
} as const;

export const HOME_THESIS = {
  heading: 'Self Driving Economy and Society',
  subheading:
    'When software moves from advising decisions to executing commitments, economic coordination crosses a structural threshold.',
  paragraphs: [
    'Every prior wave of digital infrastructure compressed the cost of transmitting information while leaving the execution of judgment, negotiation, and institutional coordination to human hands. The emergence of goal-directed AI agents alters that foundation. Software no longer waits passively behind interfaces; it perceives state, invokes tools, negotiates across organizational boundaries, and settles value continuously.',
    'A Self Driving Economy does not imply the erasure of human agency. Rather, it marks a transition into a Hybrid Economy and Hybrid Society where human intent sets axiological boundaries—defining what ought to be optimized, preserved, and governed—while tiered fleets of autonomous agents absorb operational friction across commerce, supply chains, enterprise operations, and public services.',
    'Navigating this transition demands conceptual precision. Across mainstream AI, Agentic AI, AGI, and ASI debates, terms such as agency, reliability, A2A coordination, and governance are frequently conflated. This archive maps the core vocabulary of that shift and examines the disruption patterns, philosophical convergences, and reliability standards required to make autonomous systems worthy of public trust.',
  ],
  marginNotes: [
    {
      index: '01',
      title: 'Operational Shift',
      body: 'From static software interfaces navigated by humans to continuous agentic loops orchestrated across organizations.',
      targetPage: 'sde-what' as PageId,
      cta: 'Read SDE: What',
    },
    {
      index: '02',
      title: 'Structural Disruption',
      body: 'Agentic Marketplaces, A2A protocols, and metered Token economics reorganize how value is discovered and cleared.',
      targetPage: 'disruption-patterns' as PageId,
      cta: 'Explore AI Disruption Patterns',
    },
    {
      index: '03',
      title: 'The Reliability Gate',
      body: 'Autonomy scales no faster than verifiable Agent Reliability, formal Compliance, and enforceable Governance.',
      targetPage: 'reliability-index' as PageId,
      cta: 'Inspect Agent Reliability Index',
    },
  ],
};

export const AGENT_TAXONOMY_TIERS: AgentTaxonomyTier[] = [
  {
    id: 'consumer',
    index: '01',
    name: 'Consumer Agents',
    scope: 'Individual & Household',
    mandate:
      'Represent everyday individuals across commerce, scheduling, travel booking, personal finance hygiene, and subscription management.',
    examples:
      'Automated price-and-constraint shopping delegates, appointment negotiators, household utility optimizers, and personal information filters.',
    reliabilityThreshold:
      'Bounded financial caps, explicit confirmation for irreversible spend, and transparent preference memory.',
  },
  {
    id: 'prosumer',
    index: '02',
    name: 'Prosumer Agents',
    scope: 'Independent Creators & Solo Operators',
    mandate:
      'Multiply individual output across research synthesis, editorial production, client operations, boutique commerce, and portfolio administration.',
    examples:
      'Multi-source research analysts, automated studio production pipelines, independent tax and invoicing coordinators.',
    reliabilityThreshold:
      'Verifiable source provenance, deterministic tool execution, and clean human-in-the-loop review checkpoints.',
  },
  {
    id: 'power-user',
    index: '03',
    name: 'Power User Agents',
    scope: 'Technical Specialists & Domain Experts',
    mandate:
      'Operate deeply nested toolchains—writing and auditing software, running quantitative simulations, orchestrating local and cloud environments.',
    examples:
      'Autonomous repository maintainers, econometric modeling harnesses, multi-agent security red-team suites.',
    reliabilityThreshold:
      'Sandboxed execution, reproducible diffs, cryptographic audit trails, and granular permission scoping.',
  },
  {
    id: 'enterprise',
    index: '04',
    name: 'Enterprise Agents',
    scope: 'Commercial Institutions & Supply Networks',
    mandate:
      'Execute cross-departmental institutional workflows—procurement, treasury rebalancing, customer resolution, legal triage, and A2A vendor negotiation.',
    examples:
      'Autonomous supply-chain rerouters, continuous compliance monitors, enterprise-grade CRM/ERP execution fabrics.',
    reliabilityThreshold:
      'Formal SLA adherence, role-based identity delegation, zero-trust policy enforcement, and full regulatory auditability.',
  },
  {
    id: 'public',
    index: '05',
    name: 'Public Agents',
    scope: 'Civic Infrastructure & Shared Institutions',
    mandate:
      'Support democratic institutions, energy grids, emergency logistics, public health triage, municipal permitting, and open civic registries.',
    examples:
      'Grid-balancing autonomy, transparent benefits navigation delegates, municipal infrastructure dispatchers.',
    reliabilityThreshold:
      'Constitutional accountability, open algorithmic inspection, equitable failure modes, and mandatory human override.',
  },
];

export const AUTONOMOUS_VS_HYBRID = [
  {
    dimension: 'Decision Architecture',
    autonomous:
      'Closed-loop machine sensing, planning, execution, and settlement operating continuously without per-transaction human intervention.',
    hybrid:
      'Shared cognitive division of labor where humans define objectives, constraints, and ethical trade-offs while agents execute at scale.',
  },
  {
    dimension: 'Organizational Form',
    autonomous:
      'Self-Driving Organizations whose internal coordination relies on programmatic A2A protocols and automated treasury governance.',
    hybrid:
      'Hybrid Organizations pairing domain specialists with specialized agent fleets via explicit escalation thresholds and legible audit logs.',
  },
  {
    dimension: 'Social Contract',
    autonomous:
      'High productivity ceiling requiring robust public distribution mechanisms, formal safety proofs, and resilient institutional guardrails.',
    hybrid:
      'Preserves direct human stewardship and meaningful institutional authorship while eliminating low-leverage administrative drag.',
  },
];

export const DISRUPTION_PATTERNS: DisruptionPattern[] = [
  {
    id: 'marketplaces',
    index: '01',
    title: 'From Attention Platforms to Agentic Marketplaces',
    legacyPrimitive: 'Human-browsed catalogs monetized via visual persuasion, search ads, and dark-pattern conversion funnels.',
    agenticPrimitive: 'Programmatic discovery venues where buyer and seller agents negotiate over verified specifications, SLAs, and reputation scores.',
    thesis:
      'When an individual delegates purchasing to a Consumer or Enterprise Agent, visual persuasion loses its leverage. Marketplaces reorganize around machine-readable trust, transparent unit economics, and verifiable fulfillment history.',
    economicMechanism:
      'Transaction friction collapses while switching costs approach zero—compressing margins built purely on brand inertia and rewarding provable reliability.',
    keyTerms: ['Agentic Marketplaces', 'Agentic Commerce', 'Consumer AI', 'Agent Reliability'],
  },
  {
    id: 'agentic-web',
    index: '02',
    title: 'From Semantic Web to the Agentic Web',
    legacyPrimitive: 'Document-centric hypertext pages scraped heuristically and navigated through graphical click paths.',
    agenticPrimitive: 'Authenticated capability endpoints, structured ontologies, and tool protocols designed natively for autonomous invocation.',
    thesis:
      'The early Semantic Web promised machine-understandable knowledge but stalled on manual curation costs. Foundation models plus standardized tool schemas unlock the Agentic Web—an active execution substrate rather than a passive library.',
    economicMechanism:
      'Distribution shifts from search engine ranking to capability discoverability, identity verification, and protocol-level interoperability.',
    keyTerms: ['Agentic Web', 'Semantic Web', 'AI Agents', 'Perception'],
  },
  {
    id: 'a2a-coordination',
    index: '03',
    title: 'A2A Communication & Multi-Organizational Coordination',
    legacyPrimitive: 'Email threads, manual RFPs, brittle EDI feeds, and human middleware reconciling mismatched systems.',
    agenticPrimitive: 'Standardized Agent-to-Agent negotiation, task delegation, state verification, and conditional settlement.',
    thesis:
      'Economic complexity has historically been bounded by Coasean transaction costs—the overhead of coordinating across firms. A2A Communication and Coordination shrinks cross-firm friction so supply networks compose dynamically in real time.',
    economicMechanism:
      'Smaller, hyper-specialized firms coordinate with the operational fluidity once reserved for vertically integrated conglomerates.',
    keyTerms: ['A2A Communication & Coordination', 'Self Driving Organization', 'Autonomous Economy'],
  },
  {
    id: 'enterprise-refactoring',
    index: '04',
    title: 'Enterprise AI to Agentic Organizations',
    legacyPrimitive: 'Siloed SaaS seats operated by knowledge workers manually copying state across disconnected dashboards.',
    agenticPrimitive: 'Outcome-oriented multi-agent workflows embedded directly into ERP, finance, legal, and engineering systems.',
    thesis:
      'Enterprise software is moving from per-seat tools of record to governed systems of action. Organizations that merely attach chat sidebars to legacy processes capture a fraction of the gains realized by redesigning workflows around Hybrid Organizations.',
    economicMechanism:
      'Software pricing migrates from seat licenses toward metered outcomes, verified task completion, and reliability-tiered SLA commitments.',
    keyTerms: ['Enterprise Agentic AI', 'Enterprise AI', 'Agentic Organization', 'Hybrid Organization'],
  },
  {
    id: 'token-economics',
    index: '05',
    title: 'Tokenized Cognitive Throughput & Settlement',
    legacyPrimitive: 'Fixed hourly labor billing and coarse-grained periodic invoicing detached from marginal cognitive effort.',
    agenticPrimitive: 'Fine-grained metering of inference compute (tokens) paired with programmable micro-settlement for agentic services.',
    thesis:
      'Tokens serve simultaneously as the thermodynamic unit of synthetic reasoning and the accounting unit of automated exchange. As inference efficiency compounds, cognitive abundance transforms pricing across every knowledge-intensive sector.',
    economicMechanism:
      'Capital allocation shifts toward compute orchestration, proprietary domain verification data, and high-trust execution rails.',
    keyTerms: ['Token', 'Autonomous Economy', 'Agentic Commerce', 'Self Driving Economy'],
  },
  {
    id: 'compliance-by-design',
    index: '06',
    title: 'Continuous Algorithmic Governance & Compliance',
    legacyPrimitive: 'Retrospective quarterly audits, static PDF policy manuals, and manual exception sampling.',
    agenticPrimitive: 'Runtime policy guards, cryptographic action provenance, and real-time regulatory telemetry embedded in every agent loop.',
    thesis:
      'When autonomous systems execute thousands of commitments per minute, retrospective auditing arrives too late. Governance and Compliance become live architectural layers rather than post-hoc administrative checklists.',
    economicMechanism:
      'Organizations with provable compliance infrastructure unlock higher autonomy ceilings and lower institutional risk premiums.',
    keyTerms: ['Governance', 'Compliance', 'AI Safety', 'Agent Reliability'],
  },
];

export const CONVERGENCE_AXES: ConvergenceAxis[] = [
  {
    id: 'mind-agency',
    index: '01',
    title: 'Intelligence, Cognition & Agency',
    subtitle: 'Why scaling raw intelligence forces a reckoning with causal authorship.',
    concepts: ['Intelligence', 'Cognition', 'Perception', 'Agency'],
    essay: [
      'For decades, artificial intelligence research treated intelligence primarily as disembodied pattern recognition—predicting the next token, classifying an image, or winning a closed-board game. Yet economic and social impact arrives only when intelligence couples with Perception and Agency: the grounded ability to observe changing state, model counterfactual futures through Cognition, and commit consequential actions.',
      'This convergence dissolves the comfortable boundary between tool and actor. Once a system maintains persistent goals across shifting environments, engineering questions become inseparable from questions of institutional delegation and moral responsibility.',
    ],
    keyQuestion:
      'Where does computational optimization end and accountable agency begin?',
  },
  {
    id: 'interiority-value',
    index: '02',
    title: 'Phenomenology, Affect & Axiology',
    subtitle: 'Anchoring autonomous optimization in human meaning and rigorous value theory.',
    concepts: ['Phenomenology', 'Affect', 'Axiology'],
    essay: [
      'As conversational agents grow fluent in mimicking empathy and reflection, society confronts a profound philosophical distinction. Phenomenology reminds us that functional linguistic performance is not synonymous with lived subjective experience. Affect shapes how humans trust, bond, and prioritize—making synthetic affect an ethically sensitive design surface in any Hybrid Society.',
      'Axiology—the formal inquiry into what holds intrinsic worth—becomes practical systems engineering. Every autonomous economy encodes implicit value hierarchies in its objective functions. Making those value commitments explicit, contestable, and democratically legible is the central cultural task of the coming decade.',
    ],
    keyQuestion:
      'Whose values are encoded when economic loops optimize faster than human deliberation?',
  },
  {
    id: 'frontier-horizon',
    index: '03',
    title: 'AGI, ASI, Singularity & AI Safety',
    subtitle: 'Institutional readiness across the frontier of general and superhuman capability.',
    concepts: ['AGI', 'ASI', 'Singularity', 'AI Safety', 'Governance', 'Compliance'],
    essay: [
      'Mainstream discourse increasingly spans the full arc from narrow Enterprise Agentic AI to Artificial General Intelligence (AGI), Artificial Superintelligence (ASI), and Singularity hypotheses. Treating near-term agent deployment and long-horizon frontier safety as separate worlds is a strategic error.',
      'The architectures we standardize today—verifiable Agent Reliability, cryptographic provenance, A2A containment boundaries, enforceable Governance, and continuous Compliance—form the empirical immune system required before capability crosses general or recursive thresholds. Grand Convergence is therefore both a technical horizon and a test of civilizational maturity.',
    ],
    keyQuestion:
      'Can institutional governance and verification engineering scale at the same cadence as autonomous capability?',
  },
];

export const RELIABILITY_DIMENSIONS = [
  {
    index: '01',
    title: 'Execution Determinism & Task Completion',
    metricLabel: 'Multi-step trajectory consistency',
    description:
      'Measures whether an agent completes chained tool calls accurately across varying inputs without silent truncation, hallucinated parameters, or compounding error cascades.',
  },
  {
    index: '02',
    title: 'Policy & Compliance Adherence',
    metricLabel: 'Zero-violation boundary integrity',
    description:
      'Evaluates strict respect for spending caps, permission scopes, regulatory mandates, and refusal boundaries under both benign ambiguity and adversarial prompt injection.',
  },
  {
    index: '03',
    title: 'Calibration & Escalation Judgment',
    metricLabel: 'Abstention accuracy under uncertainty',
    description:
      'Assesses an agent’s metacognitive discipline: knowing when evidence is insufficient and escalating cleanly to a human steward rather than fabricating confident action.',
  },
  {
    index: '04',
    title: 'Recovery & Drift Resilience',
    metricLabel: 'Graceful rollback under API or schema change',
    description:
      'Tests how an autonomous workflow detects external failures, avoids duplicate side effects (idempotency), and restores consistent organizational state.',
  },
];
