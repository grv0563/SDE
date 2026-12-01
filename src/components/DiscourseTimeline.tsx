import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ArrowUpRight, Compass } from 'lucide-react';
import {
  DISCOURSE_MILESTONES,
  TIMELINE_DATA,
  TIMELINE_SERIES,
  type DiscourseMilestone,
  type TimelinePoint,
} from '../data/discourseTimeline';
import { KEYWORDS, getGoogleResearchUrl } from '../data/keywords';

interface DiscourseTimelineProps {
  selectedKeywordId: string | null;
  onFocusOnSphere: (keywordId: string) => void;
}

interface ParsedPoint extends TimelinePoint {
  parsedDate: Date;
}

type ChartMode = 'line' | 'area';
type PresetKey = 'core' | 'web' | 'all';

const PRESETS: Record<PresetKey, { label: string; ids: string[] }> = {
  core: {
    label: 'Core Trajectory',
    ids: ['ai-agents', 'agi', 'agentic-web', 'agent-reliability', 'self-driving-economy'],
  },
  web: {
    label: 'Web & Protocols',
    ids: ['agentic-web', 'a2a-coordination', 'semantic-web', 'ai-agents'],
  },
  all: {
    label: 'All 8 Terms',
    ids: TIMELINE_SERIES.map((s) => s.id),
  },
};

export function DiscourseTimeline({
  selectedKeywordId,
  onFocusOnSphere,
}: DiscourseTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [containerWidth, setContainerWidth] = useState(960);
  const [visibleIds, setVisibleIds] = useState<string[]>(() => PRESETS.core.ids);
  const [chartMode, setChartMode] = useState<ChartMode>('line');
  const [focusedSeriesId, setFocusedSeriesId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(TIMELINE_DATA.length - 1);
  const [selectedMilestoneDate, setSelectedMilestoneDate] = useState<string | null>(
    DISCOURSE_MILESTONES[3].date,
  );

  const parsedData = useMemo<ParsedPoint[]>(
    () =>
      TIMELINE_DATA.map((d) => ({
        ...d,
        parsedDate: new Date(`${d.date}T00:00:00Z`),
      })),
    [],
  );

  // Determine effective highlighted series (explicit user hover/click takes priority; otherwise sync with 3D sphere selection if tracked)
  const effectiveFocusId = useMemo(() => {
    if (focusedSeriesId) return focusedSeriesId;
    if (selectedKeywordId && TIMELINE_SERIES.some((s) => s.keywordId === selectedKeywordId)) {
      return selectedKeywordId;
    }
    return null;
  }, [focusedSeriesId, selectedKeywordId]);

  const activeSeriesList = useMemo(() => {
    const base = TIMELINE_SERIES.filter((s) => visibleIds.includes(s.id));
    if (
      effectiveFocusId &&
      !base.some((s) => s.id === effectiveFocusId) &&
      TIMELINE_SERIES.some((s) => s.id === effectiveFocusId)
    ) {
      const matched = TIMELINE_SERIES.find((s) => s.id === effectiveFocusId);
      return matched ? [...base, matched] : base;
    }
    return base;
  }, [visibleIds, effectiveFocusId]);

  // Measure responsive SVG width cleanly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setContainerWidth(Math.round(w));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentPoint = parsedData[activeIndex] ?? parsedData[parsedData.length - 1];

  const activeMilestone = useMemo<DiscourseMilestone | null>(() => {
    if (selectedMilestoneDate) {
      return DISCOURSE_MILESTONES.find((m) => m.date === selectedMilestoneDate) ?? null;
    }
    return DISCOURSE_MILESTONES.find((m) => m.date === currentPoint.date) ?? null;
  }, [selectedMilestoneDate, currentPoint.date]);

  const activePreset = useMemo<PresetKey | null>(() => {
    const sorted = [...visibleIds].sort().join(',');
    for (const key of ['core', 'web', 'all'] as PresetKey[]) {
      if ([...PRESETS[key].ids].sort().join(',') === sorted) return key;
    }
    return null;
  }, [visibleIds]);

  const toggleSeries = (id: string) => {
    setVisibleIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least one series active
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const applyPreset = (key: PresetKey) => {
    setVisibleIds(PRESETS[key].ids);
    setFocusedSeriesId(null);
  };

  const handleMilestoneSelect = (milestone: DiscourseMilestone) => {
    setSelectedMilestoneDate(milestone.date);
    const idx = parsedData.findIndex((p) => p.date === milestone.date);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  // Render D3 visualization cleanly on state / resize updates
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || containerWidth <= 0) return;

    const isCompact = containerWidth < 680;
    const height = isCompact ? 310 : 390;
    const margin = {
      top: 22,
      right: isCompact ? 18 : 158,
      bottom: 36,
      left: 40,
    };

    const innerWidth = Math.max(200, containerWidth - margin.left - margin.right);
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${containerWidth} ${height}`).attr('height', height);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const xExtent = d3.extent(parsedData, (d) => d.parsedDate) as [Date, Date];
    const xScale = d3.scaleTime().domain(xExtent).range([0, innerWidth]);
    const yScale = d3.scaleLinear().domain([0, 100]).range([innerHeight, 0]);

    // Horizontal hairline gridlines
    const yTicks = [0, 25, 50, 75, 100];
    g.append('g')
      .attr('class', 'grid-lines')
      .selectAll('line')
      .data(yTicks)
      .join('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', (d) => yScale(d))
      .attr('y2', (d) => yScale(d))
      .attr('stroke', (d) => (d === 0 ? '#CFCFC8' : '#ECECE6'))
      .attr('stroke-width', 1);

    // Y-axis ticks (clean tabular numbers)
    const yAxis = d3
      .axisLeft(yScale)
      .tickValues(yTicks)
      .tickSize(0)
      .tickPadding(10)
      .tickFormat((d) => `${d}`);

    g.append('g')
      .call(yAxis)
      .call((sel) => sel.select('.domain').remove())
      .selectAll('text')
      .attr('fill', '#71717A')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '11px')
      .style('font-variant-numeric', 'tabular-nums');

    // X-axis annual ticks
    const xAxis = d3
      .axisBottom(xScale)
      .ticks(d3.timeYear.every(1))
      .tickSize(5)
      .tickPadding(10)
      .tickFormat((d) => d3.timeFormat('%Y')(d as Date));

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)
      .call((sel) => sel.select('.domain').attr('stroke', '#CFCFC8'))
      .call((sel) => sel.selectAll('.tick line').attr('stroke', '#CFCFC8'))
      .selectAll('text')
      .attr('fill', '#52525B')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '11px')
      .style('font-variant-numeric', 'tabular-nums');

    // Vertical subtle milestone hairlines
    const milestoneGroup = g.append('g').attr('class', 'milestones');
    DISCOURSE_MILESTONES.forEach((m) => {
      const mDate = new Date(`${m.date}T00:00:00Z`);
      const mx = xScale(mDate);
      const isSelectedMilestone = activeMilestone?.date === m.date;

      milestoneGroup
        .append('line')
        .attr('x1', mx)
        .attr('x2', mx)
        .attr('y1', 0)
        .attr('y2', innerHeight)
        .attr('stroke', isSelectedMilestone ? '#1E3A8A' : '#D8D8D1')
        .attr('stroke-width', isSelectedMilestone ? 1.25 : 1)
        .attr('stroke-dasharray', isSelectedMilestone ? '4 3' : '2 4')
        .attr('opacity', isSelectedMilestone ? 0.75 : 0.7);

      milestoneGroup
        .append('circle')
        .attr('cx', mx)
        .attr('cy', innerHeight)
        .attr('r', isSelectedMilestone ? 4 : 3)
        .attr('fill', isSelectedMilestone ? '#1E3A8A' : '#FFFFFF')
        .attr('stroke', isSelectedMilestone ? '#1E3A8A' : '#8A8A84')
        .attr('stroke-width', 1.25);
    });

    // Optional shaded area layers (when Area Curves mode or focused series)
    const areaGen = (seriesId: string) =>
      d3
        .area<ParsedPoint>()
        .x((d) => xScale(d.parsedDate))
        .y0(innerHeight)
        .y1((d) => yScale(d.values[seriesId] ?? 0))
        .curve(d3.curveMonotoneX);

    const lineGen = (seriesId: string) =>
      d3
        .line<ParsedPoint>()
        .x((d) => xScale(d.parsedDate))
        .y((d) => yScale(d.values[seriesId] ?? 0))
        .curve(d3.curveMonotoneX);

    // Draw area fills first so strokes always stay crisp on top
    const areaGroup = g.append('g').attr('class', 'area-fills');
    activeSeriesList.forEach((series) => {
      const isFocused = effectiveFocusId === series.id;
      const shouldFill = chartMode === 'area' || isFocused;
      if (!shouldFill) return;

      areaGroup
        .append('path')
        .datum(parsedData)
        .attr('d', areaGen(series.id))
        .attr('fill', series.color)
        .attr('opacity', isFocused ? 0.1 : effectiveFocusId ? 0.025 : 0.06);
    });

    // Draw primary D3 spline curves
    const linesGroup = g.append('g').attr('class', 'series-lines');
    activeSeriesList.forEach((series) => {
      const isFocused = effectiveFocusId === series.id;
      const isDimmed = Boolean(effectiveFocusId) && !isFocused;

      linesGroup
        .append('path')
        .datum(parsedData)
        .attr('d', lineGen(series.id))
        .attr('fill', 'none')
        .attr('stroke', series.color)
        .attr('stroke-width', isFocused ? 2.75 : isDimmed ? 1.35 : 2)
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round')
        .attr('opacity', isDimmed ? 0.25 : 0.95);
    });

    // Direct end-of-line editorial labels on desktop with collision spacing
    if (!isCompact) {
      const lastPoint = parsedData[parsedData.length - 1];
      const labelItems = activeSeriesList
        .map((series) => ({
          series,
          rawY: yScale(lastPoint.values[series.id] ?? 0),
          y: yScale(lastPoint.values[series.id] ?? 0),
        }))
        .sort((a, b) => a.rawY - b.rawY);

      const minGap = 16;
      for (let pass = 0; pass < 6; pass += 1) {
        for (let i = 1; i < labelItems.length; i += 1) {
          const prev = labelItems[i - 1];
          const curr = labelItems[i];
          if (curr.y - prev.y < minGap) {
            const delta = (minGap - (curr.y - prev.y)) / 2;
            prev.y -= delta;
            curr.y += delta;
          }
        }
        // Clamp within vertical bounds
        for (const item of labelItems) {
          item.y = Math.max(8, Math.min(innerHeight - 4, item.y));
        }
      }

      const labelsGroup = g.append('g').attr('class', 'direct-labels');
      labelItems.forEach(({ series, rawY, y }) => {
        const isFocused = effectiveFocusId === series.id;
        const isDimmed = Boolean(effectiveFocusId) && !isFocused;

        if (Math.abs(y - rawY) > 3) {
          labelsGroup
            .append('line')
            .attr('x1', innerWidth + 3)
            .attr('y1', rawY)
            .attr('x2', innerWidth + 10)
            .attr('y2', y)
            .attr('stroke', series.color)
            .attr('stroke-width', 0.75)
            .attr('opacity', isDimmed ? 0.2 : 0.45);
        }

        labelsGroup
          .append('text')
          .attr('x', innerWidth + 13)
          .attr('y', y)
          .attr('dy', '0.32em')
          .attr('fill', series.color)
          .attr('font-family', 'Plus Jakarta Sans, sans-serif')
          .attr('font-size', isFocused ? '12px' : '11.5px')
          .attr('font-weight', isFocused ? '600' : '500')
          .attr('opacity', isDimmed ? 0.3 : 1)
          .style('cursor', 'pointer')
          .text(series.label)
          .on('mouseenter', () => setFocusedSeriesId(series.id))
          .on('mouseleave', () => setFocusedSeriesId(null))
          .on('click', () => onFocusOnSphere(series.keywordId));
      });
    }

    // Active quarter scrubber hairline & data points
    const scrubX = xScale(currentPoint.parsedDate);
    const scrubberGroup = g.append('g').attr('class', 'scrubber');

    scrubberGroup
      .append('line')
      .attr('x1', scrubX)
      .attr('x2', scrubX)
      .attr('y1', 0)
      .attr('y2', innerHeight)
      .attr('stroke', '#0D0D0D')
      .attr('stroke-width', 1)
      .attr('opacity', 0.35);

    activeSeriesList.forEach((series) => {
      const val = currentPoint.values[series.id] ?? 0;
      const isFocused = effectiveFocusId === series.id;
      const isDimmed = Boolean(effectiveFocusId) && !isFocused;

      scrubberGroup
        .append('circle')
        .attr('cx', scrubX)
        .attr('cy', yScale(val))
        .attr('r', isFocused ? 5 : 3.75)
        .attr('fill', '#FFFFFF')
        .attr('stroke', series.color)
        .attr('stroke-width', isFocused ? 2.5 : 2)
        .attr('opacity', isDimmed ? 0.25 : 1);
    });

    // Transparent pointer capture overlay using d3.bisector
    const bisectDate = d3.bisector<ParsedPoint, Date>((d) => d.parsedDate).center;

    const handleScrub = (event: MouseEvent | TouchEvent) => {
      const [pointerX] = d3.pointer(event, g.node());
      const clampedX = Math.max(0, Math.min(innerWidth, pointerX));
      const hoveredDate = xScale.invert(clampedX);
      const nearestIdx = Math.max(
        0,
        Math.min(parsedData.length - 1, bisectDate(parsedData, hoveredDate)),
      );
      setActiveIndex(nearestIdx);
      const matchedMilestone = DISCOURSE_MILESTONES.find(
        (m) => m.date === parsedData[nearestIdx].date,
      );
      if (matchedMilestone) {
        setSelectedMilestoneDate(matchedMilestone.date);
      }
    };

    g.append('rect')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair')
      .on('mousemove', handleScrub)
      .on('click', handleScrub)
      .on('touchmove', (event: TouchEvent) => {
        handleScrub(event);
      });
  }, [
    containerWidth,
    parsedData,
    activeSeriesList,
    chartMode,
    effectiveFocusId,
    currentPoint,
    activeMilestone,
    onFocusOnSphere,
  ]);

  const focusedSeriesMeta = effectiveFocusId
    ? TIMELINE_SERIES.find((s) => s.id === effectiveFocusId) ?? null
    : null;
  const focusedKeywordObj = focusedSeriesMeta
    ? KEYWORDS.find((k) => k.id === focusedSeriesMeta.keywordId) ?? null
    : null;

  return (
    <section
      aria-labelledby="discourse-evolution-heading"
      className="border-t border-hairline py-16 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs text-ink-muted">
            01 <span aria-hidden="true">·</span> Longitudinal Index (2021–2026)
          </p>
          <h2
            id="discourse-evolution-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
          >
            Evolution of Key Discourse Terms
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Tracking relative mainstream search and publication momentum (0–100 normalized index)
            as attention shifts from early AGI debates toward AI Agents, the Agentic Web, and Agent
            Reliability.
          </p>
        </div>

        {/* Presets & Curve Mode Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Timeline comparison presets"
            className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
          >
            {(['core', 'web', 'all'] as PresetKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activePreset === key
                    ? 'bg-ink text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                {PRESETS[key].label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Chart rendering style"
            className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setChartMode('line')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                chartMode === 'line'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              Lines
            </button>
            <button
              type="button"
              onClick={() => setChartMode('area')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                chartMode === 'area'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              Shaded
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="mt-8 rounded-xl border border-hairline bg-surface p-5 sm:p-7">
        {/* Interactive Series Toggle Row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-hairline pb-4">
          <span className="text-xs text-ink-muted">Compare terms:</span>
          {TIMELINE_SERIES.map((series) => {
            const isVisible = activeSeriesList.some((s) => s.id === series.id);
            const isFocused = effectiveFocusId === series.id;
            return (
              <button
                key={series.id}
                type="button"
                onClick={() => toggleSeries(series.id)}
                onMouseEnter={() => isVisible && setFocusedSeriesId(series.id)}
                onMouseLeave={() => setFocusedSeriesId(null)}
                aria-pressed={isVisible}
                className={`inline-flex items-center gap-2 py-1 text-xs font-medium transition-opacity duration-150 whitespace-nowrap ${
                  isVisible ? 'opacity-100 text-ink' : 'opacity-40 text-ink-muted hover:opacity-75'
                } ${isFocused ? 'underline underline-offset-4' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className="h-0.5 w-3.5 shrink-0 rounded-full"
                  style={{ backgroundColor: series.color }}
                />
                <span>{series.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Scrubbed Quarter Readout Strip */}
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-mono text-sm font-medium text-ink tabular-nums">
              {currentPoint.quarter}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              {activeSeriesList.map((series) => {
                const value = currentPoint.values[series.id] ?? 0;
                const isFocused = effectiveFocusId === series.id;
                return (
                  <button
                    key={series.id}
                    type="button"
                    onMouseEnter={() => setFocusedSeriesId(series.id)}
                    onMouseLeave={() => setFocusedSeriesId(null)}
                    onClick={() => onFocusOnSphere(series.keywordId)}
                    className={`inline-flex items-baseline gap-1.5 text-xs transition-opacity ${
                      effectiveFocusId && !isFocused ? 'opacity-45' : 'opacity-100'
                    }`}
                  >
                    <span className="text-ink-secondary">{series.label}</span>
                    <span
                      className="font-mono font-medium tabular-nums"
                      style={{ color: series.color }}
                    >
                      {value}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <span className="text-xs text-ink-muted">
            Hover or click across timeline to scrub quarters
          </span>
        </div>

        {/* Responsive D3.js SVG Canvas */}
        <div ref={containerRef} className="mt-3 w-full">
          <svg
            ref={svgRef}
            role="img"
            aria-label="D3 line chart illustrating quarterly evolution and popularity of AI, AGI, Agentic Web, and Self Driving Economy terms from 2021 to 2026"
            className="block w-full overflow-visible select-none"
          />
        </div>

        {/* Interactive Historical Milestone Rail */}
        <div className="mt-6 border-t border-hairline pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-ink-muted">Inflection points:</span>
            {DISCOURSE_MILESTONES.map((milestone) => {
              const active = activeMilestone?.date === milestone.date;
              return (
                <button
                  key={milestone.date}
                  type="button"
                  onClick={() => handleMilestoneSelect(milestone)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'border-lapis bg-lapis-soft text-lapis'
                      : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[11px] tabular-nums">
                    {milestone.quarter}
                  </span>
                  <span>{milestone.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Contextual Annotation Footer (shows focused term trajectory OR selected milestone) */}
          <div className="mt-4 flex flex-col justify-between gap-4 border-t border-hairline/70 pt-4 sm:flex-row sm:items-center">
            {focusedSeriesMeta ? (
              <>
                <div className="max-w-2xl">
                  <p className="text-xs text-ink-muted">
                    Trajectory Note <span aria-hidden="true">·</span>{' '}
                    <span className="font-medium text-ink">{focusedSeriesMeta.label}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {focusedSeriesMeta.trajectoryNote}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onFocusOnSphere(focusedSeriesMeta.keywordId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:text-lapis-hover whitespace-nowrap"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect on 3D Sphere</span>
                  </button>
                  {focusedKeywordObj && (
                    <a
                      href={getGoogleResearchUrl(focusedKeywordObj.searchQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-ink whitespace-nowrap"
                    >
                      <span>Google Discourse</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </>
            ) : activeMilestone ? (
              <>
                <div className="max-w-2xl">
                  <p className="text-xs text-ink-muted">
                    <span className="font-mono tabular-nums">{activeMilestone.quarter}</span>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="font-medium text-ink">{activeMilestone.title}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {activeMilestone.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {activeMilestone.featuredSeriesIds.map((id) => {
                    const meta = TIMELINE_SERIES.find((s) => s.id === id);
                    if (!meta) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onFocusOnSphere(meta.keywordId)}
                        className="text-xs font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis whitespace-nowrap"
                      >
                        {meta.label}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs italic font-serif text-ink-muted">
        Fig. 1 — Normalized relative discourse &amp; search attention index (0–100 scale, quarterly
        2021–2026) synthesized across mainstream AI, Agentic AI, and frontier technology debates.
      </p>
    </section>
  );
}
