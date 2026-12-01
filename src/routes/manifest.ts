import { EXTERNAL_LINKS } from '../data/editorialContent';
import type { PageId } from '../types/discourse';

export type PillarSectionId = 'disruption-convergence' | 'future-progress';

export interface RouteNavItem {
  id: string;
  path: string;
  navLabel: string;
  title: string;
  breadcrumbLabel: string;
  shortDescription?: string;
  external?: boolean;
  children?: RouteNavItem[];
}

export interface RouteMeta {
  id: string;
  path: string;
  navLabel: string;
  title: string;
  breadcrumbLabel: string;
  parentPath: string | null;
  sectionId?: PillarSectionId;
  shortDescription?: string;
}

export const NAV_PILLARS: RouteNavItem[] = [
  {
    id: 'home',
    path: '/',
    navLabel: 'Home',
    title: 'Self Driving Economy — Autonomous & Hybrid Agentic Discourse',
    breadcrumbLabel: 'Home',
    shortDescription: '100-Concept 3D Atlas, Discourse Timeline, and Core Thesis.',
  },
  {
    id: 'thesis',
    path: '/thesis',
    navLabel: 'The Thesis (SDE)',
    title: 'The Thesis (SDE)',
    breadcrumbLabel: 'The Thesis (SDE)',
    shortDescription:
      'Foundational manifesto defining the Self-Driving Economy, autonomous enterprises, and macro-coordination.',
  },
  {
    id: 'disruption-convergence',
    path: '/disruption-convergence',
    navLabel: 'Disruption & Convergence',
    title: 'Disruption and Convergence',
    breadcrumbLabel: 'Disruption & Convergence',
    shortDescription:
      'AI disruption patterns, grand convergence axes, and physical ceilings of information and computation.',
    children: [
      {
        id: 'limits-of-information-processing',
        path: '/disruption-convergence/limits-of-information-processing',
        navLabel: 'Limits of Information Processing',
        title: 'Limits of Information Processing',
        breadcrumbLabel: 'Limits of Information Processing',
        shortDescription:
          'Shannon channel bounds, Landauer thermodynamic limits, and reversible computing.',
      },
      {
        id: 'limits-of-computation',
        path: '/disruption-convergence/limits-of-computation',
        navLabel: 'Limits of Computation',
        title: 'Limits of Computation',
        breadcrumbLabel: 'Limits of Computation',
        shortDescription:
          'Computability, complexity classes, Bekenstein/Margolus–Levitin ceilings, and post-Transformer scaling.',
      },
    ],
  },
  {
    id: 'theory',
    path: '/theory',
    navLabel: 'Theory',
    title: 'Theory: Scholarship Traditions & Thought of Intelligence',
    breadcrumbLabel: 'Theory',
    shortDescription:
      'Interactive 3D Keyword Sphere, 10×12 Relational Matrix, and Chronological Lineage Explorer (1781–2024).',
  },
  {
    id: 'future-progress',
    path: '/future-progress',
    navLabel: 'Future & Progress',
    title: 'Future and Progress',
    breadcrumbLabel: 'Future & Progress',
    shortDescription:
      'Civilizational velocity, stagnation risks, and the philosophical interrogation of growth vs. progress.',
    children: [
      {
        id: 'progress-ultimatum',
        path: '/future-progress/progress-ultimatum',
        navLabel: 'Progress Ultimatum',
        title: 'Progress Ultimatum',
        breadcrumbLabel: 'Progress Ultimatum',
        shortDescription:
          'Civilizational stagnation versus exponential technological acceleration.',
      },
      {
        id: 'growth-vs-progress',
        path: '/future-progress/growth-vs-progress',
        navLabel: 'Growth vs Progress',
        title: 'Growth vs Progress',
        breadcrumbLabel: 'Growth vs Progress',
        shortDescription:
          'Distinguishing quantitative expansion from qualitative civilizational advancement.',
        children: [
          {
            id: 'necessary-or-optional',
            path: '/future-progress/growth-vs-progress/necessary-or-optional',
            navLabel: 'Necessary or Optional',
            title: 'Is Growth and Progress Necessary or Optional?',
            breadcrumbLabel: 'Necessary or Optional',
            shortDescription:
              'Examining thermodynamic, demographic, and institutional imperatives for continued expansion.',
          },
          {
            id: 'alternatives',
            path: '/future-progress/growth-vs-progress/alternatives',
            navLabel: 'Alternatives to Progress',
            title: 'Alternative to Progress and Growth',
            breadcrumbLabel: 'Alternatives to Progress',
            shortDescription:
              'Steady-state economics, post-growth paradigms, and dynamic equilibrium models.',
          },
          {
            id: 'end-or-means',
            path: '/future-progress/growth-vs-progress/end-or-means',
            navLabel: 'End or Means: Intrinsic or Extrinsic',
            title: 'Growth and Progress — End or Means: Intrinsic or Extrinsic?',
            breadcrumbLabel: 'End or Means',
            shortDescription:
              'Teleological versus instrumental axiology in an autonomous economic order.',
          },
        ],
      },
    ],
  },
  {
    id: 'agent-reliability-index',
    path: EXTERNAL_LINKS.reliabilityIndexUrl,
    navLabel: 'Agent Reliability Index',
    title: 'Agent Reliability Index',
    breadcrumbLabel: 'Agent Reliability Index',
    shortDescription: 'Empirical agent execution benchmarks at agentreliabilityindex.com.',
    external: true,
  },
  {
    id: 'about',
    path: '/about',
    navLabel: 'About',
    title: 'About Self Driving Economy',
    breadcrumbLabel: 'About',
    shortDescription: 'Mission, author background, research methodology, and institutional contact.',
  },
];

// Flatten all internal routes into an indexed lookup map
export const ROUTE_BY_PATH: Record<string, RouteMeta> = (() => {
  const map: Record<string, RouteMeta> = {};

  const walk = (
    items: RouteNavItem[],
    parentPath: string | null,
    sectionId?: PillarSectionId,
  ) => {
    for (const item of items) {
      if (item.external) continue;
      const derivedSection: PillarSectionId | undefined =
        sectionId ??
        (item.id === 'disruption-convergence' || item.id === 'future-progress'
          ? item.id
          : undefined);

      map[item.path] = {
        id: item.id,
        path: item.path,
        navLabel: item.navLabel,
        title: item.title,
        breadcrumbLabel: item.breadcrumbLabel,
        parentPath,
        sectionId: derivedSection,
        shortDescription: item.shortDescription,
      };

      if (item.children) {
        walk(item.children, item.path, derivedSection);
      }
    }
  };

  walk(NAV_PILLARS, null);

  // Register supporting utility pages not in the 7-pillar top nav
  map['/contact'] = {
    id: 'contact',
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact & Correspondence',
    breadcrumbLabel: 'Contact',
    parentPath: '/about',
    shortDescription: 'Direct institutional correspondence and author archive.',
  };
  map['/reliability-index'] = {
    id: 'reliability-index',
    path: '/reliability-index',
    navLabel: 'Agent Reliability Index',
    title: 'Agent Reliability Index Overview',
    breadcrumbLabel: 'Agent Reliability Index',
    parentPath: '/',
    shortDescription: 'Overview of empirical reliability standards and external benchmark.',
  };

  return map;
})();

export const SECTION_SEQUENCES: Record<PillarSectionId, { sectionTitle: string; paths: string[] }> =
  {
    'disruption-convergence': {
      sectionTitle: 'Disruption & Convergence',
      paths: [
        '/disruption-convergence',
        '/disruption-convergence/limits-of-information-processing',
        '/disruption-convergence/limits-of-computation',
      ],
    },
    'future-progress': {
      sectionTitle: 'Future & Progress',
      paths: [
        '/future-progress',
        '/future-progress/progress-ultimatum',
        '/future-progress/growth-vs-progress',
        '/future-progress/growth-vs-progress/necessary-or-optional',
        '/future-progress/growth-vs-progress/alternatives',
        '/future-progress/growth-vs-progress/end-or-means',
      ],
    },
  };

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getRouteMeta(pathname: string): RouteMeta {
  const norm = normalizePath(pathname);
  return ROUTE_BY_PATH[norm] ?? ROUTE_BY_PATH['/'];
}

export function getBreadcrumbs(pathname: string): RouteMeta[] {
  const norm = normalizePath(pathname);
  const current = ROUTE_BY_PATH[norm];
  if (!current || current.path === '/') {
    return [ROUTE_BY_PATH['/']];
  }

  const trail: RouteMeta[] = [];
  let cursor: RouteMeta | undefined = current;
  while (cursor) {
    trail.unshift(cursor);
    cursor = cursor.parentPath ? ROUTE_BY_PATH[cursor.parentPath] : undefined;
  }

  if (trail[0]?.path !== '/') {
    trail.unshift(ROUTE_BY_PATH['/']);
  }

  return trail;
}

export function getSiblingNavigation(pathname: string): {
  sectionId: PillarSectionId;
  sectionTitle: string;
  items: RouteMeta[];
  currentIndex: number;
  prev: RouteMeta | null;
  next: RouteMeta | null;
} | null {
  const norm = normalizePath(pathname);
  const meta = ROUTE_BY_PATH[norm];
  if (!meta?.sectionId) return null;

  const sequence = SECTION_SEQUENCES[meta.sectionId];
  const items = sequence.paths
    .map((p) => ROUTE_BY_PATH[p])
    .filter((entry): entry is RouteMeta => Boolean(entry));

  const currentIndex = items.findIndex((item) => item.path === norm);
  if (currentIndex === -1) return null;

  return {
    sectionId: meta.sectionId,
    sectionTitle: sequence.sectionTitle,
    items,
    currentIndex,
    prev: currentIndex > 0 ? items[currentIndex - 1] : null,
    next: currentIndex < items.length - 1 ? items[currentIndex + 1] : null,
  };
}

export function isPathWithinPillar(pathname: string, pillarPath: string): boolean {
  const norm = normalizePath(pathname);
  if (pillarPath === '/') return norm === '/';
  return norm === pillarPath || norm.startsWith(`${pillarPath}/`);
}

// Bridge legacy PageId identifiers (used by the 100-concept Atlas) to canonical paths
export const LEGACY_PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  'sde-what': '/thesis',
  'disruption-patterns': '/disruption-convergence',
  'grand-convergence': '/disruption-convergence',
  theory: '/theory',
  'reliability-index': '/reliability-index',
  about: '/about',
  contact: '/contact',
};

export const LEGACY_PAGE_TO_LABEL: Record<PageId, string> = {
  home: 'Home',
  'sde-what': 'The Thesis (SDE)',
  'disruption-patterns': 'Disruption & Convergence',
  'grand-convergence': 'Disruption & Convergence',
  theory: 'Theory',
  'reliability-index': 'Agent Reliability Index',
  about: 'About',
  contact: 'Contact',
};
