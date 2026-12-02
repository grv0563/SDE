export type TheoryNodeType = 'tradition' | 'phenomenon';

export type TheoryFilterId = 'all' | 'tradition' | 'phenomenon' | 'active-inference-stack';

export type TheoryEraId = 'all' | 'classical' | 'cognitive' | 'frontier';

export interface SubTheory {
  id: string;
  name: string;
  year: number;
  period: string;
  theorists: string[];
  contribution: string;
  linkedPhenomena: string[];
}

export interface ChronologicalSubTheory extends SubTheory {
  traditionId: string;
  traditionLabel: string;
}

export type TheoryHierarchyLevel = 'root-tradition' | 'sub-framework' | 'phenomenon';

export interface TheoryNode {
  id: string;
  label: string;
  sphereLabel: string;
  type: TheoryNodeType;
  hierarchyLevel?: TheoryHierarchyLevel;
  parentId?: string;
  childIds?: string[];
  isActiveInferenceStack?: boolean;
  subConcepts?: string[];
  theoristsOrMechanisms: string[];
  theories?: SubTheory[];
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

export const THEORY_ERAS: { id: TheoryEraId; label: string; range: [number, number] | null }[] = [
  { id: 'all', label: 'All Eras', range: null },
  { id: 'classical', label: 'Classical & Cybernetic (1781–1979)', range: [1781, 1979] },
  { id: 'cognitive', label: 'Cognitive & Institutional (1980–2005)', range: [1980, 2005] },
  { id: 'frontier', label: 'Active Inference & Frontier (2006–Present)', range: [2006, 2100] },
];

const RAW_TRADITIONS: Omit<TheoryNode, 'type'>[] = [
  {
    id: 'psychology',
    label: 'Psychology',
    sphereLabel: 'Psychology',
    subConcepts: ['Behavioral', 'Ecological', 'Developmental', 'Affective Science'],
    theoristsOrMechanisms: [
      'B.F. Skinner (Operant Conditioning)',
      'James J. Gibson (Ecological Affordances)',
      'Albert Bandura (Social Cognitive Theory)',
      'Lisa Feldman Barrett (Constructed Emotion)',
    ],
    theories: [
      {
        id: 'operant-conditioning',
        name: 'Operant & Behavioral Conditioning',
        year: 1938,
        period: '1938',
        theorists: ['B.F. Skinner'],
        contribution:
          'Environmental reinforcement schedules shaping policy selection and learning.',
        linkedPhenomena: ['agency', 'learning'],
      },
      {
        id: 'ecological-psychology',
        name: 'Ecological Psychology & Affordances',
        year: 1979,
        period: '1979',
        theorists: ['James J. Gibson'],
        contribution:
          'Direct perception of action possibilities embedded in the organism-environment niche.',
        linkedPhenomena: ['agency', 'perception'],
      },
      {
        id: 'social-cognitive-theory',
        name: 'Social Cognitive Theory & Self-Efficacy',
        year: 1986,
        period: '1986',
        theorists: ['Albert Bandura'],
        contribution:
          'Triadic reciprocal determinism linking human agency, observational learning, and self-regulation.',
        linkedPhenomena: ['agency', 'cognition', 'learning'],
      },
      {
        id: 'constructed-emotion',
        name: 'Constructed Emotion & Interoception',
        year: 2017,
        period: '2017',
        theorists: ['Lisa Feldman Barrett'],
        contribution:
          'Affect and emotion as predictive interoceptive categorization rather than fixed neural modules.',
        linkedPhenomena: ['perception', 'affect', 'memory'],
      },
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
      'Allen Newell & Herbert A. Simon (Physical Symbol Systems)',
      'Rumelhart, McClelland & Hinton (Parallel Distributed Processing)',
      'Varela, Rosch & Thompson (Enactive Cognition)',
      'Andy Clark & David Chalmers (Extended Mind)',
    ],
    theories: [
      {
        id: 'physical-symbol-systems',
        name: 'Physical Symbol System Hypothesis',
        year: 1976,
        period: '1976',
        theorists: ['Allen Newell', 'Herbert A. Simon'],
        contribution:
          'Cognition and intelligence as formal symbol manipulation over structured representations.',
        linkedPhenomena: ['cognition', 'intelligence'],
      },
      {
        id: 'connectionism-pdp',
        name: 'Parallel Distributed Processing',
        year: 1986,
        period: '1986',
        theorists: ['David Rumelhart', 'James McClelland', 'Geoffrey Hinton'],
        contribution:
          'Sub-symbolic learning and memory distributed across weighted neural networks.',
        linkedPhenomena: ['cognition', 'learning', 'memory'],
      },
      {
        id: 'enactive-cognition',
        name: 'Enactive & Embodied Cognition',
        year: 1991,
        period: '1991',
        theorists: ['Francisco Varela', 'Eleanor Rosch', 'Evan Thompson'],
        contribution:
          'Cognition emerging through dynamic sensorimotor coupling between an autonomous agent and its world.',
        linkedPhenomena: ['perception', 'cognition'],
      },
      {
        id: 'extended-mind',
        name: 'Extended Mind Thesis',
        year: 1998,
        period: '1998',
        theorists: ['Andy Clark', 'David Chalmers'],
        contribution:
          'Cognitive processes and memory offloading across external artifacts, tools, and environments.',
        linkedPhenomena: ['cognition', 'memory'],
      },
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
      'Donald Hebb (Hebbian Synaptic Plasticity)',
      'Bernard Baars & Stanislas Dehaene (Global Workspace)',
      'Antonio Damasio (Somatic Marker Hypothesis)',
    ],
    theories: [
      {
        id: 'hebbian-plasticity',
        name: 'Hebbian Synaptic Plasticity',
        year: 1949,
        period: '1949',
        theorists: ['Donald Hebb'],
        contribution:
          'Associative learning and memory consolidation via correlated neural firing.',
        linkedPhenomena: ['learning', 'memory'],
      },
      {
        id: 'global-workspace',
        name: 'Global Workspace Theory',
        year: 1988,
        period: '1988',
        theorists: ['Bernard Baars', 'Stanislas Dehaene'],
        contribution:
          'Conscious access and cognition via cortical broadcasting across specialized modules.',
        linkedPhenomena: ['cognition', 'sentience'],
      },
      {
        id: 'somatic-marker',
        name: 'Somatic Marker Hypothesis',
        year: 1994,
        period: '1994',
        theorists: ['Antonio Damasio'],
        contribution:
          'Bioregulatory affect and visceral signals guiding rational decision-making and agency.',
        linkedPhenomena: ['affect', 'cognition'],
      },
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
      'Karl Friston & Jakob Hohwy (Markov Blankets & Self-Evidencing)',
    ],
    theories: [
      {
        id: 'fep-biological',
        name: 'Free Energy Principle for Biological Systems',
        year: 2006,
        period: '2006–2010',
        theorists: ['Karl Friston'],
        contribution:
          'Variational minimization of free energy (surprise upper bound) as the fundamental imperative of self-organizing systems.',
        linkedPhenomena: [
          'agency',
          'perception',
          'cognition',
          'intelligence',
          'learning',
          'sentience',
        ],
      },
      {
        id: 'markov-blankets',
        name: 'Markov Blankets & Self-Evidencing',
        year: 2013,
        period: '2013',
        theorists: ['Karl Friston', 'Jakob Hohwy'],
        contribution:
          'Statistical boundaries separating internal states from external states while preserving system identity.',
        linkedPhenomena: ['agency', 'governance'],
      },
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
      'Rajesh Rao & Dana Ballard (Hierarchical Predictive Coding)',
      'Andy Clark & Jakob Hohwy (Precision-Weighted Prediction Error)',
    ],
    theories: [
      {
        id: 'predictive-coding',
        name: 'Hierarchical Predictive Coding',
        year: 1999,
        period: '1999',
        theorists: ['Rajesh Rao', 'Dana Ballard'],
        contribution:
          'Top-down generative predictions suppressing bottom-up sensory redundancy, passing only prediction errors upward.',
        linkedPhenomena: ['perception', 'learning', 'memory'],
      },
      {
        id: 'precision-weighting',
        name: 'Precision-Weighted Prediction Error',
        year: 2013,
        period: '2013–2016',
        theorists: ['Andy Clark', 'Jakob Hohwy'],
        contribution:
          'Attention, perception, and affect governed by precision-weighted prediction error minimization.',
        linkedPhenomena: ['perception', 'cognition', 'affect'],
      },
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
      'Karl Friston, Thomas Parr & Giovanni Pezzulo (Epistemic Foraging)',
      'Karl Friston, Richard Rosch & Thomas Parr (Deep Temporal Models)',
    ],
    theories: [
      {
        id: 'epistemic-foraging',
        name: 'Active Inference & Epistemic Foraging',
        year: 2015,
        period: '2015–2017',
        theorists: ['Karl Friston', 'Thomas Parr', 'Giovanni Pezzulo'],
        contribution:
          'Unifying perception and action under Expected Free Energy (balancing pragmatic value and epistemic information gain).',
        linkedPhenomena: ['agency', 'perception', 'intelligence', 'learning'],
      },
      {
        id: 'deep-temporal-aif',
        name: 'Deep Temporal Active Inference',
        year: 2018,
        period: '2018',
        theorists: ['Karl Friston', 'Richard Rosch', 'Thomas Parr'],
        contribution:
          'Hierarchical generative models spanning nested timescales for planning, governance, and counterfactual agency.',
        linkedPhenomena: ['agency', 'cognition', 'governance', 'compliance'],
      },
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
      'Maxwell Ramstead, Axel Constant & Samuel Veissière (Cultural Niche Construction)',
      'Michael Levin, Karl Friston & Mahault Albarracin (Scale-Free Cognition)',
    ],
    theories: [
      {
        id: 'cultural-niche-aif',
        name: 'Thinking Through Other Minds & Cultural Niche Construction',
        year: 2018,
        period: '2018–2020',
        theorists: ['Maxwell Ramstead', 'Axel Constant', 'Samuel Veissière'],
        contribution:
          'Shared generative models, deontic cues, and cultural practices coordinating collective compliance and axiology.',
        linkedPhenomena: ['cognition', 'affect', 'axiology', 'compliance'],
      },
      {
        id: 'collective-aif',
        name: 'Collective Active Inference & Scale-Free Cognition',
        year: 2022,
        period: '2022–2024',
        theorists: ['Michael Levin', 'Karl Friston', 'Mahault Albarracin'],
        contribution:
          'Cognitive light cones and multi-scale alignment across biological and synthetic collectives.',
        linkedPhenomena: ['agency', 'governance', 'compliance'],
      },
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
      'Norbert Wiener (Control & Communication)',
      'W. Ross Ashby (Law of Requisite Variety)',
      'Stafford Beer (Viable System Model)',
      'William T. Powers (Perceptual Control Theory)',
    ],
    theories: [
      {
        id: 'cybernetics',
        name: 'Cybernetics: Control & Communication',
        year: 1948,
        period: '1948',
        theorists: ['Norbert Wiener'],
        contribution:
          'Circular causal feedback loops governing goal-directed behavior in animals and machines.',
        linkedPhenomena: ['agency', 'intelligence', 'learning'],
      },
      {
        id: 'requisite-variety',
        name: 'Law of Requisite Variety & Homeostasis',
        year: 1956,
        period: '1956',
        theorists: ['W. Ross Ashby'],
        contribution:
          'A regulator must possess at least as much internal variety as the disturbances in its environment to maintain stability.',
        linkedPhenomena: ['governance', 'compliance'],
      },
      {
        id: 'viable-system-model',
        name: 'Viable System Model',
        year: 1972,
        period: '1972',
        theorists: ['Stafford Beer'],
        contribution:
          'Recursive cybernetic architecture for autonomous organizational governance and adaptation.',
        linkedPhenomena: ['agency', 'governance'],
      },
      {
        id: 'perceptual-control',
        name: 'Perceptual Control Theory',
        year: 1973,
        period: '1973',
        theorists: ['William T. Powers'],
        contribution:
          'Behavior as the control of perception via hierarchical reference signals rather than open-loop stimulus-response.',
        linkedPhenomena: ['agency', 'perception'],
      },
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
      'Immanuel Kant (Transcendental Idealism)',
      'Franz Brentano & Edmund Husserl (Descriptive Phenomenology)',
      'Hilary Putnam (Functionalism)',
      'David Chalmers (Hard Problem & Qualia)',
    ],
    theories: [
      {
        id: 'transcendental-idealism',
        name: 'Transcendental Idealism & Synthetic Priors',
        year: 1781,
        period: '1781',
        theorists: ['Immanuel Kant'],
        contribution:
          'Structural categories of perception and cognition preceding empirical experience.',
        linkedPhenomena: ['perception', 'cognition', 'axiology'],
      },
      {
        id: 'descriptive-phenomenology',
        name: 'Intentionality & Descriptive Phenomenology',
        year: 1900,
        period: '1900–1913',
        theorists: ['Franz Brentano', 'Edmund Husserl'],
        contribution:
          'First-person structure of consciousness and the directedness of mental states toward objects.',
        linkedPhenomena: ['cognition', 'phenomenology'],
      },
      {
        id: 'functionalism',
        name: 'Multiple Realizability & Functionalism',
        year: 1967,
        period: '1967',
        theorists: ['Hilary Putnam'],
        contribution:
          'Mental states defined by causal-functional roles rather than biological substrate, grounding machine intelligence.',
        linkedPhenomena: ['agency', 'cognition'],
      },
      {
        id: 'hard-problem-qualia',
        name: 'Hard Problem of Consciousness & Qualia',
        year: 1995,
        period: '1995',
        theorists: ['David Chalmers'],
        contribution:
          'Explaining phenomenal sentience and subjective experience beyond functional cognitive mechanisms.',
        linkedPhenomena: ['phenomenology', 'sentience'],
      },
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
      'Ronald Coase & Douglass North (Transaction Cost Economics)',
      'Herbert A. Simon (Bounded Rationality)',
      'Leonid Hurwicz & Noam Nisan (Mechanism Design)',
      'Elinor Ostrom (Polycentric Governance)',
    ],
    theories: [
      {
        id: 'transaction-cost-institutions',
        name: 'Institutions & Transaction Cost Economics',
        year: 1937,
        period: '1937 / 1990',
        theorists: ['Ronald Coase', 'Douglass North'],
        contribution:
          'Formal rules and informal norms structuring human exchange, institutional memory, and compliance.',
        linkedPhenomena: ['memory', 'governance', 'compliance'],
      },
      {
        id: 'bounded-rationality',
        name: 'Bounded Rationality & Satisficing',
        year: 1955,
        period: '1955',
        theorists: ['Herbert A. Simon'],
        contribution:
          'Decision-making and organizational governance under cognitive, informational, and computational limits.',
        linkedPhenomena: ['agency', 'governance'],
      },
      {
        id: 'mechanism-design',
        name: 'Mechanism Design & Algorithmic Game Theory',
        year: 1973,
        period: '1973 / 2007',
        theorists: ['Leonid Hurwicz', 'Noam Nisan'],
        contribution:
          'Engineering incentive-compatible rules so self-interested agents converge on socially optimal outcomes.',
        linkedPhenomena: ['axiology', 'governance', 'compliance'],
      },
      {
        id: 'polycentric-governance',
        name: 'Governing the Commons (Polycentric Governance)',
        year: 1990,
        period: '1990',
        theorists: ['Elinor Ostrom'],
        contribution:
          'Self-governing institutional design principles enabling cooperative compliance without centralized coercion.',
        linkedPhenomena: ['agency', 'axiology', 'governance', 'compliance'],
      },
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

// Build explicit parent -> children hierarchy map across traditions
const childTraditionMap: Record<string, string[]> = {};
for (const trad of RAW_TRADITIONS) {
  if (trad.parentId) {
    if (!childTraditionMap[trad.parentId]) {
      childTraditionMap[trad.parentId] = [];
    }
    childTraditionMap[trad.parentId].push(trad.id);
  }
}

export const THEORY_TRADITIONS: TheoryNode[] = RAW_TRADITIONS.map((item) => ({
  ...item,
  type: 'tradition',
  hierarchyLevel: item.parentId ? 'sub-framework' : 'root-tradition',
  childIds: childTraditionMap[item.id] ?? [],
}));

export const THEORY_PHENOMENA: TheoryNode[] = RAW_PHENOMENA.map((item) => ({
  ...item,
  type: 'phenomenon',
  hierarchyLevel: 'phenomenon',
  links: phenomenonLinkMap[item.id] ?? [],
}));

export const THEORY_NODES: TheoryNode[] = [...THEORY_TRADITIONS, ...THEORY_PHENOMENA];

export const THEORY_NODE_MAP: Record<string, TheoryNode> = Object.fromEntries(
  THEORY_NODES.map((node) => [node.id, node]),
);

// Explicit hierarchical tree grouping root disciplinary traditions with nested sub-frameworks
export const THEORY_HIERARCHY: { root: TheoryNode; subFrameworks: TheoryNode[] }[] =
  THEORY_TRADITIONS.filter((t) => !t.parentId).map((root) => ({
    root,
    subFrameworks: (root.childIds ?? [])
      .map((childId) => THEORY_NODE_MAP[childId])
      .filter((n): n is TheoryNode => Boolean(n)),
  }));

export function getChildTraditions(traditionId: string): TheoryNode[] {
  const node = THEORY_NODE_MAP[traditionId];
  if (!node?.childIds?.length) return [];
  return node.childIds
    .map((id) => THEORY_NODE_MAP[id])
    .filter((n): n is TheoryNode => Boolean(n));
}

// Flatten all 31 historical sub-theories sorted ascending by primary formulation year (1781 -> 2024)
export const ALL_SUB_THEORIES: ChronologicalSubTheory[] = THEORY_TRADITIONS.flatMap((trad) =>
  (trad.theories ?? []).map((theory) => ({
    ...theory,
    traditionId: trad.id,
    traditionLabel: trad.label,
  })),
).sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));

export const SUB_THEORY_MAP: Record<string, ChronologicalSubTheory> = Object.fromEntries(
  ALL_SUB_THEORIES.map((item) => [item.id, item]),
);

export function getSubTheoriesForPhenomenon(phenomenonId: string): ChronologicalSubTheory[] {
  return ALL_SUB_THEORIES.filter((t) => t.linkedPhenomena.includes(phenomenonId));
}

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
