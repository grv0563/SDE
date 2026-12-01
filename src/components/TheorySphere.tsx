import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GitBranch, Pause, Play, RotateCcw, Search, X } from 'lucide-react';
import {
  SUB_THEORY_MAP,
  THEORY_EDGES,
  THEORY_NODES,
  THEORY_NODE_MAP,
  getConnectedNodeIds,
  getTheoryGoogleUrl,
  type TheoryFilterId,
  type TheoryNode,
} from '../data/theoryGraph';

interface TheorySphereProps {
  activeFilter: TheoryFilterId;
  selectedId: string | null;
  activeSubTheoryId?: string | null;
  onSelectNode: (id: string | null) => void;
  onClearSubTheory?: () => void;
}

interface TheorySpherePoint {
  id: string;
  r: number;
  ux: number;
  uy: number;
  uz: number;
  x: number;
  y: number;
  z: number;
}

const OUTER_RADIUS = 1.0;
const INNER_RADIUS = 0.62;

function normalizeVec(x: number, y: number, z: number): [number, number, number] {
  const len = Math.sqrt(x * x + y * y + z * z) || 1;
  return [x / len, y / len, z / len];
}

function computeTheorySpherePoints(nodes: TheoryNode[]): TheorySpherePoint[] {
  const pointById: Record<string, TheorySpherePoint> = {};

  // 1. Place the 6 top-level Disciplinary Traditions on the outer shell (r = 1.0)
  // Carefully spaced so Neuroscience sits cleanly in front-right upper octant with room for its 4 sub-frameworks
  const rootTraditionCoords: Record<string, [number, number, number]> = {
    neuroscience: normalizeVec(0.68, -0.22, 0.7),
    'cognitive-sciences': normalizeVec(-0.62, -0.58, 0.52),
    psychology: normalizeVec(-0.88, 0.25, 0.4),
    'philosophy-of-mind': normalizeVec(-0.22, 0.78, -0.58),
    'cybernetics-control': normalizeVec(0.74, 0.56, -0.37),
    'social-sciences': normalizeVec(-0.34, -0.45, -0.82),
  };

  for (const [id, [ux, uy, uz]] of Object.entries(rootTraditionCoords)) {
    pointById[id] = {
      id,
      r: OUTER_RADIUS,
      ux,
      uy,
      uz,
      x: ux * OUTER_RADIUS,
      y: uy * OUTER_RADIUS,
      z: uz * OUTER_RADIUS,
    };
  }

  // 2. Cluster the 4 Neuroscience sub-frameworks tightly around Neuroscience on the outer shell
  const neuro = pointById.neuroscience;
  // Build an orthonormal tangent basis (t1, t2) at Neuroscience's anchor on the unit sphere
  const [t1x, t1y, t1z] = normalizeVec(-neuro.uz, 0, neuro.ux);
  const t2x = neuro.uy * t1z - neuro.uz * t1y;
  const t2y = neuro.uz * t1x - neuro.ux * t1z;
  const t2z = neuro.ux * t1y - neuro.uy * t1x;

  const neuroChildren: { id: string; angle: number; spread: number }[] = [
    { id: 'free-energy-principle', angle: -0.65, spread: 0.46 },
    { id: 'predictive-processing', angle: -2.2, spread: 0.46 },
    { id: 'active-inference', angle: 0.9, spread: 0.46 },
    { id: 'social-active-inference', angle: 2.35, spread: 0.48 },
  ];

  for (const child of neuroChildren) {
    const ca = Math.cos(child.angle) * child.spread;
    const sa = Math.sin(child.angle) * child.spread;
    const [ux, uy, uz] = normalizeVec(
      neuro.ux + t1x * ca + t2x * sa,
      neuro.uy + t1y * ca + t2y * sa,
      neuro.uz + t1z * ca + t2z * sa,
    );
    pointById[child.id] = {
      id: child.id,
      r: OUTER_RADIUS,
      ux,
      uy,
      uz,
      x: ux * OUTER_RADIUS,
      y: uy * OUTER_RADIUS,
      z: uz * OUTER_RADIUS,
    };
  }

  // 3. Place the 12 Psychological Phenomena evenly on the inner core sphere (r = 0.62)
  const phenomena = nodes.filter((n) => n.type === 'phenomenon');
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  phenomena.forEach((phen, idx) => {
    const y = (1 - (idx / (phenomena.length - 1)) * 2) * 0.88;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * idx + 1.1;
    const ux = Math.cos(theta) * radiusAtY;
    const uz = Math.sin(theta) * radiusAtY;
    const uy = y;
    pointById[phen.id] = {
      id: phen.id,
      r: INNER_RADIUS,
      ux,
      uy,
      uz,
      x: ux * INNER_RADIUS,
      y: uy * INNER_RADIUS,
      z: uz * INNER_RADIUS,
    };
  });

  return nodes.map((n) => pointById[n.id]);
}

function shortestAngleDiff(current: number, target: number): number {
  const twoPi = Math.PI * 2;
  let diff = (((target - current + Math.PI) % twoPi) + twoPi) % twoPi - Math.PI;
  if (diff < -Math.PI) diff += twoPi;
  return diff;
}

const RING_SEGMENTS = 48;
const RING_ANGLES = Array.from(
  { length: RING_SEGMENTS + 1 },
  (_, i) => (i / RING_SEGMENTS) * Math.PI * 2,
);

const WIREFRAME_RINGS: {
  key: string;
  radius: number;
  plane: 'equator' | 'meridian-xy' | 'meridian-yz';
  dashed?: boolean;
}[] = [
  { key: 'inner-eq', radius: INNER_RADIUS, plane: 'equator', dashed: true },
  { key: 'inner-m1', radius: INNER_RADIUS, plane: 'meridian-xy', dashed: true },
  { key: 'outer-eq', radius: OUTER_RADIUS, plane: 'equator' },
  { key: 'outer-m1', radius: OUTER_RADIUS, plane: 'meridian-xy' },
  { key: 'outer-m2', radius: OUTER_RADIUS, plane: 'meridian-yz' },
];

function projectRingPath(
  radius: number,
  plane: 'equator' | 'meridian-xy' | 'meridian-yz',
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number,
  cx: number,
  cy: number,
  maxRadius: number,
  focal: number,
): string {
  let d = '';
  for (let i = 0; i < RING_ANGLES.length; i += 1) {
    const a = RING_ANGLES[i];
    const ca = Math.cos(a) * radius;
    const sa = Math.sin(a) * radius;
    const px = plane === 'meridian-yz' ? 0 : ca;
    const py = plane === 'equator' ? 0 : sa;
    const pz = plane === 'equator' ? sa : plane === 'meridian-yz' ? ca : 0;

    const x1 = px * cosY + pz * sinY;
    const z1 = -px * sinY + pz * cosY;
    const y2 = py * cosX - z1 * sinX;
    const z2 = py * sinX + z1 * cosX;

    const perspective = focal / (focal - z2 * maxRadius * 0.85);
    const sx = cx + x1 * maxRadius * perspective;
    const sy = cy + y2 * maxRadius * perspective;
    d += i === 0 ? `M${sx.toFixed(1)},${sy.toFixed(1)}` : `L${sx.toFixed(1)},${sy.toFixed(1)}`;
  }
  return `${d}Z`;
}

function matchesTheoryFilter(node: TheoryNode, filter: TheoryFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'tradition') return node.type === 'tradition';
  if (filter === 'phenomenon') return node.type === 'phenomenon';
  return Boolean(node.isActiveInferenceStack);
}

export function TheorySphere({
  activeFilter,
  selectedId,
  activeSubTheoryId = null,
  onSelectNode,
  onClearSubTheory,
}: TheorySphereProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const edgeRefs = useRef<Record<string, SVGPathElement | null>>({});
  const ringRefs = useRef<Record<string, SVGPathElement | null>>({});
  const silhouetteRefs = useRef<Record<string, SVGCircleElement | null>>({});

  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [showRelationalLinks, setShowRelationalLinks] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [indexQuery, setIndexQuery] = useState('');

  const basePoints = useMemo(() => computeTheorySpherePoints(THEORY_NODES), []);
  const pointMap = useMemo(() => {
    const map: Record<string, TheorySpherePoint> = {};
    for (const pt of basePoints) map[pt.id] = pt;
    return map;
  }, [basePoints]);

  const activeSubTheory = activeSubTheoryId ? (SUB_THEORY_MAP[activeSubTheoryId] ?? null) : null;
  const subTheoryModeActive = Boolean(activeSubTheory) && !hoveredId;

  const activeFocusId = hoveredId ?? (activeSubTheory ? activeSubTheory.traditionId : selectedId);
  const activeConnectedSet = useMemo(() => {
    if (!activeFocusId) return new Set<string>();
    if (subTheoryModeActive && activeSubTheory) {
      return new Set<string>([activeSubTheory.traditionId, ...activeSubTheory.linkedPhenomena]);
    }
    return new Set<string>([activeFocusId, ...getConnectedNodeIds(activeFocusId)]);
  }, [activeFocusId, subTheoryModeActive, activeSubTheory]);

  const stateRef = useRef({
    rotX: -0.14,
    rotY: -0.35,
    velX: 0,
    velY: 0.0018,
    dragging: false,
    dragMoved: false,
    lastPointerX: 0,
    lastPointerY: 0,
    radius: 255,
    width: 960,
    height: 600,
    targetRotX: null as number | null,
    targetRotY: null as number | null,
    hoveredId: null as string | null,
    selectedId: null as string | null,
    activeFocusId: null as string | null,
    subTheoryModeActive: false,
    activeFilter: 'all' as TheoryFilterId,
    showRelationalLinks: true,
    isPaused: false,
    reducedMotion: false,
    connectedSet: new Set<string>(),
  });

  useEffect(() => {
    stateRef.current.hoveredId = hoveredId;
    stateRef.current.activeFocusId = activeFocusId;
    stateRef.current.subTheoryModeActive = subTheoryModeActive;
    stateRef.current.connectedSet = activeConnectedSet;
  }, [hoveredId, activeFocusId, subTheoryModeActive, activeConnectedSet]);

  useEffect(() => {
    stateRef.current.activeFilter = activeFilter;
  }, [activeFilter]);

  useEffect(() => {
    stateRef.current.showRelationalLinks = showRelationalLinks;
  }, [showRelationalLinks]);

  useEffect(() => {
    stateRef.current.isPaused = isPaused;
  }, [isPaused]);

  // Smoothly turn selected node toward the front face (+Z)
  useEffect(() => {
    stateRef.current.selectedId = selectedId;
    if (!selectedId) return;
    const pt = pointMap[selectedId];
    if (!pt) return;

    const targetY = -Math.atan2(pt.ux, pt.uz);
    const zAfterY = Math.sqrt(pt.ux * pt.ux + pt.uz * pt.uz);
    const targetX = Math.atan2(pt.uy, zAfterY);

    stateRef.current.targetRotY = targetY;
    stateRef.current.targetRotX = Math.max(-1.15, Math.min(1.15, targetX));
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
  }, [selectedId, pointMap]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    stateRef.current.reducedMotion = mq.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      stateRef.current.reducedMotion = e.matches;
      if (e.matches) setIsPaused(true);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = rect.width || 960;
      const h = rect.height || 600;
      const minDim = Math.min(w, h);
      const computedRadius = Math.max(138, Math.min(265, minDim * 0.43));
      stateRef.current.width = w;
      stateRef.current.height = h;
      stateRef.current.radius = computedRadius;
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 60fps 3D projection for 22 dual-shell nodes, parent-child tethers, and curved Bezier edges
  useEffect(() => {
    let frameId = 0;

    const renderFrame = () => {
      const s = stateRef.current;

      if (s.targetRotX !== null && s.targetRotY !== null) {
        const dx = shortestAngleDiff(s.rotX, s.targetRotX);
        const dy = shortestAngleDiff(s.rotY, s.targetRotY);
        s.rotX += dx * 0.1;
        s.rotY += dy * 0.1;
        if (Math.abs(dx) < 0.004 && Math.abs(dy) < 0.004) {
          s.rotX = s.targetRotX;
          s.rotY = s.targetRotY;
          s.targetRotX = null;
          s.targetRotY = null;
        }
      } else if (!s.dragging) {
        if (!s.isPaused && !s.hoveredId && !s.reducedMotion) {
          s.velY += (0.0018 - s.velY) * 0.03;
          s.velX += (0.00018 - s.velX) * 0.04;
        } else {
          s.velX *= 0.84;
          s.velY *= 0.84;
        }
        s.rotX += s.velX;
        s.rotY += s.velY;
      }

      const cosY = Math.cos(s.rotY);
      const sinY = Math.sin(s.rotY);
      const cosX = Math.cos(s.rotX);
      const sinX = Math.sin(s.rotX);
      const cx = s.width / 2;
      const cy = s.height / 2;
      const maxRadius = s.radius;
      const focal = maxRadius * 3.1;

      // Update shell silhouettes
      const outerCircle = silhouetteRefs.current.outer;
      if (outerCircle) {
        outerCircle.setAttribute('cx', cx.toFixed(1));
        outerCircle.setAttribute('cy', cy.toFixed(1));
        outerCircle.setAttribute('r', (maxRadius * OUTER_RADIUS).toFixed(1));
      }
      const innerCircle = silhouetteRefs.current.inner;
      if (innerCircle) {
        innerCircle.setAttribute('cx', cx.toFixed(1));
        innerCircle.setAttribute('cy', cy.toFixed(1));
        innerCircle.setAttribute('r', (maxRadius * INNER_RADIUS).toFixed(1));
      }

      // Update rotating wireframe rings
      for (let i = 0; i < WIREFRAME_RINGS.length; i += 1) {
        const ring = WIREFRAME_RINGS[i];
        const pathEl = ringRefs.current[ring.key];
        if (!pathEl) continue;
        pathEl.setAttribute(
          'd',
          projectRingPath(
            ring.radius,
            ring.plane,
            cosY,
            sinY,
            cosX,
            sinX,
            cx,
            cy,
            maxRadius,
            focal,
          ),
        );
      }

      // Project all 22 nodes & cache screen coordinates for Bezier edge drawing
      const projected: Record<string, { sx: number; sy: number; z2: number }> = {};
      const focusId = s.activeFocusId;

      for (let i = 0; i < basePoints.length; i += 1) {
        const pt = basePoints[i];
        const node = THEORY_NODES[i];
        const el = nodeRefs.current[pt.id];
        if (!el) continue;

        const x1 = pt.x * cosY + pt.z * sinY;
        const z1 = -pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const perspective = focal / (focal - z2 * maxRadius * 0.85);
        const sx = cx + x1 * maxRadius * perspective;
        const sy = cy + y2 * maxRadius * perspective;

        projected[pt.id] = { sx, sy, z2 };

        const localZ = Math.max(-1, Math.min(1, z2 / pt.r));
        const isActive = focusId === node.id;
        const isConnected = focusId ? s.connectedSet.has(node.id) : false;
        const filterMatch = matchesTheoryFilter(node, s.activeFilter);

        let scale = node.type === 'tradition' ? 0.82 + ((localZ + 1) / 2) * 0.24 : 0.82 + ((localZ + 1) / 2) * 0.2;
        if (isActive) {
          scale = Math.max(scale, 1.09);
        } else if (isConnected) {
          scale = Math.max(scale, 1.02);
        }

        let opacity: number;
        if (focusId) {
          // Focus mode: connected nodes at 1.0 opacity, unconnected smoothly dimmed to 0.18
          opacity = isActive || isConnected ? 1 : 0.18;
        } else {
          if (z2 < 0) {
            const backFactor = 1 + localZ;
            const eq = node.type === 'tradition' ? 0.52 : 0.44;
            opacity = 0.2 + backFactor * (eq - 0.2);
          } else {
            opacity =
              node.type === 'tradition'
                ? 0.84 + localZ * 0.16
                : 0.72 + localZ * 0.24;
          }
          if (!filterMatch) {
            opacity *= 0.18;
          }
        }

        const zIndex = isActive
          ? 90
          : isConnected
            ? 70
            : Math.round((z2 + 1.1) * 24) + 10;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      // Draw 3D-projected curved quadratic Bezier relational edges + Neuroscience parent-child tethers
      for (let i = 0; i < THEORY_EDGES.length; i += 1) {
        const edge = THEORY_EDGES[i];
        const pathEl = edgeRefs.current[edge.id];
        if (!pathEl) continue;

        const pA = projected[edge.source];
        const pB = projected[edge.target];
        if (!pA || !pB) continue;

        const touchesFocus =
          Boolean(focusId) &&
          (edge.source === focusId || edge.target === focusId) &&
          (!s.subTheoryModeActive ||
            (edge.kind === 'relational' &&
              s.connectedSet.has(edge.source) &&
              s.connectedSet.has(edge.target)));

        if (edge.kind === 'parent-child') {
          // Subtle outward arc hugging the outer shell between Neuroscience and its sub-frameworks
          const midX = (pA.sx + pB.sx) / 2;
          const midY = (pA.sy + pB.sy) / 2;
          const ctrlX = midX + (midX - cx) * 0.14;
          const ctrlY = midY + (midY - cy) * 0.14;
          pathEl.setAttribute(
            'd',
            `M${pA.sx.toFixed(1)},${pA.sy.toFixed(1)} Q${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${pB.sx.toFixed(1)},${pB.sy.toFixed(1)}`,
          );

          const parentOpacity = focusId
            ? touchesFocus
              ? 0.9
              : 0.14
            : s.activeFilter === 'phenomenon'
              ? 0.12
              : 0.65;
          pathEl.setAttribute('stroke', touchesFocus ? '#1E3A8A' : '#8A8A82');
          pathEl.setAttribute('stroke-width', touchesFocus ? '1.6' : '1.1');
          pathEl.setAttribute('opacity', parentOpacity.toFixed(2));
        } else {
          // Cross-shell curved Bezier relational edge bending gently toward/around sphere center
          const midX = (pA.sx + pB.sx) / 2;
          const midY = (pA.sy + pB.sy) / 2;
          // Pull control point slightly toward the center for graceful orbital arcs
          const bend = 0.24;
          const ctrlX = midX * (1 - bend) + cx * bend;
          const ctrlY = midY * (1 - bend) + cy * bend;
          pathEl.setAttribute(
            'd',
            `M${pA.sx.toFixed(1)},${pA.sy.toFixed(1)} Q${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${pB.sx.toFixed(1)},${pB.sy.toFixed(1)}`,
          );

          if (touchesFocus) {
            pathEl.setAttribute('stroke', '#1E3A8A');
            pathEl.setAttribute('stroke-width', '1.6');
            pathEl.setAttribute('opacity', '0.78');
          } else if (!focusId && s.showRelationalLinks) {
            const srcNode = THEORY_NODE_MAP[edge.source];
            const tgtNode = THEORY_NODE_MAP[edge.target];
            const filterBoth =
              srcNode &&
              tgtNode &&
              matchesTheoryFilter(srcNode, s.activeFilter) &&
              matchesTheoryFilter(tgtNode, s.activeFilter);
            const avgDepth = (pA.z2 + pB.z2) / 2;
            const ambientOpacity = filterBoth ? (avgDepth > 0 ? 0.26 : 0.1) : 0.04;
            pathEl.setAttribute('stroke', '#A1A19A');
            pathEl.setAttribute('stroke-width', '0.85');
            pathEl.setAttribute('opacity', ambientOpacity.toFixed(2));
          } else {
            pathEl.setAttribute('opacity', '0');
          }
        }
      }

      frameId = window.requestAnimationFrame(renderFrame);
    };

    frameId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(frameId);
  }, [basePoints]);

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.dragMoved = false;
    s.targetRotX = null;
    s.targetRotY = null;
    s.lastPointerX = event.clientX;
    s.lastPointerY = event.clientY;
  }, []);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = event.clientX - s.lastPointerX;
    const dy = event.clientY - s.lastPointerY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      s.dragMoved = true;
    }
    s.lastPointerX = event.clientX;
    s.lastPointerY = event.clientY;

    const sensitivity = 0.0052;
    s.rotY += dx * sensitivity;
    s.rotX -= dy * sensitivity;
    s.velY = dx * sensitivity * 0.6;
    s.velX = -dy * sensitivity * 0.6;
  }, []);

  const handlePointerUp = useCallback(() => {
    stateRef.current.dragging = false;
  }, []);

  const handleResetView = useCallback(() => {
    onClearSubTheory?.();
    onSelectNode(null);
    setHoveredId(null);
    setIsPaused(false);
    stateRef.current.targetRotX = -0.14;
    stateRef.current.targetRotY = -0.35;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0.0018;
  }, [onClearSubTheory, onSelectNode]);

  const handleNodeClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    if (stateRef.current.dragMoved) {
      stateRef.current.dragMoved = false;
      return;
    }
    onSelectNode(id);
  };

  const filteredIndexNodes = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    return [...THEORY_NODES]
      .sort((a, b) => a.label.localeCompare(b.label))
      .filter((node) => {
        if (!matchesTheoryFilter(node, activeFilter)) return false;
        if (!q) return true;
        return (
          node.label.toLowerCase().includes(q) ||
          node.brief.toLowerCase().includes(q) ||
          (node.subConcepts?.some((s) => s.toLowerCase().includes(q)) ?? false)
        );
      });
  }, [activeFilter, indexQuery]);

  const activeInspectorNode = activeFocusId ? THEORY_NODE_MAP[activeFocusId] ?? null : null;
  const activeInspectorConnected =
    subTheoryModeActive && activeSubTheory
      ? activeSubTheory.linkedPhenomena
          .map((id) => THEORY_NODE_MAP[id])
          .filter((n): n is TheoryNode => Boolean(n))
      : activeInspectorNode
        ? getConnectedNodeIds(activeInspectorNode.id)
            .map((id) => THEORY_NODE_MAP[id])
            .filter((n): n is TheoryNode => Boolean(n))
        : [];

  return (
    <div className="flex flex-col">
      {/* Control Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-muted">
          Outer Shell (<span className="font-mono tabular-nums">r=1.0</span>): Disciplinary Traditions{' '}
          <span aria-hidden="true">·</span> Inner Core (
          <span className="font-mono tabular-nums">r=0.62</span>): Psychological Phenomena
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowRelationalLinks((prev) => !prev)}
            aria-pressed={showRelationalLinks}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              showRelationalLinks
                ? 'border-ink bg-ink text-white'
                : 'border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>Show Relational Links</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume orbital rotation' : 'Pause orbital rotation'}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink whitespace-nowrap shrink-0"
          >
            {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset sphere orientation"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setIndexOpen((o) => !o)}
            aria-expanded={indexOpen}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
              indexOpen
                ? 'border-lapis bg-lapis text-white'
                : 'border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Index ({THEORY_NODES.length})</span>
          </button>
        </div>
      </div>

      {/* Full-Bleed Dual-Shell 3D Interactive Sphere Canvas */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative h-[520px] w-full select-none overflow-hidden rounded-xl border border-hairline bg-surface sm:h-[590px] lg:h-[640px] cursor-grab active:cursor-grabbing touch-none"
        aria-label="Interactive 3D Theory and Scholarship Traditions keyword sphere linking disciplinary traditions to psychological phenomena"
      >
        {/* 3D-Projected Concentric Wireframes + Curved Bezier Relational Edges + Parent Tethers */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          <circle
            ref={(el) => {
              silhouetteRefs.current.outer = el;
            }}
            cx="480"
            cy="300"
            r="250"
            fill="none"
            stroke="#e5e5e0"
            strokeWidth="1"
          />
          <circle
            ref={(el) => {
              silhouetteRefs.current.inner = el;
            }}
            cx="480"
            cy="300"
            r="155"
            fill="none"
            stroke="#e5e5e0"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />

          {WIREFRAME_RINGS.map((ring) => (
            <path
              key={ring.key}
              ref={(el) => {
                ringRefs.current[ring.key] = el;
              }}
              d=""
              fill="none"
              stroke="#e5e5e0"
              strokeWidth={ring.radius === OUTER_RADIUS ? 0.85 : 0.7}
              strokeDasharray={ring.dashed ? '2 4' : undefined}
              opacity={ring.radius === OUTER_RADIUS ? 0.85 : 0.65}
            />
          ))}

          {/* Relational Curved Bezier Edges & Neuroscience Dashed Parent-Child Tethers */}
          {THEORY_EDGES.map((edge) => (
            <path
              key={edge.id}
              ref={(el) => {
                edgeRefs.current[edge.id] = el;
              }}
              d=""
              fill="none"
              stroke={edge.kind === 'parent-child' ? '#8A8A82' : '#1E3A8A'}
              strokeWidth={edge.kind === 'parent-child' ? 1.1 : 1.3}
              strokeDasharray={edge.kind === 'parent-child' ? '4 3' : undefined}
              strokeLinecap="round"
              opacity={0}
            />
          ))}
        </svg>

        {/* Native HTML <a> Hyperlink Nodes across Outer Traditions & Inner Phenomena */}
        {THEORY_NODES.map((node) => {
          const isActive = activeFocusId === node.id;
          const isConnected = Boolean(activeFocusId) && activeConnectedSet.has(node.id) && !isActive;
          const isTradition = node.type === 'tradition';
          const isSubFramework = Boolean(node.parentId);

          let nodeClasses: string;
          if (isActive) {
            nodeClasses =
              'bg-lapis text-white border border-lapis shadow-sm font-semibold ' +
              (isTradition ? 'font-serif text-[14px] sm:text-[15px]' : 'font-sans text-[13px] sm:text-[14px]');
          } else if (isConnected) {
            nodeClasses =
              'bg-lapis-soft text-lapis border border-lapis/40 font-semibold ' +
              (isTradition ? 'font-serif text-[13.5px] sm:text-[14.5px]' : 'font-sans text-[12.5px] sm:text-[13.5px]');
          } else if (isTradition) {
            nodeClasses = isSubFramework
              ? 'font-serif text-[12.5px] sm:text-[13.5px] font-semibold text-ink bg-canvas/95 border border-dashed border-hairline-strong'
              : 'font-serif text-[13.5px] sm:text-[15px] font-semibold text-ink bg-surface/95 border border-hairline-strong';
          } else {
            nodeClasses =
              'font-sans text-[12px] sm:text-[13px] font-medium text-ink-secondary bg-surface/80';
          }

          return (
            <a
              key={node.id}
              ref={(el) => {
                nodeRefs.current[node.id] = el;
              }}
              href={getTheoryGoogleUrl(node.searchQuery)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleNodeClick(e, node.id)}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
              onFocus={() => setHoveredId(node.id)}
              onBlur={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
              title={`${node.label} (${isTradition ? 'Disciplinary Tradition' : 'Psychological Phenomenon'}) — Click to inspect`}
              className={`absolute left-0 top-0 inline-block whitespace-nowrap rounded-md px-2.5 py-1 leading-none transition-colors duration-150 will-change-transform ${nodeClasses}`}
              style={{
                transform: 'translate3d(480px, 300px, 0) translate(-50%, -50%)',
              }}
            >
              {node.sphereLabel}
            </a>
          );
        })}

        {/* Compact Floating Graph Inspector Overlay (when hovering/selecting a node or sub-theory) */}
        {activeInspectorNode && !indexOpen && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute bottom-4 left-4 right-4 z-95 max-w-md rounded-lg border border-hairline bg-surface/96 p-4 shadow-sm backdrop-blur-sm sm:right-auto"
          >
            {subTheoryModeActive && activeSubTheory ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-ink-muted">
                      <span className="font-medium text-lapis">
                        {activeSubTheory.traditionLabel}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">[{activeSubTheory.period}]</span>
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-ink">
                      {activeSubTheory.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-ink-secondary">
                      {activeSubTheory.theorists.join(', ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => (onClearSubTheory ? onClearSubTheory() : onSelectNode(null))}
                    aria-label="Clear sub-theory highlight"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-ink-muted hover:bg-surface-subtle hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {activeSubTheory.contribution}
                </p>

                {activeInspectorConnected.length > 0 && (
                  <div className="mt-3 border-t border-hairline pt-2.5">
                    <p className="mb-1.5 text-[11px] text-ink-muted">
                      Isolated Linked Phenomena ({activeInspectorConnected.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeInspectorConnected.map((conn) => (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => onSelectNode(conn.id)}
                          className="rounded border border-lapis/30 bg-lapis-soft px-2 py-0.5 text-[11px] font-medium text-lapis transition-colors hover:border-lapis hover:bg-lapis hover:text-white"
                        >
                          {conn.sphereLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-ink-muted">
                      <span className="font-medium text-lapis">
                        {activeInspectorNode.type === 'tradition'
                          ? 'Disciplinary Tradition'
                          : 'Psychological Phenomenon'}
                      </span>
                      {activeInspectorNode.parentId && THEORY_NODE_MAP[activeInspectorNode.parentId] && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>Parent: {THEORY_NODE_MAP[activeInspectorNode.parentId].label}</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-ink">
                      {activeInspectorNode.label}
                    </h3>
                  </div>
                  {selectedId === activeInspectorNode.id && (
                    <button
                      type="button"
                      onClick={() => onSelectNode(null)}
                      aria-label="Clear active selection"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-ink-muted hover:bg-surface-subtle hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {activeInspectorNode.brief}
                </p>

                {activeInspectorConnected.length > 0 && (
                  <div className="mt-3 border-t border-hairline pt-2.5">
                    <p className="mb-1.5 text-[11px] text-ink-muted">
                      Connected Concepts ({activeInspectorConnected.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeInspectorConnected.map((conn) => (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => onSelectNode(conn.id)}
                          className="rounded border border-hairline bg-canvas px-2 py-0.5 text-[11px] font-medium text-ink transition-colors hover:border-lapis hover:text-lapis"
                        >
                          {conn.sphereLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Quiet Bottom-Right Interaction Caption */}
        <div className="pointer-events-none absolute bottom-3.5 right-4 hidden text-[11px] text-ink-muted lg:block">
          <span>Drag to rotate · Hover or click to trace Bezier links</span>
        </div>

        {/* Searchable Index (22) Overlay Drawer */}
        {indexOpen && (
          <div
            role="dialog"
            aria-label={`Search all ${THEORY_NODES.length} theory traditions and phenomena`}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute inset-0 z-100 flex flex-col bg-surface/98 p-4 backdrop-blur-sm sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-hairline pb-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={indexQuery}
                  onChange={(e) => setIndexQuery(e.target.value)}
                  placeholder={`Search ${THEORY_NODES.length} traditions, frameworks, and phenomena...`}
                  autoFocus
                  className="h-10 w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-lapis focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label="Close theory index"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              {filteredIndexNodes.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  No theory nodes match &ldquo;{indexQuery}&rdquo;.
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2">
                  {filteredIndexNodes.map((node) => {
                    const active = selectedId === node.id;
                    return (
                      <li key={node.id} className="border-b border-hairline/70">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectNode(node.id);
                            setIndexOpen(false);
                          }}
                          className={`flex w-full items-baseline justify-between gap-3 py-2.5 text-left transition-colors ${
                            active ? 'text-lapis' : 'text-ink hover:text-lapis'
                          }`}
                        >
                          <span className="text-sm font-medium">{node.label}</span>
                          <span className="shrink-0 text-[11px] text-ink-muted">
                            {node.type === 'tradition' ? 'Tradition' : 'Phenomenon'}
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono tabular-nums">{node.links.length} links</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
