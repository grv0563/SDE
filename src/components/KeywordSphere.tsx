import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Search, X } from 'lucide-react';
import {
  CLUSTERS,
  CLUSTER_LABELS,
  KEYWORDS,
  LAYER_METADATA,
  SHIFT_TIERS,
  getGoogleResearchUrl,
} from '../data/keywords';
import type { ClusterId, KeywordNode, RadialLayer, ShiftTier } from '../types/discourse';

interface KeywordSphereProps {
  selectedId: string | null;
  onSelectKeyword: (id: string) => void;
}

interface SpherePoint {
  id: string;
  layer: RadialLayer;
  r: number;
  // Unit direction vector (for rotation targeting)
  ux: number;
  uy: number;
  uz: number;
  // Scaled 3D position on its concentric shell
  x: number;
  y: number;
  z: number;
}

const SHELL_RADII: Record<RadialLayer, number> = {
  1: 0.35,
  2: 0.65,
  3: 1.0,
};

// Distinct phase offsets per shell prevent inner/middle/outer nodes from aligning on identical rays
const SHELL_PHASE_OFFSET: Record<RadialLayer, number> = {
  1: 0.4,
  2: 2.1,
  3: 4.0,
};

function deterministicJitter(index: number, layer: RadialLayer): number {
  const seed = Math.sin((index + 1) * 12.9898 + layer * 78.233) * 43758.5453;
  const frac = seed - Math.floor(seed); // [0, 1)
  return (frac * 2 - 1) * 0.03; // [-0.03, +0.03]
}

function computeConcentricShellPoints(items: KeywordNode[]): SpherePoint[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const groups: Record<RadialLayer, KeywordNode[]> = { 1: [], 2: [], 3: [] };

  for (const item of items) {
    groups[item.layer].push(item);
  }

  const pointById: Record<string, SpherePoint> = {};

  ([1, 2, 3] as RadialLayer[]).forEach((layer) => {
    const group = groups[layer];
    const count = group.length;
    const baseR = SHELL_RADII[layer];
    const phase = SHELL_PHASE_OFFSET[layer];

    group.forEach((item, idx) => {
      // Slightly inset poles (0.94 range) so labels don't bunch tightly at exact +/-Y poles
      const y = count > 1 ? (1 - (idx / (count - 1)) * 2) * 0.94 : 0;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx + phase;
      const ux = Math.cos(theta) * radiusAtY;
      const uz = Math.sin(theta) * radiusAtY;
      const uy = y;
      const r = baseR + deterministicJitter(idx, layer);

      pointById[item.id] = {
        id: item.id,
        layer,
        r,
        ux,
        uy,
        uz,
        x: ux * r,
        y: uy * r,
        z: uz * r,
      };
    });
  });

  // Preserve original KEYWORDS array order so indices match
  return items.map((item) => pointById[item.id]);
}

function shortestAngleDiff(current: number, target: number): number {
  const twoPi = Math.PI * 2;
  let diff = (((target - current + Math.PI) % twoPi) + twoPi) % twoPi - Math.PI;
  if (diff < -Math.PI) diff += twoPi;
  return diff;
}

// Precompute ring unit coordinates for 3D wireframe circles (equator + 2 orthogonal meridians)
const RING_SEGMENTS = 48;
const RING_ANGLES = Array.from({ length: RING_SEGMENTS + 1 }, (_, i) => (i / RING_SEGMENTS) * Math.PI * 2);

interface WireframeRingSpec {
  key: string;
  radius: number;
  plane: 'equator' | 'meridian-xy' | 'meridian-yz';
  dashed?: boolean;
}

const WIREFRAME_RINGS: WireframeRingSpec[] = [
  { key: 'r1-eq', radius: 0.35, plane: 'equator', dashed: true },
  { key: 'r1-m1', radius: 0.35, plane: 'meridian-xy', dashed: true },
  { key: 'r2-eq', radius: 0.65, plane: 'equator' },
  { key: 'r2-m1', radius: 0.65, plane: 'meridian-xy', dashed: true },
  { key: 'r2-m2', radius: 0.65, plane: 'meridian-yz', dashed: true },
  { key: 'r3-eq', radius: 1.0, plane: 'equator' },
  { key: 'r3-m1', radius: 1.0, plane: 'meridian-xy' },
  { key: 'r3-m2', radius: 1.0, plane: 'meridian-yz' },
];

function projectRingPath(
  spec: WireframeRingSpec,
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number,
  cx: number,
  cy: number,
  maxRadius: number,
  focal: number,
): string {
  const r = spec.radius;
  let d = '';

  for (let i = 0; i < RING_ANGLES.length; i += 1) {
    const a = RING_ANGLES[i];
    const ca = Math.cos(a) * r;
    const sa = Math.sin(a) * r;

    let px = 0;
    let py = 0;
    let pz = 0;

    if (spec.plane === 'equator') {
      px = ca;
      py = 0;
      pz = sa;
    } else if (spec.plane === 'meridian-xy') {
      px = ca;
      py = sa;
      pz = 0;
    } else {
      px = 0;
      py = sa;
      pz = ca;
    }

    const x1 = px * cosY + pz * sinY;
    const z1 = -px * sinY + pz * cosY;
    const y2 = py * cosX - z1 * sinX;
    const z2 = py * sinX + z1 * cosX;

    const perspective = focal / (focal - z2 * maxRadius * 0.88);
    const sx = cx + x1 * maxRadius * perspective;
    const sy = cy + y2 * maxRadius * perspective;

    d += i === 0 ? `M${sx.toFixed(1)},${sy.toFixed(1)}` : `L${sx.toFixed(1)},${sy.toFixed(1)}`;
  }

  return `${d}Z`;
}

export function KeywordSphere({ selectedId, onSelectKeyword }: KeywordSphereProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const ringRefs = useRef<Record<string, SVGPathElement | null>>({});
  const silhouetteRefs = useRef<Record<string, SVGCircleElement | null>>({});

  const [activeCluster, setActiveCluster] = useState<ClusterId>('all');
  const [activeLayer, setActiveLayer] = useState<'all' | RadialLayer>('all');
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [indexOpen, setIndexOpen] = useState(false);
  const [indexQuery, setIndexQuery] = useState('');
  const [indexCategory, setIndexCategory] = useState<ClusterId>('all');
  const [indexLayer, setIndexLayer] = useState<'all' | RadialLayer>('all');
  const [indexShift, setIndexShift] = useState<'All' | ShiftTier>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const layerCounts = useMemo(() => {
    const counts: Record<RadialLayer, number> = { 1: 0, 2: 0, 3: 0 };
    for (const kw of KEYWORDS) {
      counts[kw.layer] += 1;
    }
    return counts;
  }, []);

  const basePoints = useMemo(() => computeConcentricShellPoints(KEYWORDS), []);
  const pointMap = useMemo(() => {
    const map: Record<string, SpherePoint> = {};
    for (const pt of basePoints) {
      map[pt.id] = pt;
    }
    return map;
  }, [basePoints]);

  // Ref-driven kinematic state for smooth 60fps compositor-only animation
  const stateRef = useRef({
    rotX: -0.2,
    rotY: 0.38,
    velX: 0,
    velY: 0.0019,
    dragging: false,
    dragMoved: false,
    lastPointerX: 0,
    lastPointerY: 0,
    radius: 245,
    width: 640,
    height: 580,
    targetRotX: null as number | null,
    targetRotY: null as number | null,
    hoveredId: null as string | null,
    selectedId: null as string | null,
    activeCluster: 'all' as ClusterId,
    activeLayer: 'all' as 'all' | RadialLayer,
    isPaused: false,
    reducedMotion: false,
  });

  useEffect(() => {
    stateRef.current.hoveredId = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    stateRef.current.activeCluster = activeCluster;
  }, [activeCluster]);

  useEffect(() => {
    stateRef.current.activeLayer = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    stateRef.current.isPaused = isPaused;
  }, [isPaused]);

  // Smoothly rotate selected keyword toward front (+Z)
  useEffect(() => {
    stateRef.current.selectedId = selectedId;
    if (!selectedId) return;
    const pt = pointMap[selectedId];
    if (!pt) return;

    const targetY = -Math.atan2(pt.ux, pt.uz);
    const zAfterY = Math.sqrt(pt.ux * pt.ux + pt.uz * pt.uz);
    const targetX = Math.atan2(pt.uy, zAfterY);

    stateRef.current.targetRotY = targetY;
    stateRef.current.targetRotX = Math.max(-1.2, Math.min(1.2, targetX));
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
  }, [selectedId, pointMap]);

  // Respect prefers-reduced-motion changes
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

  // Measure responsive container dimensions
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = rect.width || 640;
      const h = rect.height || 580;
      const minDim = Math.min(w, h);
      const computedRadius = Math.max(132, Math.min(252, minDim * 0.425));
      stateRef.current.width = w;
      stateRef.current.height = h;
      stateRef.current.radius = computedRadius;
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 60fps 3D concentric shell + rotating wireframe projection loop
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
          s.velY += (0.0019 - s.velY) * 0.03;
          s.velX += (0.0002 - s.velX) * 0.04;
        } else {
          s.velX *= 0.85;
          s.velY *= 0.85;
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

      // Update concentric circular silhouettes with subtle active-layer accent
      ([1, 2, 3] as RadialLayer[]).forEach((layer) => {
        const circleEl = silhouetteRefs.current[`shell-${layer}`];
        if (!circleEl) return;
        circleEl.setAttribute('cx', cx.toFixed(1));
        circleEl.setAttribute('cy', cy.toFixed(1));
        circleEl.setAttribute('r', (maxRadius * SHELL_RADII[layer]).toFixed(1));
        const isFocusedLayer = s.activeLayer === layer;
        const isDimmedLayer = s.activeLayer !== 'all' && s.activeLayer !== layer;
        circleEl.setAttribute('stroke', isFocusedLayer ? '#1E3A8A' : '#e5e5e0');
        circleEl.setAttribute(
          'opacity',
          isFocusedLayer
            ? '0.45'
            : isDimmedLayer
              ? '0.28'
              : layer === 3
                ? '0.95'
                : layer === 2
                  ? '0.8'
                  : '0.7',
        );
      });

      // Update rotating 3D latitude/longitude wireframe rings in #e5e5e0 (or soft lapis when isolated)
      for (let i = 0; i < WIREFRAME_RINGS.length; i += 1) {
        const spec = WIREFRAME_RINGS[i];
        const pathEl = ringRefs.current[spec.key];
        if (!pathEl) continue;
        pathEl.setAttribute(
          'd',
          projectRingPath(spec, cosY, sinY, cosX, sinX, cx, cy, maxRadius, focal),
        );
        const ringLayer: RadialLayer = spec.radius === 0.35 ? 1 : spec.radius === 0.65 ? 2 : 3;
        const isFocusedRing = s.activeLayer === ringLayer;
        const isDimmedRing = s.activeLayer !== 'all' && s.activeLayer !== ringLayer;
        pathEl.setAttribute('stroke', isFocusedRing ? '#1E3A8A' : '#e5e5e0');
        pathEl.setAttribute(
          'opacity',
          isFocusedRing
            ? '0.35'
            : isDimmedRing
              ? '0.2'
              : spec.radius === 1.0
                ? '0.85'
                : spec.radius === 0.65
                  ? '0.7'
                  : '0.55',
        );
      }

      // Project all 100 concentric shell nodes
      for (let i = 0; i < basePoints.length; i += 1) {
        const pt = basePoints[i];
        const kw = KEYWORDS[i];
        const el = nodeRefs.current[pt.id];
        if (!el) continue;

        // Rotate around Y then X
        const x1 = pt.x * cosY + pt.z * sinY;
        const z1 = -pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const perspective = focal / (focal - z2 * maxRadius * 0.88);
        const screenX = cx + x1 * maxRadius * perspective;
        const screenY = cy + y2 * maxRadius * perspective;

        // Normalized shell-local z in [-1, +1] for consistent hemisphere dimming per shell
        const localZ = Math.max(-1, Math.min(1, z2 / pt.r));
        const isSelected = s.selectedId === kw.id;
        const isHovered = s.hoveredId === kw.id;
        const matchesCluster = s.activeCluster === 'all' || kw.cluster === s.activeCluster;
        const matchesLayer = s.activeLayer === 'all' || kw.layer === s.activeLayer;
        const matchesFilter = matchesCluster && matchesLayer;

        // Depth-adjusted scale per radial shell
        let scale = 0.78 + ((z2 + 1) / 2) * 0.28;
        if (pt.layer === 1) {
          scale = 0.86 + ((localZ + 1) / 2) * 0.16;
        } else if (pt.layer === 2) {
          scale = 0.82 + ((localZ + 1) / 2) * 0.22;
        } else {
          scale = 0.80 + ((localZ + 1) / 2) * 0.28;
        }

        if (isSelected) {
          scale = Math.max(scale, 1.1);
        } else if (isHovered) {
          scale = Math.max(scale, 1.06);
        }

        // Opacity curve: back hemisphere (z < 0) dims smoothly to 0.15; front scales cleanly by shell tier
        let opacity: number;
        if (z2 < 0) {
          // Smoothly attenuate from equatorial threshold down to 0.15 at back pole
          const backFactor = 1 + localZ; // 0 at back pole, 1 at equator
          const equatorBase = pt.layer === 1 ? 0.32 : pt.layer === 2 ? 0.42 : 0.48;
          opacity = 0.15 + backFactor * (equatorBase - 0.15);
        } else {
          // Front hemisphere (localZ in [0, 1])
          if (pt.layer === 1) {
            // Inner shell: base 0.50, scaling smoothly up to 0.88 at front apex
            opacity = 0.50 + localZ * 0.38;
          } else if (pt.layer === 2) {
            // Middle shell: base 0.75, scaling up to 0.94 at front apex
            opacity = 0.75 + localZ * 0.19;
          } else {
            // Outer shell: base 0.95, scaling up to 1.0 at front apex
            opacity = 0.95 + localZ * 0.05;
          }
        }

        if (!matchesFilter) {
          opacity *= 0.15;
        }

        if (isSelected) {
          opacity = 1;
        } else if (isHovered) {
          opacity = pt.layer === 1 ? 0.92 : 1;
        }

        // Z-index ordered by real 3D z2 depth so outer front nodes always stack above inner & back nodes
        const depthZIndex = Math.round((z2 + 1.1) * 28) + 5;
        const zIndex = isSelected ? 90 : isHovered ? 85 : depthZIndex;

        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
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
    s.velY = dx * sensitivity * 0.62;
    s.velX = -dy * sensitivity * 0.62;
  }, []);

  const handlePointerUp = useCallback(() => {
    stateRef.current.dragging = false;
  }, []);

  const handleResetView = useCallback(() => {
    setActiveCluster('all');
    setActiveLayer('all');
    setIsPaused(false);
    stateRef.current.targetRotX = -0.2;
    stateRef.current.targetRotY = 0.38;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0.0019;
  }, []);

  const handleOpenIndex = useCallback(() => {
    setIndexOpen((open) => {
      if (!open) {
        setIndexCategory(activeCluster);
        setIndexLayer(activeLayer);
      }
      return !open;
    });
  }, [activeCluster, activeLayer]);

  const handleKeywordClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    if (stateRef.current.dragMoved) {
      stateRef.current.dragMoved = false;
      return;
    }
    onSelectKeyword(id);
  };

  const filteredIndexKeywords = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    return [...KEYWORDS]
      .sort((a, b) => a.label.localeCompare(b.label))
      .filter((kw) => {
        const categoryOk = indexCategory === 'all' || kw.cluster === indexCategory;
        const layerOk = indexLayer === 'all' || kw.layer === indexLayer;
        const shiftOk = indexShift === 'All' || kw.shift === indexShift;
        if (!categoryOk || !layerOk || !shiftOk) return false;
        if (!q) return true;
        return (
          kw.label.toLowerCase().includes(q) ||
          kw.summary.toLowerCase().includes(q) ||
          CLUSTER_LABELS[kw.cluster].toLowerCase().includes(q) ||
          kw.shift.toLowerCase().includes(q) ||
          LAYER_METADATA[kw.layer].shortName.toLowerCase().includes(q)
        );
      });
  }, [indexCategory, indexLayer, indexShift, indexQuery]);

  const getLayerTypographyClass = (kw: KeywordNode, isSelected: boolean, isHovered: boolean) => {
    if (isSelected) {
      return 'bg-lapis text-white font-semibold shadow-sm text-[12.5px] sm:text-[13.5px]';
    }
    if (isHovered) {
      if (kw.layer === 1) {
        return 'bg-lapis-soft text-lapis font-mono font-medium text-[10px] sm:text-[11px]';
      }
      if (kw.layer === 2) {
        return 'bg-lapis-soft text-lapis font-sans font-semibold text-[11px] sm:text-[12.5px]';
      }
      return 'bg-lapis-soft text-lapis font-serif font-semibold text-[13px] sm:text-[15px]';
    }

    if (kw.layer === 1) {
      // Inner Shell (r = 0.35): clean monospace/sans styling, 10px-11px
      return 'font-mono text-[10px] tracking-tight text-ink-secondary sm:text-[11px]';
    }
    if (kw.layer === 2) {
      // Middle Shell (r = 0.65): medium weight sans-serif, 11px-13px
      return 'font-sans text-[11px] font-medium text-ink sm:text-[12.5px]';
    }
    // Outer Shell (r = 1.0): bold/semibold serif typography, 13px-15px
    return 'font-serif text-[13px] font-semibold text-ink sm:text-[15px]';
  };

  return (
    <div className="flex flex-col">
      {/* Top Category Filter Bar + Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter discourse clusters"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
        >
          {CLUSTERS.map((cluster) => {
            const active = activeCluster === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCluster(cluster.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-ink text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                {cluster.label}
              </button>
            );
          })}
        </div>

        {/* Utility Controls: Pause, Reset, Index (100) */}
        <div className="flex items-center gap-1.5">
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
            onClick={handleOpenIndex}
            aria-expanded={indexOpen}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
              indexOpen
                ? 'border-lapis bg-lapis text-white'
                : 'border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Index ({KEYWORDS.length})</span>
          </button>
        </div>
      </div>

      {/* 3D Interactive 3-Shell Concentric HTML Keyword Sphere */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative h-[460px] w-full select-none overflow-hidden rounded-xl border border-hairline bg-surface sm:h-[540px] lg:h-[600px] cursor-grab active:cursor-grabbing touch-none"
        aria-label={`Interactive 3D concentric circular keyword cloud of ${KEYWORDS.length} AI, Agentic AI, AGI and Self Driving Economy concepts`}
      >
        {/* Dynamic 3-Shell Concentric Latitude/Longitude Wireframes in #e5e5e0 */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Outer, Middle, and Inner Concentric Shell Silhouettes */}
          {([3, 2, 1] as RadialLayer[]).map((layer) => (
            <circle
              key={`shell-${layer}`}
              ref={(el) => {
                silhouetteRefs.current[`shell-${layer}`] = el;
              }}
              cx="320"
              cy="290"
              r={240 * SHELL_RADII[layer]}
              fill="none"
              stroke="#e5e5e0"
              strokeWidth={layer === 3 ? 1 : 0.85}
              strokeDasharray={layer === 1 ? '2 4' : layer === 2 ? '3 4' : undefined}
              opacity={layer === 3 ? 0.95 : layer === 2 ? 0.8 : 0.7}
            />
          ))}

          {/* Rotating 3D Latitude & Meridian Wireframe Guides */}
          {WIREFRAME_RINGS.map((ring) => (
            <path
              key={ring.key}
              ref={(el) => {
                ringRefs.current[ring.key] = el;
              }}
              d=""
              fill="none"
              stroke="#e5e5e0"
              strokeWidth={ring.radius === 1.0 ? 0.85 : 0.7}
              strokeDasharray={ring.dashed ? '2 4' : undefined}
              opacity={ring.radius === 1.0 ? 0.85 : ring.radius === 0.65 ? 0.7 : 0.55}
            />
          ))}
        </svg>

        {/* Native HTML <a> Hyperlinks Projected across 3 Concentric 3D Shells */}
        {KEYWORDS.map((kw) => {
          const isSelected = selectedId === kw.id;
          const isHovered = hoveredId === kw.id;
          const matchesCluster = activeCluster === 'all' || kw.cluster === activeCluster;
          const matchesLayer = activeLayer === 'all' || kw.layer === activeLayer;
          const matchesFilter = matchesCluster && matchesLayer;

          return (
            <a
              key={kw.id}
              ref={(el) => {
                nodeRefs.current[kw.id] = el;
              }}
              href={getGoogleResearchUrl(kw.searchQuery)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleKeywordClick(e, kw.id)}
              onMouseEnter={() => setHoveredId(kw.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === kw.id ? null : prev))}
              onFocus={() => setHoveredId(kw.id)}
              onBlur={() => setHoveredId((prev) => (prev === kw.id ? null : prev))}
              title={`${kw.label} (${LAYER_METADATA[kw.layer].shortName} · ${kw.shift}) — Click for brief`}
              className={`absolute left-0 top-0 inline-block whitespace-nowrap rounded px-2 py-0.5 leading-none transition-colors duration-150 will-change-transform ${getLayerTypographyClass(
                kw,
                isSelected,
                isHovered,
              )} ${!matchesFilter && !isSelected ? 'pointer-events-none' : ''}`}
              style={{
                transform: 'translate3d(320px, 290px, 0) translate(-50%, -50%)',
              }}
            >
              {kw.sphereLabel}
            </a>
          );
        })}

        {/* Quiet Bottom Interactive Shell Depth Controls & Interaction Hint */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute inset-x-4 bottom-3 z-40 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted"
        >
          <span className="pointer-events-none">Drag to rotate · Click any concept for brief</span>

          <div
            role="group"
            aria-label="Filter concentric radial layers"
            className="flex items-center gap-1 rounded-md border border-[#e5e5e0] bg-surface/92 px-1 py-0.5 backdrop-blur-xs"
          >
            <button
              type="button"
              onClick={() => setActiveLayer('all')}
              aria-pressed={activeLayer === 'all'}
              className={`rounded px-2 py-0.5 font-mono text-[10.5px] transition-colors tabular-nums ${
                activeLayer === 'all'
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              All ({KEYWORDS.length})
            </button>
            {([1, 2, 3] as RadialLayer[]).map((layer) => {
              const active = activeLayer === layer;
              const shortLabel = layer === 1 ? 'L1 Core' : layer === 2 ? 'L2 Shell' : 'L3 Horizon';
              return (
                <button
                  key={layer}
                  type="button"
                  onClick={() => setActiveLayer((prev) => (prev === layer ? 'all' : layer))}
                  aria-pressed={active}
                  title={`${LAYER_METADATA[layer].name} (r=${SHELL_RADII[layer]}) — ${LAYER_METADATA[layer].description}`}
                  className={`rounded px-2 py-0.5 font-mono text-[10.5px] transition-colors tabular-nums ${
                    active
                      ? 'bg-lapis text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {shortLabel}{' '}
                  <span className="hidden sm:inline opacity-75">({layerCounts[layer]})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessible Searchable Index (100) Overlay Drawer with Category & Shift Filters */}
        {indexOpen && (
          <div
            role="dialog"
            aria-label={`Search all ${KEYWORDS.length} concepts`}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute inset-0 z-95 flex flex-col bg-surface/98 p-4 backdrop-blur-sm sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={indexQuery}
                  onChange={(e) => setIndexQuery(e.target.value)}
                  placeholder={`Search ${KEYWORDS.length} concepts by term, brief, layer, or shift...`}
                  autoFocus
                  className="h-10 w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-lapis focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label="Close concept index"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Multi-Axis Filter Row: Category + Layer + Shift Tier */}
            <div className="mb-4 flex flex-col gap-2.5 border-b border-hairline pb-3.5">
              <div className="flex flex-wrap items-center gap-1">
                {CLUSTERS.map((cluster) => {
                  const active = indexCategory === cluster.id;
                  return (
                    <button
                      key={cluster.id}
                      type="button"
                      onClick={() => setIndexCategory(cluster.id)}
                      className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-ink text-white'
                          : 'bg-surface-subtle text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {cluster.id === 'all' ? 'All Categories' : cluster.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-md border border-hairline bg-canvas p-0.5">
                  <button
                    type="button"
                    onClick={() => setIndexLayer('all')}
                    className={`rounded px-2 py-1 font-mono text-[11px] transition-colors whitespace-nowrap ${
                      indexLayer === 'all'
                        ? 'bg-ink text-white'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    All Layers
                  </button>
                  {([1, 2, 3] as RadialLayer[]).map((layer) => (
                    <button
                      key={layer}
                      type="button"
                      onClick={() => setIndexLayer(layer)}
                      className={`rounded px-2 py-1 font-mono text-[11px] transition-colors whitespace-nowrap tabular-nums ${
                        indexLayer === layer
                          ? 'bg-lapis text-white'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      L{layer} ({layerCounts[layer]})
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-md border border-hairline bg-canvas p-0.5">
                  {SHIFT_TIERS.map((shift) => {
                    const active = indexShift === shift;
                    return (
                      <button
                        key={shift}
                        type="button"
                        onClick={() => setIndexShift(shift)}
                        className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-lapis text-white'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {shift === 'All' ? 'All Shifts' : shift}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mb-2 flex items-center justify-between text-xs text-ink-muted">
              <span className="font-mono tabular-nums">
                Showing {filteredIndexKeywords.length} of {KEYWORDS.length} concepts
              </span>
              {(indexCategory !== 'all' ||
                indexLayer !== 'all' ||
                indexShift !== 'All' ||
                indexQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setIndexCategory('all');
                    setIndexLayer('all');
                    setIndexShift('All');
                    setIndexQuery('');
                  }}
                  className="text-lapis hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              {filteredIndexKeywords.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  No concepts match the current filter selection.
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2">
                  {filteredIndexKeywords.map((kw) => {
                    const active = selectedId === kw.id;
                    return (
                      <li key={kw.id} className="border-b border-hairline/70">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeCluster !== 'all' && activeCluster !== kw.cluster) {
                              setActiveCluster('all');
                            }
                            if (activeLayer !== 'all' && activeLayer !== kw.layer) {
                              setActiveLayer('all');
                            }
                            onSelectKeyword(kw.id);
                            setIndexOpen(false);
                          }}
                          className={`flex w-full flex-col gap-0.5 py-2.5 text-left transition-colors ${
                            active ? 'text-lapis' : 'text-ink hover:text-lapis'
                          }`}
                        >
                          <span className="text-sm font-medium leading-snug">{kw.label}</span>
                          <span className="text-[11px] text-ink-muted">
                            {CLUSTER_LABELS[kw.cluster]} <span aria-hidden="true">·</span>{' '}
                            <span className="font-mono tabular-nums">L{kw.layer}</span>{' '}
                            <span aria-hidden="true">·</span> {kw.shift}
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
