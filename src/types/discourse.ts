export type PageId =
  | 'home'
  | 'sde-what'
  | 'disruption-patterns'
  | 'grand-convergence'
  | 'theory'
  | 'reliability-index'
  | 'about'
  | 'contact';

export type ClusterId =
  | 'all'
  | 'autonomous-systems'
  | 'agentic-economy'
  | 'human-hybrid'
  | 'mind-philosophy'
  | 'governance-frontier';

export type RadialLayer = 1 | 2 | 3;

export type ShiftTier = 'Technological' | 'Business' | 'Societal';

export interface KeywordNode {
  id: string;
  label: string;
  sphereLabel: string;
  cluster: Exclude<ClusterId, 'all'>;
  layer: RadialLayer;
  shift: ShiftTier;
  summary: string;
  discourseContext: string;
  subItems?: string[];
  relatedIds: string[];
  relatedPage: PageId;
  searchQuery: string;
  prominence?: 'primary' | 'secondary';
}

export interface AgentTaxonomyTier {
  id: string;
  index: string;
  name: string;
  scope: string;
  mandate: string;
  examples: string;
  reliabilityThreshold: string;
}

export interface DisruptionPattern {
  id: string;
  index: string;
  title: string;
  legacyPrimitive: string;
  agenticPrimitive: string;
  thesis: string;
  economicMechanism: string;
  keyTerms: string[];
}

export interface ConvergenceAxis {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  concepts: string[];
  essay: string[];
  keyQuestion: string;
}
