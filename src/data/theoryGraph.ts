export type TheoryNodeType = 'tradition' | 'phenomenon';

export type TheoryFilterId = 'all' | 'tradition' | 'phenomenon' | 'active-inference-stack';

export interface TheoryNode {
  id: string;
  label: string;
  sphereLabel: string;
  type: TheoryNodeType;
  parentId?: string;
  isActiveInferenceStack?: boolean;
  subConcepts?: string[];
  theoristsOrMechanisms: string[];
  brief: string;
  links: string[];
  atlasKeywordId?: string;
  searchQuery: string;
}

export interface TheoryEdge {
  id: string;
  source: string;
  target: string;
  kind: 'relational' | 'parent-child';
}

export const THEORY_FILTERS: { id: TheoryFilterId; label: string }[] = [
  { id: 'all', label: 'All Nodes' },
  { id: 'tradition', label: 'Disciplinary Traditions' },
  { id: 'phenomenon', label: 'Psychological Phenomena' },
  { id: 'active-inference-stack', label: 'Active Inference Stack' },
];

const RAW_TRADITIONS: Omit<TheoryNode, 'type'>[] = [
  {
    id: 'psychology',
    label: 'Psychology',
    sphereLabel: 'Psychology',
    subConcepts: ['Behavioral', 'Ecological', 'Developmental', 'Affective Science'],
    theoristsOrMechanisms: [
      'James J. Gibson (Ecological Affordances)',
      'Jean Piaget (Developmental Schemas)',
      'Lisa Feldman Barrett (Constructed Emotion)',
      'Reinforcement & Behavioral Adaptation',
    ],
    brief:
      'Empirical study of mind, behavior, emotion, and individual developmental trajectories across environments.',
    links: ['agency', 'perception', 'cognition', 'learning', 'memory', 'affect'],
    searchQuery: 'psychology cognitive behavioral ecological agency theory',
  },
  {
    id: 'cognitive-sciences',
    label: 'Cognitive Sciences',
    sphereLabel: 'Cognitive Sciences',
    subConcepts: [
      'Computationalism',
      'Connectionism',
      '4E Cognition (Embodied, Embedded, Enacted, Extended)',
    ],
    theoristsOrMechanisms: [
      'David Marr (Levels of Analysis)',
      'Francisco Varela & Evan Thompson (Enactivism)',
      'Andy Clark (Extended Mind)',
      'Distributed Parallel Representations',
    ],
    brief:
      'Interdisciplinary investigation of information processing, mental representations, and embodied intelligence across biological and artificial substrates.',
    links: ['perception', 'cognition', 'intelligence', 'learning', 'memory'],
    searchQuery: 'cognitive science 4E cognition computationalism AI',
  },
  {
    id: 'neuroscience',
    label: 'Neuroscience',
    sphereLabel: 'Neuroscience',
    isActiveInferenceStack: true,
    subConcepts: ['Systems Neuroscience', 'Computational Neurobiology', 'Neural Correlates'],
    theoristsOrMechanisms: [
      'Cortical Predictive Hierarchies',
      'Synaptic Plasticity & Neuromodulation',
      'Systems & Computational Neurobiology',
      'Neural Correlates of Consciousness (NCC)',
    ],
    brief:
      'Mechanistic study of neural circuits, biophysical signaling, and hierarchical cortical architectures underlying behavior and subjective experience.',
    links: ['perception', 'cognition', 'intelligence', 'learning', 'memory', 'affect', 'sentience'],
    searchQuery: 'computational systems neuroscience cortical hierarchy intelligence',
  },
  {
    id: 'free-energy-principle',
    label: 'Free Energy Principle',
    sphereLabel: 'Free Energy Principle',
    parentId: 'neuroscience',
    isActiveInferenceStack: true,
    subConcepts: ['Variational Free Energy', 'Markov Blankets', 'Self-Organization'],
    theoristsOrMechanisms: [
      'Karl Friston (Variational Free Energy)',
      'Markov Blanket Statistical Boundaries',
      'Non-Equilibrium Steady States',
      'Surprise Minimization & Self-Evidencing',
    ],
    brief:
      'Variational principle (Friston) stating that self-organizing biological and cognitive systems persist by minimizing variational free energy (an upper bound on sensory surprise).',
    links: ['agency', 'perception', 'cognition', 'intelligence', 'learning', 'sentience', 'governance'],
    searchQuery: '"Free Energy Principle" Karl Friston variational inference agency',
  },
  {
    id: 'predictive-processing',
    label: 'Predictive Processing',
    sphereLabel: 'Predictive Processing',
    parentId: 'neuroscience',
    isActiveInferenceStack: true,
    subConcepts: ['Hierarchical Bayesian Brain', 'Precision Weighting', 'Prediction Error'],
    theoristsOrMechanisms: [
      'Andy Clark (Surfing Uncertainty)',
      'Jakob Hohwy (The Predictive Mind)',
      'Rajesh Rao & Dana Ballard (Predictive Coding)',
      'Precision-Weighted Error Propagation',
    ],
    brief:
      'Hierarchical Bayesian brain framework where top-down generative models continuously predict bottom-up sensory inputs and update on prediction errors.',
    links: ['perception', 'cognition', 'learning', 'memory', 'affect'],
    searchQuery: '"Predictive Processing" Bayesian brain prediction error',
  },
  {
    id: 'active-inference',
    label: 'Active Inference',
    sphereLabel: 'Active Inference',
    parentId: 'neuroscience',
    isActiveInferenceStack: true,
    subConcepts: ['Expected Free Energy', 'Epistemic & Pragmatic Value', 'Policy Selection'],
    theoristsOrMechanisms: [
      'Thomas Parr, Giovanni Pezzulo & Karl Friston',
      'Expected Free Energy (Epistemic + Pragmatic)',
      'Generative Policy Planning',
      'Perception–Action Unification',
    ],
    brief:
      'Unifies perception and action under expected free energy minimization—agents either update internal world models to match sensations or act on the world to fulfill predictions.',
    links: ['agency', 'perception', 'cognition', 'intelligence', 'learning', 'governance', 'compliance'],
    searchQuery: '"Active Inference" expected free energy autonomous AI agents',
  },
  {
    id: 'social-active-inference',
    label: 'Social Active Inference',
    sphereLabel: 'Social Active Inference',
    parentId: 'neuroscience',
    isActiveInferenceStack: true,
    subConcepts: ['Shared Generative Models', 'Cultural Niche Construction', 'Epistemic Trust'],
    theoristsOrMechanisms: [
      'Maxwell Ramstead & Axel Constant (Cultural Niche Construction)',
      'Shared Multi-Agent Generative Priors',
      'Deontic Cues & Norm Internalization',
      'Collective Epistemic Trust',
    ],
    brief:
      'Extends active inference to multi-agent collectives, modeling shared generative models, cultural niche construction, norm internalization, and coordinated epistemic trust.',
    links: ['agency', 'cognition', 'affect', 'axiology', 'governance', 'compliance'],
    searchQuery: '"Social Active Inference" cultural niche construction multi-agent',
  },
  {
    id: 'cybernetics-control',
    label: 'Cybernetics & Control Theory',
    sphereLabel: 'Cybernetics & Control',
    subConcepts: [
      'Homeostasis',
      'Law of Requisite Variety (Ashby)',
      'Perceptual Control Theory',
      'Closed-Loop Feedback',
    ],
    theoristsOrMechanisms: [
      'Norbert Wiener (Circular Causal Feedback)',
      'W. Ross Ashby (Law of Requisite Variety)',
      'William T. Powers (Perceptual Control Theory)',
      'Stafford Beer (Viable System Model)',
    ],
    brief:
      'Mathematical study of circular causal feedback loops, regulatory governance, and goal-directed control in machines, organisms, and organizations.',
    links: ['agency', 'perception', 'intelligence', 'learning', 'governance', 'compliance'],
    searchQuery: 'cybernetics control theory Ashby requisite variety AI governance',
  },
  {
    id: 'philosophy-of-mind',
    label: 'Philosophy of Mind',
    sphereLabel: 'Philosophy of Mind',
    subConcepts: [
      'Phenomenology',
      'Functionalism',
      'Dual-Aspect Monism',
      'Epistemology',
      'Value Theory',
    ],
    theoristsOrMechanisms: [
      'Edmund Husserl & Maurice Merleau-Ponty (Phenomenology)',
      'Daniel Dennett (Intentional Stance)',
      'David Chalmers (Hard Problem & Functionalism)',
      'Thomas Nagel & Value Epistemology',
    ],
    brief:
      'Foundational inquiry into consciousness, intentionality, qualia, normative value structures, and the ontological status of mind.',
    links: ['agency', 'perception', 'cognition', 'phenomenology', 'sentience', 'axiology'],
    searchQuery: 'philosophy of mind consciousness intentionality AI axiology',
  },
  {
    id: 'social-sciences',
    label: 'Social Sciences',
    sphereLabel: 'Social Sciences',
    subConcepts: ['Institutional Economics', 'Sociology', 'Game Theory', 'Cultural Evolution'],
    theoristsOrMechanisms: [
      'Elinor Ostrom (Polycentric Institutional Governance)',
      'Ronald Coase & Douglass North (Institutional Economics)',
      'Mechanism Design & Evolutionary Game Theory',
      'Distributed Human–Agent Coordination',
    ],
    brief:
      'Macro-scale analysis of collective coordination, institutional rules, incentive architectures, normative compliance, and distributed human-agent systems.',
    links: ['agency', 'memory', 'axiology', 'governance', 'compliance'],
    searchQuery: 'institutional economics game theory multi-agent social sciences AI',
  },
];

const RAW_PHENOMENA: Omit<TheoryNode, 'type' | 'links'>[] = [
  {
    id: 'agency',
    label: 'Agency',
    sphereLabel: 'Agency',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Counterfactual Policy Selection',
      'Goal-Directed Causal Authorship',
      'Expected Free Energy Minimization',
      'Intentional Stance & Delegation',
    ],
    brief:
      'Capacity of a system to model counterfactual futures, select policies, and initiate autonomous goal-directed action in an environment.',
    atlasKeywordId: 'agency',
    searchQuery: 'agency theory active inference autonomous systems',
  },
  {
    id: 'perception',
    label: 'Perception',
    sphereLabel: 'Perception',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Sensory Transduction & Active Sampling',
      'Hierarchical Predictive Coding',
      'Ecological Affordance Detection',
      'Multimodal World Grounding',
    ],
    brief:
      'Active inference and sensory transduction transforming noisy environmental signals into structured, actionable world representations.',
    atlasKeywordId: 'perception',
    searchQuery: 'active perception predictive processing cognitive science',
  },
  {
    id: 'cognition',
    label: 'Cognition',
    sphereLabel: 'Cognition',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Internal World-Model Simulation',
      'Hierarchical Inference & Planning',
      'Working Memory & Symbolic Abstraction',
      '4E Embodied & Extended Processing',
    ],
    brief:
      'Internal manipulation of representations, reasoning, planning, abstraction, and world-model simulation.',
    atlasKeywordId: 'cognition',
    searchQuery: 'cognition world models predictive brain cognitive science',
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    sphereLabel: 'Intelligence',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Uncertainty Minimization Efficiency',
      'Cross-Domain Generalization',
      'Requisite Variety in Complex Environments',
      'Sample-Efficient Adaptive Control',
    ],
    brief:
      'Generalizable adaptive competence—the efficiency with which an agent minimizes uncertainty and achieves goals across novel environments.',
    atlasKeywordId: 'intelligence',
    searchQuery: 'adaptive intelligence free energy cybernetics cognitive science',
  },
  {
    id: 'learning',
    label: 'Learning',
    sphereLabel: 'Learning',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Bayesian Parameter & Structure Updating',
      'Prediction-Error Minimization',
      'Synaptic & Continual Plasticity',
      'Closed-Loop Feedback Adaptation',
    ],
    brief:
      'Structural and parametric updating of generative models across timescales via error correction, reinforcement, and experience.',
    atlasKeywordId: 'continuous-online-learning',
    searchQuery: 'bayesian learning predictive coding neural plasticity',
  },
  {
    id: 'memory',
    label: 'Memory',
    sphereLabel: 'Memory',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Episodic Trace Consolidation',
      'Semantic & Procedural Priors',
      'Institutional & Cultural Retention',
      'Multi-Timescale Context Retrieval',
    ],
    brief:
      'Multi-timescale encoding, consolidation, and retrieval of episodic traces, semantic structures, and institutional state.',
    atlasKeywordId: 'agent-memory',
    searchQuery: 'memory consolidation generative priors cognitive neuroscience',
  },
  {
    id: 'affect',
    label: 'Affect',
    sphereLabel: 'Affect',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Interoceptive Precision Weighting',
      'Expected Free-Energy Gradients',
      'Homeostatic Valence & Arousal',
      'Social Salience & Emotional Attunement',
    ],
    brief:
      'Valence and arousal signals encoding interoceptive precision, expected free-energy gradients, and homeostatic salience.',
    atlasKeywordId: 'affect',
    searchQuery: 'affective neuroscience interoceptive inference valence arousal',
  },
  {
    id: 'phenomenology',
    label: 'Phenomenology',
    sphereLabel: 'Phenomenology',
    theoristsOrMechanisms: [
      'First-Person Subjective Structure',
      'Intentionality & Aboutness',
      'Temporal Consciousness & Lived Presence',
      'Neurophenomenology Bridges',
    ],
    brief:
      'First-person subjective structure of lived experience, intentionality, and temporal awareness.',
    atlasKeywordId: 'phenomenology',
    searchQuery: 'phenomenology philosophy of mind intentionality consciousness',
  },
  {
    id: 'sentience',
    label: 'Sentience',
    sphereLabel: 'Sentience',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Phenomenal Consciousness & Qualia',
      'Valence-Laden Subjective Feeling',
      'Biophysical & Markov-Blanket Criteria',
      'Moral Status Thresholds',
    ],
    brief:
      'Capacity for phenomenal consciousness, subjective feeling, and valence-laden experience.',
    atlasKeywordId: 'digital-personhood',
    searchQuery: 'sentience neuroscience free energy principle philosophy of mind',
  },
  {
    id: 'axiology',
    label: 'Axiology',
    sphereLabel: 'Axiology',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Intrinsic vs. Instrumental Value Theory',
      'Preference Priors & Normative Weighting',
      'Pluralistic Social Value Aggregation',
      'Ethical Alignment Objectives',
    ],
    brief:
      'Theory of value—how preferences, intrinsic vs. instrumental worth, and ethical priors are structured and weighted.',
    atlasKeywordId: 'axiology',
    searchQuery: 'axiology value theory social sciences philosophy AI alignment',
  },
  {
    id: 'governance',
    label: 'Governance',
    sphereLabel: 'Governance',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Meta-Level Control & Viable Systems',
      'Polycentric Institutional Rules',
      'Shared Deontic Priors & Alignment',
      'Requisite Variety in Multi-Agent Regulation',
    ],
    brief:
      'Meta-level control architectures, institutional rules, and boundary constraints regulating multi-agent coordination and alignment.',
    atlasKeywordId: 'governance',
    searchQuery: 'cybernetic governance active inference institutional control',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    sphereLabel: 'Compliance',
    isActiveInferenceStack: true,
    theoristsOrMechanisms: [
      'Behavioral Adherence to Normative Priors',
      'Deontic Cue Following & Rule Internalization',
      'Closed-Loop Constraint Enforcement',
      'Verifiable Auditability under Uncertainty',
    ],
    brief:
      'Behavioral adherence to normative priors, statutory rules, and safety constraints under uncertainty.',
    atlasKeywordId: 'compliance',
    searchQuery: 'normative compliance social active inference control theory',
  },
];

// Build strictly bidirectional links so traditions <-> phenomena stay 100% symmetric
const phenomenonLinkMap: Record<string, string[]> = {};
for (const phen of RAW_PHENOMENA) {
  phenomenonLinkMap[phen.id] = [];
}
for (const trad of RAW_TRADITIONS) {
  for (const targetId of trad.links) {
    if (phenomenonLinkMap[targetId] && !phenomenonLinkMap[targetId].includes(trad.id)) {
      phenomenonLinkMap[targetId].push(trad.id);
    }
  }
}

export const THEORY_TRADITIONS: TheoryNode[] = RAW_TRADITIONS.map((item) => ({
  ...item,
  type: 'tradition',
}));

export const THEORY_PHENOMENA: TheoryNode[] = RAW_PHENOMENA.map((item) => ({
  ...item,
  type: 'phenomenon',
  links: phenomenonLinkMap[item.id] ?? [],
}));

export const THEORY_NODES: TheoryNode[] = [...THEORY_TRADITIONS, ...THEORY_PHENOMENA];

export const THEORY_NODE_MAP: Record<string, TheoryNode> = Object.fromEntries(
  THEORY_NODES.map((node) => [node.id, node]),
);

// Deduplicated undirected relational edges + parent-child edges
export const THEORY_EDGES: TheoryEdge[] = (() => {
  const edges: TheoryEdge[] = [];
  const seen = new Set<string>();

  for (const node of THEORY_NODES) {
    if (node.parentId) {
      edges.push({
        id: `parent:${node.parentId}->${node.id}`,
        source: node.parentId,
        target: node.id,
        kind: 'parent-child',
      });
    }
    for (const targetId of node.links) {
      const [a, b] = node.id < targetId ? [node.id, targetId] : [targetId, node.id];
      const key = `rel:${a}--${b}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({
          id: key,
          source: node.id,
          target: targetId,
          kind: 'relational',
        });
      }
    }
  }

  return edges;
})();

export function getConnectedNodeIds(nodeId: string): string[] {
  const node = THEORY_NODE_MAP[nodeId];
  if (!node) return [];
  const connected = new Set<string>(node.links);
  if (node.parentId) {
    connected.add(node.parentId);
  }
  for (const candidate of THEORY_NODES) {
    if (candidate.parentId === nodeId) {
      connected.add(candidate.id);
    }
  }
  return Array.from(connected);
}

export function getTheoryGoogleUrl(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}
