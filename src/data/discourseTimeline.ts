export interface TimelinePoint {
  date: string; // ISO YYYY-MM-DD (quarter start)
  quarter: string; // e.g., "2024 Q4"
  values: Record<string, number>; // Normalized discourse index 0-100
}

export interface TimelineSeriesMeta {
  id: string;
  keywordId: string;
  label: string;
  color: string;
  defaultVisible: boolean;
  trajectoryNote: string;
}

export interface DiscourseMilestone {
  date: string;
  quarter: string;
  shortLabel: string;
  title: string;
  description: string;
  featuredSeriesIds: string[];
}

export const TIMELINE_SERIES: TimelineSeriesMeta[] = [
  {
    id: 'ai-agents',
    keywordId: 'ai-agents',
    label: 'AI Agents',
    color: '#0D0D0D',
    defaultVisible: true,
    trajectoryNote:
      'Accelerated from early tool-calling experiments in 2023 to the dominant enterprise and consumer software paradigm by 2026.',
  },
  {
    id: 'agi',
    keywordId: 'agi',
    label: 'AGI',
    color: '#9A3412',
    defaultVisible: true,
    trajectoryNote:
      'Surged into mainstream public and policy discourse after late-2022 reasoning breakthroughs, stabilizing as a permanent benchmark debate.',
  },
  {
    id: 'agentic-web',
    keywordId: 'agentic-web',
    label: 'Agentic Web',
    color: '#1E3A8A',
    defaultVisible: true,
    trajectoryNote:
      'Emerged in late 2024 as protocols shifted web architecture from human-browsed pages to machine-authenticated capability endpoints.',
  },
  {
    id: 'agent-reliability',
    keywordId: 'agent-reliability',
    label: 'Agent Reliability',
    color: '#14532D',
    defaultVisible: true,
    trajectoryNote:
      'Inflected sharply as production deployments exposed compounding multi-step error rates, making reliability the primary autonomy gate.',
  },
  {
    id: 'self-driving-economy',
    keywordId: 'self-driving-economy',
    label: 'Self Driving Economy',
    color: '#78350F',
    defaultVisible: true,
    trajectoryNote:
      'Expanded from conceptual framing into macroeconomic discourse around autonomous commerce, hybrid organizations, and continuous settlement.',
  },
  {
    id: 'a2a-coordination',
    keywordId: 'a2a-coordination',
    label: 'A2A Coordination',
    color: '#475569',
    defaultVisible: false,
    trajectoryNote:
      'Gained rapid traction in 2025–2026 as cross-vendor agent-to-agent negotiation and task delegation standards matured.',
  },
  {
    id: 'ai-safety',
    keywordId: 'ai-safety',
    label: 'AI Safety',
    color: '#5B21B6',
    defaultVisible: false,
    trajectoryNote:
      'Expanded from academic alignment theory into statutory governance, red-teaming, and runtime agent containment.',
  },
  {
    id: 'semantic-web',
    keywordId: 'semantic-web',
    label: 'Semantic Web',
    color: '#78716C',
    defaultVisible: false,
    trajectoryNote:
      'A long-standing ontological foundation experiencing renewed relevance in 2025–2026 as structured grounding for the Agentic Web.',
  },
];

export const DISCOURSE_MILESTONES: DiscourseMilestone[] = [
  {
    date: '2022-10-01',
    quarter: '2022 Q4',
    shortLabel: 'Foundation Shift',
    title: 'Mainstream Foundation Models',
    description:
      'Conversational foundation models enter mass public adoption, pushing AGI and AI Safety from specialist journals into global economic discourse.',
    featuredSeriesIds: ['agi', 'ai-safety'],
  },
  {
    date: '2023-07-01',
    quarter: '2023 Q3',
    shortLabel: 'Early Agent Loops',
    title: 'Tool-Use & Autonomous Prototypes',
    description:
      'First wave of recursive agent loops demonstrates autonomous planning potential while highlighting fragility on multi-step tasks.',
    featuredSeriesIds: ['ai-agents', 'agi', 'ai-safety'],
  },
  {
    date: '2024-10-01',
    quarter: '2024 Q4',
    shortLabel: 'Enterprise Agents',
    title: 'Production Agentic Workflows',
    description:
      'Organizations move past chat copilots toward bounded action-taking agents, sparking sharp focus on Agent Reliability and the Agentic Web.',
    featuredSeriesIds: ['ai-agents', 'agent-reliability', 'agentic-web'],
  },
  {
    date: '2025-07-01',
    quarter: '2025 Q3',
    shortLabel: 'A2A & Web Protocols',
    title: 'Standardized Agentic Web & A2A',
    description:
      'Open capability registries and Agent-to-Agent protocols catalyze Agentic Commerce and revive Semantic Web ontology grounding.',
    featuredSeriesIds: ['agentic-web', 'a2a-coordination', 'semantic-web'],
  },
  {
    date: '2026-07-01',
    quarter: '2026 Q3',
    shortLabel: 'Hybrid Economy',
    title: 'Self Driving & Hybrid Organizations',
    description:
      'Discourse converges on verifiable reliability benchmarks, governance-by-design, and the structural emergence of the Self Driving Economy.',
    featuredSeriesIds: ['self-driving-economy', 'agent-reliability', 'ai-agents'],
  },
];

// Quarterly normalized search & discourse momentum index (0–100) from 2021 Q1 to 2026 Q4
export const TIMELINE_DATA: TimelinePoint[] = [
  {
    date: '2021-01-01',
    quarter: '2021 Q1',
    values: {
      'ai-agents': 9,
      agi: 14,
      'agentic-web': 1,
      'agent-reliability': 2,
      'self-driving-economy': 3,
      'a2a-coordination': 1,
      'ai-safety': 12,
      'semantic-web': 28,
    },
  },
  {
    date: '2021-04-01',
    quarter: '2021 Q2',
    values: {
      'ai-agents': 10,
      agi: 15,
      'agentic-web': 1,
      'agent-reliability': 2,
      'self-driving-economy': 3,
      'a2a-coordination': 1,
      'ai-safety': 13,
      'semantic-web': 27,
    },
  },
  {
    date: '2021-07-01',
    quarter: '2021 Q3',
    values: {
      'ai-agents': 10,
      agi: 16,
      'agentic-web': 1,
      'agent-reliability': 2,
      'self-driving-economy': 4,
      'a2a-coordination': 1,
      'ai-safety': 14,
      'semantic-web': 26,
    },
  },
  {
    date: '2021-10-01',
    quarter: '2021 Q4',
    values: {
      'ai-agents': 11,
      agi: 17,
      'agentic-web': 1,
      'agent-reliability': 3,
      'self-driving-economy': 4,
      'a2a-coordination': 1,
      'ai-safety': 15,
      'semantic-web': 25,
    },
  },
  {
    date: '2022-01-01',
    quarter: '2022 Q1',
    values: {
      'ai-agents': 12,
      agi: 19,
      'agentic-web': 2,
      'agent-reliability': 3,
      'self-driving-economy': 5,
      'a2a-coordination': 1,
      'ai-safety': 17,
      'semantic-web': 24,
    },
  },
  {
    date: '2022-04-01',
    quarter: '2022 Q2',
    values: {
      'ai-agents': 13,
      agi: 22,
      'agentic-web': 2,
      'agent-reliability': 3,
      'self-driving-economy': 5,
      'a2a-coordination': 2,
      'ai-safety': 20,
      'semantic-web': 23,
    },
  },
  {
    date: '2022-07-01',
    quarter: '2022 Q3',
    values: {
      'ai-agents': 14,
      agi: 25,
      'agentic-web': 2,
      'agent-reliability': 4,
      'self-driving-economy': 6,
      'a2a-coordination': 2,
      'ai-safety': 23,
      'semantic-web': 22,
    },
  },
  {
    date: '2022-10-01',
    quarter: '2022 Q4',
    values: {
      'ai-agents': 18,
      agi: 46,
      'agentic-web': 3,
      'agent-reliability': 5,
      'self-driving-economy': 7,
      'a2a-coordination': 2,
      'ai-safety': 38,
      'semantic-web': 21,
    },
  },
  {
    date: '2023-01-01',
    quarter: '2023 Q1',
    values: {
      'ai-agents': 26,
      agi: 68,
      'agentic-web': 4,
      'agent-reliability': 7,
      'self-driving-economy': 9,
      'a2a-coordination': 3,
      'ai-safety': 56,
      'semantic-web': 20,
    },
  },
  {
    date: '2023-04-01',
    quarter: '2023 Q2',
    values: {
      'ai-agents': 39,
      agi: 74,
      'agentic-web': 6,
      'agent-reliability': 10,
      'self-driving-economy': 11,
      'a2a-coordination': 4,
      'ai-safety': 64,
      'semantic-web': 20,
    },
  },
  {
    date: '2023-07-01',
    quarter: '2023 Q3',
    values: {
      'ai-agents': 42,
      agi: 66,
      'agentic-web': 8,
      'agent-reliability': 12,
      'self-driving-economy': 13,
      'a2a-coordination': 5,
      'ai-safety': 61,
      'semantic-web': 19,
    },
  },
  {
    date: '2023-10-01',
    quarter: '2023 Q4',
    values: {
      'ai-agents': 47,
      agi: 79,
      'agentic-web': 11,
      'agent-reliability': 15,
      'self-driving-economy': 16,
      'a2a-coordination': 7,
      'ai-safety': 69,
      'semantic-web': 19,
    },
  },
  {
    date: '2024-01-01',
    quarter: '2024 Q1',
    values: {
      'ai-agents': 54,
      agi: 76,
      'agentic-web': 15,
      'agent-reliability': 20,
      'self-driving-economy': 19,
      'a2a-coordination': 9,
      'ai-safety': 65,
      'semantic-web': 20,
    },
  },
  {
    date: '2024-04-01',
    quarter: '2024 Q2',
    values: {
      'ai-agents': 62,
      agi: 74,
      'agentic-web': 21,
      'agent-reliability': 26,
      'self-driving-economy': 23,
      'a2a-coordination': 13,
      'ai-safety': 63,
      'semantic-web': 21,
    },
  },
  {
    date: '2024-07-01',
    quarter: '2024 Q3',
    values: {
      'ai-agents': 71,
      agi: 78,
      'agentic-web': 29,
      'agent-reliability': 34,
      'self-driving-economy': 28,
      'a2a-coordination': 19,
      'ai-safety': 62,
      'semantic-web': 22,
    },
  },
  {
    date: '2024-10-01',
    quarter: '2024 Q4',
    values: {
      'ai-agents': 81,
      agi: 83,
      'agentic-web': 40,
      'agent-reliability': 44,
      'self-driving-economy': 35,
      'a2a-coordination': 27,
      'ai-safety': 64,
      'semantic-web': 24,
    },
  },
  {
    date: '2025-01-01',
    quarter: '2025 Q1',
    values: {
      'ai-agents': 87,
      agi: 85,
      'agentic-web': 52,
      'agent-reliability': 53,
      'self-driving-economy': 42,
      'a2a-coordination': 39,
      'ai-safety': 66,
      'semantic-web': 27,
    },
  },
  {
    date: '2025-04-01',
    quarter: '2025 Q2',
    values: {
      'ai-agents': 91,
      agi: 82,
      'agentic-web': 63,
      'agent-reliability': 62,
      'self-driving-economy': 49,
      'a2a-coordination': 52,
      'ai-safety': 65,
      'semantic-web': 30,
    },
  },
  {
    date: '2025-07-01',
    quarter: '2025 Q3',
    values: {
      'ai-agents': 94,
      agi: 80,
      'agentic-web': 73,
      'agent-reliability': 70,
      'self-driving-economy': 56,
      'a2a-coordination': 62,
      'ai-safety': 64,
      'semantic-web': 32,
    },
  },
  {
    date: '2025-10-01',
    quarter: '2025 Q4',
    values: {
      'ai-agents': 96,
      agi: 84,
      'agentic-web': 80,
      'agent-reliability': 76,
      'self-driving-economy': 63,
      'a2a-coordination': 69,
      'ai-safety': 66,
      'semantic-web': 34,
    },
  },
  {
    date: '2026-01-01',
    quarter: '2026 Q1',
    values: {
      'ai-agents': 97,
      agi: 81,
      'agentic-web': 85,
      'agent-reliability': 82,
      'self-driving-economy': 70,
      'a2a-coordination': 74,
      'ai-safety': 67,
      'semantic-web': 35,
    },
  },
  {
    date: '2026-04-01',
    quarter: '2026 Q2',
    values: {
      'ai-agents': 98,
      agi: 79,
      'agentic-web': 89,
      'agent-reliability': 87,
      'self-driving-economy': 77,
      'a2a-coordination': 79,
      'ai-safety': 68,
      'semantic-web': 36,
    },
  },
  {
    date: '2026-07-01',
    quarter: '2026 Q3',
    values: {
      'ai-agents': 99,
      agi: 82,
      'agentic-web': 92,
      'agent-reliability': 91,
      'self-driving-economy': 83,
      'a2a-coordination': 83,
      'ai-safety': 70,
      'semantic-web': 38,
    },
  },
  {
    date: '2026-10-01',
    quarter: '2026 Q4',
    values: {
      'ai-agents': 100,
      agi: 84,
      'agentic-web': 95,
      'agent-reliability': 94,
      'self-driving-economy': 88,
      'a2a-coordination': 86,
      'ai-safety': 71,
      'semantic-web': 39,
    },
  },
];
