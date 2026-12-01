import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Search, X } from 'lucide-react';
import { CLUSTERS, CLUSTER_LABELS, KEYWORDS, getGoogleResearchUrl } from '../data/keywords';
import type { ClusterId, KeywordNode } from '../types/discourse';

interface KeywordSphereProps {
  selectedId: string | null;
  onSelectKeyword: (id: string) => void;
}

interface SpherePoint {
  id: string;
  x: number;
  y: number;
  z: number;
}

function computeFibonacciSphere(items: KeywordNode[]): SpherePoint[] {
  const count = items.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return items.map((item, idx) => {
    const y = 1 - (idx / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * idx;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    return { id: item.id, x, y, z };
  });
}

function shortestAngleDiff(current: number, target: number): number {
  const twoPi = Math.PI * 2;
  let diff = ((target - current + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
  if (diff < -Math.PI) diff += twoPi;
  return diff;
}

export function KeywordSphere({ selectedId, onSelectKeyword }: KeywordSphereProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const [activeCluster, setActiveCluster] = useState<ClusterId>('all');
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [indexOpen, setIndexOpen] = useState(false);
  const [indexQuery, setIndexQuery] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const basePoints = useMemo(() => computeFibonacciSphere(KEYWORDS), []);
  const pointMap = useMemo(() => {
    const map: Record<string, SpherePoint> = {};
    for (const pt of basePoints) {
      map[pt.id] = pt;
    }
    return map;
  }, [basePoints]);

  // Ref-driven kinematic state for smooth 60fps compositor-only animation
  const stateRef = useRef({
    rotX: -0.18,
    rotY: 0.35,
    velX: 0,
    velY: 0.0022,
    dragging: false,
    dragMoved: false,
    lastPointerX: 0,
    lastPointerY: 0,
    radius: 230,
    width: 560,
    height: 520,
    targetRotX: null as number | null,
    targetRotY: null as number | null,
    hoveredId: null as string | null,
    selectedId: null as string | null,
    activeCluster: 'all' as ClusterId,
    isPaused: false,
    reducedMotion: false,
  });

  // Sync React states into animation ref without restarting the loop
  useEffect(() => {
    stateRef.current.hoveredId = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    stateRef.current.activeCluster = activeCluster;
  }, [activeCluster]);

  useEffect(() => {
    stateRef.current.isPaused = isPaused;
  }, [isPaused]);

  // Smoothly rotate selected keyword toward front (+Z)
  useEffect(() => {
    stateRef.current.selectedId = selectedId;
    if (!selectedId) return;
    const pt = pointMap[selectedId];
    if (!pt) return;

    // Solve Y then X rotation that places (pt.x, pt.y, pt.z) at (0, 0, +1)
    const targetY = -Math.atan2(pt.x, pt.z);
    const zAfterY = Math.sqrt(pt.x * pt.x + pt.z * pt.z);
    const targetX = Math.atan2(pt.y, zAfterY);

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
      const w = rect.width || 560;
      const h = rect.height || 520;
      const minDim = Math.min(w, h);
      // Leave generous horizontal padding so longer labels never clip at container edges
      const computedRadius = Math.max(122, Math.min(238, minDim * 0.4));
      stateRef.current.width = w;
      stateRef.current.height = h;
      stateRef.current.radius = computedRadius;
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 60fps 3D projection loop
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
          // Gentle inertial blend back to calm orbital drift
          s.velY += (0.0022 - s.velY) * 0.03;
          s.velX += (0.00025 - s.velX) * 0.04;
        } else {
          // Decelerate smoothly to rest on pause or hover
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
      const radius = s.radius;
      const focal = radius * 2.85;

      for (let i = 0; i < basePoints.length; i += 1) {
        const pt = basePoints[i];
        const kw = KEYWORDS[i];
        const el = nodeRefs.current[pt.id];
        if (!el) continue;

        // Rotate around Y axis
        const x1 = pt.x * cosY + pt.z * sinY;
        const z1 = -pt.x * sinY + pt.z * cosY;
        // Rotate around X axis
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const perspective = focal / (focal - z2 * radius * 0.92);
        const screenX = cx + x1 * radius * perspective;
        const screenY = cy + y2 * radius * perspective;

        // Normalized depth: 0 (far back) -> 1 (front apex)
        const depth = (z2 + 1) / 2;
        const isSelected = s.selectedId === kw.id;
        const isHovered = s.hoveredId === kw.id;
        const matchesCluster = s.activeCluster === 'all' || kw.cluster === s.activeCluster;

        let scale = 0.72 + depth * 0.36;
        if (kw.prominence === 'primary') {
          scale += 0.06;
        }
        if (isSelected || isHovered) {
          scale = Math.max(scale, 1.08);
        }

        let opacity = 0.22 + depth * 0.78;
        if (!matchesCluster) {
          opacity *= 0.22;
        }
        if (isSelected || isHovered) {
          opacity = 1;
        }

        const zIndex = isSelected ? 60 : isHovered ? 55 : Math.round(depth * 40) + 5;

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

    const sensitivity = 0.0055;
    s.rotY += dx * sensitivity;
    s.rotX -= dy * sensitivity;
    s.velY = dx * sensitivity * 0.65;
    s.velX = -dy * sensitivity * 0.65;
  }, []);

  const handlePointerUp = useCallback(() => {
    stateRef.current.dragging = false;
  }, []);

  const handleResetView = useCallback(() => {
    setActiveCluster('all');
    setIsPaused(false);
    stateRef.current.targetRotX = -0.18;
    stateRef.current.targetRotY = 0.35;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0.0022;
  }, []);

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
        const clusterOk = activeCluster === 'all' || kw.cluster === activeCluster;
        if (!clusterOk) return false;
        if (!q) return true;
        return (
          kw.label.toLowerCase().includes(q) ||
          kw.summary.toLowerCase().includes(q) ||
          CLUSTER_LABELS[kw.cluster].toLowerCase().includes(q)
        );
      });
  }, [activeCluster, indexQuery]);

  return (
    <div className="flex flex-col">
      {/* Cluster Filter Bar */}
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

        {/* Utility Controls */}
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
            onClick={() => setIndexOpen((open) => !open)}
            aria-expanded={indexOpen}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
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

      {/* 3D Interactive Circular HTML Keyword Sphere */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative h-[430px] w-full select-none overflow-hidden rounded-xl border border-hairline bg-surface sm:h-[520px] lg:h-[580px] cursor-grab active:cursor-grabbing touch-none"
        aria-label={`Interactive 3D circular keyword cloud of ${KEYWORDS.length} AI, Agentic AI, AGI and Self Driving Economy concepts`}
      >
        {/* Subtle Architectural Meridian & Orbital Framing SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute inset-0 h-full w-full text-hairline"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle cx="300" cy="300" r="245" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="185"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 5"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="245"
            ry="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.75"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="92"
            ry="245"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.6"
          />
          <line x1="300" y1="32" x2="300" y2="568" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
          <line x1="32" y1="300" x2="568" y2="300" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        </svg>

        {/* Native HTML <a> Hyperlinks Projected on the 3D Sphere */}
        {KEYWORDS.map((kw) => {
          const isSelected = selectedId === kw.id;
          const isHovered = hoveredId === kw.id;
          const isPrimary = kw.prominence === 'primary';
          const matchesCluster = activeCluster === 'all' || kw.cluster === activeCluster;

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
              title={`${kw.label} — Click for brief, Ctrl/Cmd+Click for Google discourse`}
              className={`absolute left-0 top-0 inline-block whitespace-nowrap rounded px-2 py-1 leading-none transition-colors duration-150 will-change-transform ${
                isSelected
                  ? 'bg-lapis text-white font-semibold shadow-sm'
                  : isHovered
                    ? 'bg-lapis-soft text-lapis font-semibold'
                    : isPrimary
                      ? 'font-serif text-[14.5px] font-medium text-ink sm:text-[15.5px]'
                      : 'font-sans text-[12px] font-medium text-ink-secondary sm:text-[13px]'
              } ${!matchesCluster && !isSelected ? 'pointer-events-none' : ''}`}
              style={{
                // Initial fallback before first RAF tick
                transform: 'translate3d(280px, 260px, 0) translate(-50%, -50%)',
              }}
            >
              {kw.sphereLabel}
            </a>
          );
        })}

        {/* Quiet Bottom Interaction Caption */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between text-xs text-ink-muted">
          <span>Drag to rotate · Click any term for brief</span>
          <span className="hidden font-mono tabular-nums sm:inline">
            {KEYWORDS.length} concepts · 3D HTML Atlas
          </span>
        </div>

        {/* Accessible Searchable Index Overlay Drawer */}
        {indexOpen && (
          <div
            role="dialog"
            aria-label={`Search all ${KEYWORDS.length} concepts`}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute inset-0 z-70 flex flex-col bg-surface/98 p-4 backdrop-blur-sm sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-hairline pb-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={indexQuery}
                  onChange={(e) => setIndexQuery(e.target.value)}
                  placeholder={`Filter ${KEYWORDS.length} AI, Agentic, AGI & ASI concepts...`}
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

            <div className="flex-1 overflow-y-auto pr-1">
              {filteredIndexKeywords.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  No concepts match &ldquo;{indexQuery}&rdquo;.
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                  {filteredIndexKeywords.map((kw) => {
                    const active = selectedId === kw.id;
                    return (
                      <li key={kw.id} className="border-b border-hairline/70">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectKeyword(kw.id);
                            setIndexOpen(false);
                          }}
                          className={`flex w-full items-baseline justify-between gap-2 py-2.5 text-left transition-colors ${
                            active ? 'text-lapis' : 'text-ink hover:text-lapis'
                          }`}
                        >
                          <span className="text-sm font-medium">{kw.label}</span>
                          <span className="shrink-0 text-xs text-ink-muted">
                            {CLUSTER_LABELS[kw.cluster]}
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
