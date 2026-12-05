export type ChallengeIconKey = 'cpu' | 'shield' | 'fingerprint' | 'globe' | 'scale';

export interface Citation {
  source: string;
  date: string;
  metric: string;
  detail: string;
  url: string;
}

export interface CompilationTier {
  tier: string;
  label: string;
  detail: string;
}

export interface SubPrimitive {
  id: string;
  index: string;
  title: string;
  description: string;
  tiers?: readonly CompilationTier[];
}

export interface ChallengeSection {
  id:
    | 'inference-opex'
    | 'governance-reliability-assurance'
    | 'identity-authority'
    | 'agentic-web'
    | 'agentic-commerce';
  layerNumber: 1 | 2 | 3 | 4 | 5;
  romanNumeral: 'I' | 'II' | 'III' | 'IV' | 'V';
  icon: ChallengeIconKey;
  title: string;
  shortTitle: string;
  tag: string;
  subtitle: string;
  coreQuestion: string;
  economicPrimitive: string;
  bindingBottleneck: string;
  isLegalBridge?: boolean;
  editorialProse: readonly string[];
  primitives: readonly SubPrimitive[];
  delegationChain?: readonly string[];
  citations: readonly Citation[];
}

export const MANIFESTO_FRAMING = {
  kicker: 'Foundational Architecture · Five-Layer Stack',
  title: 'The Five Fundamental Challenges of the Self-Driving Economy',
  leadThesis:
    'Every major economic transition is bounded not by its most impressive demonstration, but by the infrastructure required to make its core unit of work cheap, verifiable, legally attributable, interoperable, and settleable at scale. Model capability is no longer the primary binding constraint; five tightly coupled engineering, legal, and economic problems determine whether autonomous agents remain isolated productivity toys or become the foundational operating layer of global commerce.',
} as const;

export const FIVE_CHALLENGES: readonly ChallengeSection[] = [
  {
    id: 'inference-opex',
    layerNumber: 1,
    romanNumeral: 'I',
    icon: 'cpu',
    title: 'Agent Builders Platform',
    shortTitle: 'Agent Builders Platform',
    tag: 'Layer 01 · Execution, Memory & OpEx',
    subtitle: 'Local Inference, Zero-Token Compilation & Encrypted Context',
    coreQuestion:
      'How do agent builders produce more verifiable economic value per unit of computational expenditure while keeping sensitive context private?',
    economicPrimitive: 'Cost per verified outcome',
    bindingBottleneck:
      'Jevons Paradox in continuous agentic loops, tool retries, and uncached context reads drives operational expenditure upward while exposing proprietary state unless inference is compiled, cached, routed locally, and encrypted at rest.',
    editorialProse: [
      'Despite unit AI inference costs falling ~47% per quarter (~13× per year since 2023), continuous autonomous workflows trigger Jevons Paradox: background loops, multi-step retries, and long-horizon context re-reads inflate total operational expenditure and memory demand faster than raw token deflation can absorb.',
      'Solving Layer I requires a full-stack Agent Builders Platform combining hardware-aware local and hybrid inference, a four-tier Zero-Token compilation architecture with policy- and schema-aware retraction, composable domain skills, and a local encrypted context vault so sensitive reasoning remains both affordable and private.',
    ],
    primitives: [
      {
        id: 'hardware-aware-inference',
        index: '01',
        title: 'Hardware-Aware Local & Hybrid Inference',
        description:
          'Leverages edge NPUs, GPUs, and memory bandwidth via quantization and intelligence routing, escalating to frontier cloud models only when necessary.',
      },
      {
        id: 'zero-token-architecture',
        index: '02',
        title: 'Zero-Token Architecture (Cache, Compile, Reuse & Retract)',
        description:
          'Four-tier compilation hierarchy with policy- and schema-aware invalidation (retract) to prevent stale plan execution:',
        tiers: [
          {
            tier: 'Tier 0',
            label: 'Deterministic Workflow Compilation',
            detail: '0-token compiled skills',
          },
          {
            tier: 'Tier 1',
            label: 'Agentic Plan Caching',
            detail: 'NeurIPS 2025 test-time plan template reuse',
          },
          {
            tier: 'Tier 2',
            label: 'Prefix KV-Cache Reuse',
            detail: 'Prompt & context attention reuse',
          },
          {
            tier: 'Tier 3',
            label: 'Heterogeneous Small-Model Routing',
            detail: 'With frontier fallback',
          },
        ],
      },
      {
        id: 'composable-skills',
        index: '03',
        title: 'Composable Skills & Domain Expertise',
        description:
          'Modular, versioned capability packages encoding verified domain procedures rather than brittle ad-hoc prompting.',
      },
      {
        id: 'context-grounding-privacy',
        index: '04',
        title: 'Context Grounding, Privacy & Security',
        description:
          'Local Encrypted Context Vault with client-side encryption, zero-knowledge backup, cross-device interoperability and recovery, and dual storage across Conversational History and Hybrid RAG.',
      },
    ],
    citations: [
      {
        source: 'Epoch AI',
        date: 'Sept 2026',
        metric: '13× / year',
        detail:
          'Cost of achieving a given AI performance level has fallen ~47% per quarter since 2023.',
        url: 'https://epoch.ai/publications/the-plunging-price-of-thought',
      },
      {
        source: 'NeurIPS 2025 (Stanford)',
        date: '2025',
        metric: '−50.3% Cost',
        detail:
          'Agentic Plan Caching reduces agent serving costs by 50.31% and latency by 27.28% while retaining 96.61% accuracy-optimal performance.',
        url: 'https://proceedings.neurips.cc/paper_files/paper/2025/hash/9549f7d06700f0966d5f938f1d11022a-Abstract-Conference.html',
      },
      {
        source: 'Gartner',
        date: 'Nov 2026',
        metric: '$2.4T in 2027',
        detail:
          'Global AI infrastructure spending projected to reach 59% of $4T total AI spend, driven by scaling inference workloads and rising memory costs.',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027',
      },
    ],
  },
  {
    id: 'governance-reliability-assurance',
    layerNumber: 2,
    romanNumeral: 'II',
    icon: 'shield',
    title: 'Agentic Organizations: Governance, Reliability & Assurance',
    shortTitle: 'Governance, Reliability & Assurance',
    tag: 'Layer 02 · Organizational Control Plane',
    subtitle: 'Bridging Probabilistic Agents and Institutional Trust',
    coreQuestion:
      'How do organizations orchestrate fleets of probabilistic agents while delivering deterministic SLAs, compliance, and third-party assurance?',
    economicPrimitive: 'Bounded risk & verifiable trust',
    bindingBottleneck:
      'Institutional workflows require deterministic service levels, statutory auditability, and bounded operational risk while underlying foundation models remain stochastic.',
    editorialProse: [
      'Organizations require deterministic SLAs, clear accountability, and actuarial compliance while autonomous agents remain inherently probabilistic. Bridging this divide demands an institutional control plane rather than informal safety checklists.',
      'Production deployment separates four coupled disciplines: isolated multi-agent orchestration across Dev, Test, and Prod; continuous reliability engineering with cryptographic attestations; centralized governance with budgets and kill switches; and immutable regulatory compliance reporting.',
    ],
    primitives: [
      {
        id: 'multi-agent-orchestration',
        index: '01',
        title: 'Multi-Agent Orchestration & Isolation',
        description:
          'Structured coordination across specialist agent teams with strict Dev → Test → Prod environment isolation and rollback controls.',
      },
      {
        id: 'reliability-engineering-assurance',
        index: '02',
        title: 'Reliability Engineering & Assurance',
        description:
          'Automated evaluation gates, runtime observability, deterministic replay, and cryptographic execution attestations for external verification.',
      },
      {
        id: 'agentic-org-governance',
        index: '03',
        title: 'Agentic Org Governance & Administration',
        description:
          'Centralized RBAC, policy-as-code guardrails, per-agent cost budgets, human-in-the-loop escalation thresholds, and instant kill switches.',
      },
      {
        id: 'compliance-regulatory-reporting',
        index: '04',
        title: 'Compliance & Regulatory Reporting',
        description:
          'Immutable, tamper-evident audit trails and automated compliance reporting mapped to enterprise risk and statutory mandates.',
      },
    ],
    citations: [
      {
        source: 'Gartner',
        date: 'June 2025',
        metric: '>40% by 2027',
        detail:
          'Agentic AI projects predicted to be canceled due to escalating costs, unclear business value, or inadequate risk controls.',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
      },
      {
        source: 'IDC',
        date: 'Sept 2026',
        metric: '$41.5B by 2030',
        detail:
          'Worldwide agentic AI platforms market forecast at 74.6% CAGR from $2.6B (2025), with differentiation shifting to governance, identity, and evaluation.',
        url: 'https://my.idc.com/getdoc.jsp?containerId=EUR154921726',
      },
    ],
  },
  {
    id: 'identity-authority',
    layerNumber: 3,
    romanNumeral: 'III',
    icon: 'fingerprint',
    title: 'Persistent Identity and Dynamic Authority',
    shortTitle: 'Identity & Authority',
    tag: 'Layer 03 · Legal & Cryptographic Bridge',
    subtitle: 'Legal Agency, Cryptographic Mandates & Bounded Liability',
    coreQuestion:
      'Who is acting, under whose revocable mandate, and how is legal accountability enforced when an autonomous agent crosses organizational boundaries?',
    economicPrimitive: 'Attributable agency & scoped authority',
    bindingBottleneck:
      'Autonomous agents lack independent legal personhood or fiduciary capacity, and static API credentials collapse the moment delegated execution crosses organizational boundaries.',
    isLegalBridge: true,
    editorialProse: [
      'Autonomous agents possess neither legal personhood nor independent fiduciary standing, and static API keys fail as soon as execution crosses institutional perimeters. Every external action must bind back to an identifiable human or corporate principal.',
      'Layer III forms the Legal Bridge of the Self-Driving Economy: pairing verified principals and persistent agent DIDs with dynamically attenuable capability mandates so delegated authority remains legally enforceable, revocable in real time, and bounded by explicit liability ceilings.',
    ],
    delegationChain: [
      'Human Principal',
      'Cryptographic Mandate',
      'Bounded Agent Authority',
      'Attributable Liability',
    ],
    primitives: [
      {
        id: 'principal-verification',
        index: '01',
        title: 'Principal Verification (PoP & Corporate KYB)',
        description:
          'Cryptographic Proof of Personhood for human principals and verified corporate registration for organizational principals, eliminating Sybil swarms.',
      },
      {
        id: 'persistent-agent-identity',
        index: '02',
        title: 'Persistent Agent Identity',
        description:
          "Decentralized identifiers (DIDs) and Verifiable Credentials so an agent's reputation, audit history, and revocation status survive model upgrades and host migrations.",
      },
      {
        id: 'dynamic-authority',
        index: '03',
        title: 'Dynamic Authority (Role, Permissions & Access)',
        description:
          'Scoped, time-bounded, and attenuable authentication and authorization mandates that tighten or revoke automatically as transaction risk changes.',
      },
      {
        id: 'accountability-binding',
        index: '04',
        title: 'Accountability: Binding & Enforceability with Human',
        description:
          'Unbroken cryptographic attribution linking autonomous execution back to a legally accountable principal with bounded liability caps.',
      },
    ],
    citations: [
      {
        source: 'Protocol Landscape',
        date: 'Nov 2026',
        metric: 'AP2 · FIDO Alliance',
        detail:
          'Cryptographic payment mandate standard (v0.2, donated to FIDO Alliance in April 2026) establishing verifiable proof of user authorization and accountability.',
        url: 'https://eseospace.com/blog/ai-agent-protocols-compared/',
      },
      {
        source: 'Agent Protocol Audit',
        date: 'Nov 2026',
        metric: 'Identity Still Open',
        detail:
          'Foundation-level agent identity and privacy signaling remain unresolved across MCP and A2A, leaving cross-org authority delegation a prime open frontier.',
        url: 'https://dev.to/gde/mcp-a2a-ucp-ap2-confused-a-simple-map-of-ai-agent-protocols-november-2026-3ph',
      },
    ],
  },
  {
    id: 'agentic-web',
    layerNumber: 4,
    romanNumeral: 'IV',
    icon: 'globe',
    title: 'The Agentic Web',
    shortTitle: 'The Agentic Web',
    tag: 'Layer 04 · Interoperability Fabric',
    subtitle: 'Discovery, Cross-Org Coordination & Pre-Contractual Negotiation',
    coreQuestion:
      'How can autonomous agents built by different organizations, models, and substrates discover one another, coordinate safely, and negotiate binding intent?',
    economicPrimitive: 'Zero-friction cross-org coordination',
    bindingBottleneck:
      'Open wire protocols alone do not standardize Sybil-resistant discovery, privacy-scoped cross-organizational context sharing, or cryptographically signed pre-contractual negotiation.',
    editorialProse: [
      "Open wire specifications—MCP and A2A v1.0, both hosted under the Linux Foundation's Agentic AI Foundation—are converging into commodity public infrastructure just as TCP/IP and HTTP did for the human web.",
      'With identity and authority anchored in Layer III, the open frontier above the wire consists of verifiable capability discovery, privacy-scoped cross-organizational coordination, and structured A2A negotiation that produces cryptographically signed pre-contractual intent.',
    ],
    primitives: [
      {
        id: 'agent-discovery',
        index: '01',
        title: 'Agent Discovery & Capability Search',
        description:
          'Verifiable capability registries, semantic search, and Sybil-resistant reputation graphs for locating qualified counterparty agents.',
      },
      {
        id: 'a2a-communication',
        index: '02',
        title: 'A2A Communication & Coordination',
        description:
          'Interoperable task handoffs, streaming state synchronization, and privacy-scoped shared context layered cleanly above open MCP and A2A wire protocols.',
      },
      {
        id: 'a2a-negotiation',
        index: '03',
        title: 'A2A Negotiation & Signed Intent',
        description:
          'Structured multi-round pricing, SLA negotiation, and cryptographically signed pre-contractual offers ready for commercial settlement.',
      },
    ],
    citations: [
      {
        source: 'Protocol Landscape',
        date: 'Nov 2026',
        metric: 'MCP + A2A v1.0',
        detail:
          "Both wire specifications converged under the Linux Foundation's Agentic AI Foundation, while shared memory, privacy signals, and discovery remain unstandardized.",
        url: 'https://eseospace.com/blog/ai-agent-protocols-compared/',
      },
    ],
  },
  {
    id: 'agentic-commerce',
    layerNumber: 5,
    romanNumeral: 'V',
    icon: 'scale',
    title: 'Agentic Commerce',
    shortTitle: 'Agentic Commerce',
    tag: 'Layer 05 · Settlement & Market Integrity',
    subtitle: 'Clearing, Contract Execution, Dispute Enforcement & Market Fairness',
    coreQuestion:
      'How can autonomous agents execute enforceable contracts, clear token and fiat value, resolve disputes, and preserve fair, non-collusive markets?',
    economicPrimitive: 'Programmable clearing & market integrity',
    bindingBottleneck:
      'Probabilistic digital work cannot clear on simple deterministic API receipts, and autonomous markets face acute risks of unverified fulfillment, dispute deadlocks, and algorithmic price collusion.',
    editorialProse: [
      'Deterministic retail checkout is already being absorbed by incumbent rails through emerging UCP, ACP, and AP2 standards. The deeper challenge is commercial clearing for complex, probabilistic work—where payment release must bind to verified completion rather than mere message delivery.',
      'Layer V unifies heterogeneous token and fiat settlement with verification-gated contract execution, evidence-backed dispute enforcement, and systemic market-integrity safeguards against autonomous collusion and biased routing.',
    ],
    primitives: [
      {
        id: 'clearing-settlement',
        index: '01',
        title: 'Clearing & Settlement of Token and Money',
        description:
          'Heterogeneous settlement across fiat payment rails and programmable token micro-payments with atomic escrow release.',
      },
      {
        id: 'enforceable-contracts',
        index: '02',
        title: 'Executing Enforceable Contracts & Agreements',
        description:
          'Verification-gated contract execution linking Layer IV signed intent to Layer II cryptographic proof of completion and Layer III principal mandates.',
      },
      {
        id: 'dispute-resolution',
        index: '03',
        title: 'Dispute Resolution & Compliance Enforcement',
        description:
          'Automated evidence-backed arbitration, human-specialist escalation for ambiguous failures, and enforceable chargeback or slashing remedies.',
      },
      {
        id: 'fairness-market-integrity',
        index: '04',
        title: 'Fairness, Ethics & Market Integrity',
        description:
          'Anti-collusion monitoring against autonomous pricing cartels, transparent routing and ranking audits, and neutral algorithmic fairness guarantees.',
      },
    ],
    citations: [
      {
        source: 'McKinsey',
        date: 'Jan 2026',
        metric: '$3T – $5T by 2030',
        detail:
          'Projected global consumer commerce mediated by AI agents under moderate adoption scenarios.',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-automation-curve-in-agentic-commerce',
      },
      {
        source: 'Agent Protocol Map',
        date: 'Nov 2026',
        metric: 'UCP · ACP · AP2',
        detail:
          'Emerging commerce and cryptographic payment mandate standards bridging merchants, wallets, and autonomous checkout.',
        url: 'https://dev.to/gde/mcp-a2a-ucp-ap2-confused-a-simple-map-of-ai-agent-protocols-november-2026-3ph',
      },
    ],
  },
] as const;

export const MANIFESTO_SYNTHESIS = {
  title: 'A Strict Five-Layer Dependency Hierarchy',
  leadSentence:
    'You cannot clear autonomous commerce (Layer V) without federated cross-organizational coordination (Layer IV); you cannot open federated coordination without persistent identity and dynamic, revocable authority (Layer III); you cannot delegate real authority without verifiable governance, reliability, and assurance (Layer II); and you cannot run continuous assurance at scale without a Zero-Token Agent Builders Platform (Layer I).',
  closingPrefix: 'Solving all five layers is how intelligence graduates from a tool that merely ',
  closingItalicOne: 'generates',
  closingMiddle: ' into institutional infrastructure that can safely ',
  closingItalicTwo: 'transact',
  closingSuffix: '.',
  summaryPlain:
    'You cannot clear autonomous commerce (Layer V) without federated cross-organizational coordination (Layer IV); you cannot open federated coordination without persistent identity and dynamic, revocable authority (Layer III); you cannot delegate real authority without verifiable governance, reliability, and assurance (Layer II); and you cannot run continuous assurance at scale without a Zero-Token Agent Builders Platform (Layer I). Solving all five layers is how intelligence graduates from a tool that merely *generates* into institutional infrastructure that can safely *transact*.',
} as const;

// Top-to-bottom visual display order for the bottom-up dependency stack (V -> IV -> III -> II -> I)
export const STACK_NAV_ORDER: readonly ChallengeSection[] = [...FIVE_CHALLENGES].reverse();

export function buildManifestoMarkdown(): string {
  const lines: string[] = [
    `# ${MANIFESTO_FRAMING.title}`,
    '',
    MANIFESTO_FRAMING.leadThesis,
    '',
    '---',
    '',
  ];

  for (const challenge of FIVE_CHALLENGES) {
    lines.push(
      `## Layer ${challenge.romanNumeral} — ${challenge.title}${challenge.isLegalBridge ? ' (Legal Bridge)' : ''}`,
    );
    lines.push(`**${challenge.tag}** | *${challenge.subtitle}*`);
    lines.push('');
    lines.push(`> "${challenge.coreQuestion}"`);
    lines.push('');
    lines.push(`- **Economic Primitive:** ${challenge.economicPrimitive}`);
    lines.push(`- **Binding Bottleneck:** ${challenge.bindingBottleneck}`);
    lines.push('');

    for (const para of challenge.editorialProse) {
      lines.push(para);
      lines.push('');
    }

    if (challenge.delegationChain) {
      lines.push(`**Delegated Agency Chain:** ${challenge.delegationChain.join(' → ')}`);
      lines.push('');
    }

    lines.push('**Architectural Primitives:**');
    for (const primitive of challenge.primitives) {
      lines.push(`${primitive.index}. **${primitive.title}:** ${primitive.description}`);
      if (primitive.tiers) {
        for (const tier of primitive.tiers) {
          lines.push(`   - \`${tier.tier} · ${tier.label}\` (${tier.detail})`);
        }
      }
    }
    lines.push('');

    if (challenge.citations.length > 0) {
      lines.push('**Verified Citations:**');
      for (const cite of challenge.citations) {
        const label = cite.source.includes(cite.date) ? cite.source : `${cite.source} (${cite.date})`;
        lines.push(`- **${label}** | \`${cite.metric}\` | ${cite.detail} | ${cite.url}`);
      }
      lines.push('');
    }

    lines.push('---');
    lines.push('');
  }

  lines.push(`## ${MANIFESTO_SYNTHESIS.title}`);
  lines.push('');
  lines.push(MANIFESTO_SYNTHESIS.summaryPlain);

  return lines.join('\n');
}
