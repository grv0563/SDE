export type ChallengeIconKey = 'cpu' | 'shield' | 'fingerprint' | 'globe' | 'scale';

export interface Citation {
  source: string;
  date: string;
  metric: string;
  detail: string;
  url: string;
}

export interface ChallengeSubPillar {
  label: string;
  description: string;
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
  editorialProse: string[];
  subPillars: ChallengeSubPillar[];
  delegationChain?: string[];
  citations: Citation[];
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
    title: 'Agent Inference and OpEx',
    shortTitle: 'Inference & OpEx',
    tag: 'Layer 01 · Execution Floor · Agent Builders',
    subtitle: 'The Physical Floor of Autonomous Work',
    coreQuestion:
      'How do agent builders produce more verifiable economic value per unit of computational expenditure?',
    economicPrimitive: 'Cost per verified outcome',
    bindingBottleneck:
      'Jevons Paradox in continuous background loops, tool retries, and long-horizon context reads inflating operational expenditure despite falling unit token prices.',
    editorialProse: [
      'Despite unit AI inference costs falling ~47% per quarter (~13×/year since 2023), Jevons Paradox drives total agentic OpEx upward through continuous background loops, tool retries, and long-horizon context reads.',
      'Durable unit economics require hardware-aware edge-cloud routing (local NPUs + frontier cloud), hierarchical encrypted context/caching, and deterministic workflow compilation (using frontier reasoning once to compile repeatable skills executed thereafter at near-zero marginal compute).',
    ],
    subPillars: [
      {
        label: 'Edge–Cloud Routing',
        description:
          'Hardware-aware dispatch pairing local NPUs for routine perception and filtering with frontier cloud models strictly for novel reasoning.',
      },
      {
        label: 'Hierarchical Context & Caching',
        description:
          'Encrypted, tiered state persistence eliminating redundant full-context re-reads across long-running autonomous workflows.',
      },
      {
        label: 'Deterministic Workflow Compilation',
        description:
          'Using frontier reasoning once to synthesize repeatable skills executed thereafter as deterministic code at near-zero marginal compute.',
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
    title: 'Agentic Governance, Reliability and Assurance',
    shortTitle: 'Governance, Reliability & Assurance',
    tag: 'Layer 02 · Assurance Control Plane',
    subtitle: 'Bridging Probability and Institutional Trust',
    coreQuestion:
      'How do we convert inherently probabilistic intelligence into bounded, auditable, third-party-verifiable execution?',
    economicPrimitive: 'Bounded risk & verifiable trust',
    bindingBottleneck:
      'Institutional enterprise workflows require deterministic guarantees and actuarial accountability while underlying foundation models remain stochastic.',
    editorialProse: [
      'Institutions require deterministic guarantees while agents are stochastic. Bridging that divide demands separating three distinct disciplines rather than collapsing them under generic safety checklists.',
      'Reliability establishes statistical engineering boundaries; Governance defines institutional authority and runtime constraints; Assurance produces independent, tamper-evident external proof capable of satisfying auditors, counterparties, and insurers.',
    ],
    subPillars: [
      {
        label: 'Reliability',
        description:
          'Engineering and statistical measurement: eval gates, Dev/Test/Prod isolation, bounded variance, and idempotent rollback.',
      },
      {
        label: 'Governance',
        description:
          'Institutional authority: least-privilege guardrails, policy-as-code, escalation thresholds, and deterministic kill switches.',
      },
      {
        label: 'Assurance',
        description:
          'External proof: tamper-evident execution traces, cryptographic attestations, independent reliability benchmarks, and actuarial evidence for auditors and insurers.',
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
    subtitle: 'Legal Agency, Cryptographic Mandates, and Bounded Liability',
    coreQuestion:
      'Who is acting, under whose revocable mandate, and who absorbs liability when an autonomous agent crosses organizational boundaries?',
    economicPrimitive: 'Attributable agency & scoped authority',
    bindingBottleneck:
      'Agents lack independent legal personhood or fiduciary capacity, and static API keys fail as soon as autonomous delegation crosses organizational boundaries.',
    isLegalBridge: true,
    editorialProse: [
      'Autonomous agents do not possess independent legal personhood and cannot hold fiduciary duty or absorb financial damages. Static API keys fail across organizational boundaries.',
      'This layer combines persistent cryptographic identity (verifiable credentials, audit history, and revocation status surviving model upgrades and host changes) with dynamic, attenuable authority (scoped, time-bounded, automatically revocable capability mandates) to operationalize delegated agency inside existing law via an unbroken cryptographic chain.',
    ],
    subPillars: [
      {
        label: 'Persistent Cryptographic Identity',
        description:
          'Verifiable credentials, audit history, and revocation status that survive underlying model upgrades and infrastructure host migrations.',
      },
      {
        label: 'Dynamic, Attenuable Authority',
        description:
          'Scoped, time-bounded, automatically revocable capability mandates enforcing strict spend, action, and counterparty ceilings.',
      },
    ],
    delegationChain: [
      'Human Principal',
      'Cryptographic Mandate',
      'Bounded Agent Authority',
      'Attributable Liability',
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
    subtitle: 'From Open Wire Protocols to Federated Trust',
    coreQuestion:
      'How can autonomous agents built by different organizations, models, and substrates discover one another and coordinate seamlessly?',
    economicPrimitive: 'Zero-friction cross-org coordination',
    bindingBottleneck:
      'Open wire specifications alone cannot prevent Sybil attacks, capability spoofing, prompt injection, or proprietary memory leakage during cross-organization collaboration.',
    editorialProse: [
      "Wire protocols—MCP and A2A v1.0, both hosted under the Linux Foundation's Agentic AI Foundation—are rapidly becoming free public goods, just as TCP/IP and HTTP did.",
      'With identity and authority anchored in Layer III, the unresolved frontier above the wire consists of privacy-preserving shared context (collaborating without leaking proprietary memory) and verifiable discovery and reputation registries resilient to Sybil attacks, capability spoofing, and prompt injection.',
    ],
    subPillars: [
      {
        label: 'Privacy-Preserving Shared Context',
        description:
          'Selective state disclosure enabling multi-organization agent collaboration without leaking proprietary institutional memory.',
      },
      {
        label: 'Verifiable Discovery & Reputation Registries',
        description:
          'Federated capability directories hardened against Sybil attacks, spoofed credentials, and adversarial prompt injection.',
      },
    ],
    citations: [
      {
        source: 'Protocol Landscape',
        date: 'Nov 2026',
        metric: 'MCP + A2A v1.0',
        detail:
          "Both wire specifications converged under the Linux Foundation's Agentic AI Foundation, while shared memory and privacy signals remain unstandardized.",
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
    tag: 'Layer 05 · Settlement & Exchange',
    subtitle: 'Programmable Clearing for Probabilistic Work',
    coreQuestion:
      'How can autonomous agents price services, establish contractual obligations, transfer money, and settle disputes reliably?',
    economicPrimitive: 'Programmable clearing & settlement',
    bindingBottleneck:
      'Complex probabilistic work (code verification, legal synthesis, procurement, specialist research) cannot clear reliably on simple deterministic API receipts.',
    editorialProse: [
      'Standardized retail checkout is deterministic and already being absorbed by incumbent rails via UCP, ACP, and AP2.',
      "The deeper unsolved frontier is exchange for complex, probabilistic work (code verification, legal synthesis, procurement, specialist research), which cannot settle on a simple API receipt. Clearing requires verification-gated escrow, machine-auditable proof of completion tied back to Layer II's assurance traces, Layer III's cryptographic mandates, programmable micro-settlement, and structured dispute arbitration.",
    ],
    subPillars: [
      {
        label: 'Verification-Gated Escrow',
        description:
          'Conditional capital release tied directly to machine-auditable proof of completion anchored in Layer II assurance traces.',
      },
      {
        label: 'Programmable Micro-Settlement',
        description:
          'Continuous, mandate-scoped clearing linked to Layer III cryptographic authorization across multi-agent supply chains.',
      },
      {
        label: 'Structured Dispute Arbitration',
        description:
          'Deterministic escalation paths and evidentiary adjudication when probabilistic deliverables diverge from contractual bounds.',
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
  summary:
    'You cannot clear autonomous commerce (Layer V) without federated cross-organizational coordination (Layer IV); you cannot open federated coordination without persistent identity and dynamic, revocable authority (Layer III); you cannot delegate real authority without verifiable governance, reliability, and assurance (Layer II); and you cannot run continuous assurance at scale without disciplined inference and OpEx economics for agent builders (Layer I). Solving all five layers is how intelligence graduates from a tool that merely generates into institutional infrastructure that can safely transact.',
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
      lines.push(`**Delegated Agency Chain:** ${challenge.delegationChain.join(' -> ')}`);
      lines.push('');
    }
    if (challenge.citations.length > 0) {
      lines.push('**Primary Evidence & Citations:**');
      for (const cite of challenge.citations) {
        lines.push(
          `- **${cite.source} (${cite.date})** [${cite.metric}]: ${cite.detail} (${cite.url})`,
        );
      }
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  }

  lines.push(`## ${MANIFESTO_SYNTHESIS.title}`);
  lines.push('');
  lines.push(MANIFESTO_SYNTHESIS.summary);

  return lines.join('\n');
}
