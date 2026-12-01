import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ALL_SUB_THEORIES,
  THEORY_ERAS,
  THEORY_NODE_MAP,
  type ChronologicalSubTheory,
  type TheoryEraId,
} from '../data/theoryGraph';

interface ChronologicalLineageExplorerProps {
  selectedSubTheoryId: string | null;
  selectedNodeId: string | null;
  onSelectSubTheory: (subTheory: ChronologicalSubTheory) => void;
  onSelectPhenomenon: (phenomenonId: string) => void;
}

export function ChronologicalLineageExplorer({
  selectedSubTheoryId,
  selectedNodeId,
  onSelectSubTheory,
  onSelectPhenomenon,
}: ChronologicalLineageExplorerProps) {
  const [activeEra, setActiveEra] = useState<TheoryEraId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const eraCounts = useMemo(() => {
    const counts: Record<TheoryEraId, number> = {
      all: ALL_SUB_THEORIES.length,
      classical: 0,
      cognitive: 0,
      frontier: 0,
    };
    for (const item of ALL_SUB_THEORIES) {
      if (item.year <= 1979) counts.classical += 1;
      else if (item.year <= 2005) counts.cognitive += 1;
      else counts.frontier += 1;
    }
    return counts;
  }, []);

  const filteredTheories = useMemo(() => {
    const eraMeta = THEORY_ERAS.find((e) => e.id === activeEra);
    const q = searchQuery.trim().toLowerCase();

    return ALL_SUB_THEORIES.filter((item) => {
      if (eraMeta?.range) {
        const [minY, maxY] = eraMeta.range;
        if (item.year < minY || item.year > maxY) return false;
      }

      if (!q) return true;

      const matchesTitle = item.name.toLowerCase().includes(q);
      const matchesTheorist = item.theorists.some((t) => t.toLowerCase().includes(q));
      const matchesTradition = item.traditionLabel.toLowerCase().includes(q);
      const matchesContribution = item.contribution.toLowerCase().includes(q);
      const matchesPeriod = item.period.toLowerCase().includes(q);
      const matchesPhenomenon = item.linkedPhenomena.some((pid) => {
        const phen = THEORY_NODE_MAP[pid];
        return pid.toLowerCase().includes(q) || (phen?.label.toLowerCase().includes(q) ?? false);
      });

      return (
        matchesTitle ||
        matchesTheorist ||
        matchesTradition ||
        matchesContribution ||
        matchesPeriod ||
        matchesPhenomenon
      );
    });
  }, [activeEra, searchQuery]);

  return (
    <section
      aria-labelledby="chronological-lineage-heading"
      className="mt-16 border-t border-hairline pt-14 lg:mt-20 lg:pt-16"
    >
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs text-ink-muted">
            Historical Lineage <span aria-hidden="true">·</span>{' '}
            <span className="font-mono tabular-nums">1781–2024</span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono tabular-nums">{ALL_SUB_THEORIES.length}</span> Formulations
          </p>
          <h2
            id="chronological-lineage-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
          >
            Chronological Lineage Explorer
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Trace the intellectual genealogy linking Kantian priors and cybernetic control to modern
            Active Inference and polycentric governance. Click any formulation to isolate its
            phenomenal links on the 3D sphere and relational matrix above.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by theorist, theory, or phenomenon..."
            aria-label="Filter historical theories by theorist, theory title, or phenomenon"
            className="h-10 w-full rounded-lg border border-hairline bg-surface pl-9 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-lapis focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear timeline search"
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Era Filter Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div
          role="tablist"
          aria-label="Filter chronological eras"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
        >
          {THEORY_ERAS.map((era) => {
            const active = activeEra === era.id;
            const countLabel =
              era.id === 'all' ? `${era.label} (${eraCounts.all})` : era.label;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveEra(era.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-ink text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                {countLabel}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-ink-muted tabular-nums">
          Showing {filteredTheories.length} of {ALL_SUB_THEORIES.length}
        </p>
      </div>

      {/* Vertical Timeline Rail + Horizontal Formulation Cards */}
      {filteredTheories.length === 0 ? (
        <div className="my-10 rounded-xl border border-hairline bg-surface px-6 py-12 text-center">
          <p className="text-sm text-ink-secondary">
            No historical theories match &ldquo;{searchQuery}&rdquo; in this era.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveEra('all');
              setSearchQuery('');
            }}
            className="mt-3 text-xs font-medium text-lapis underline underline-offset-4 hover:text-lapis-hover"
          >
            Reset era and search filters
          </button>
        </div>
      ) : (
        <ol className="relative mt-8 space-y-4">
          {filteredTheories.map((item) => {
            const isSelected = selectedSubTheoryId === item.id;
            const matchesSelectedTradition =
              !selectedSubTheoryId && selectedNodeId === item.traditionId;

            return (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-3 md:grid-cols-[136px_1fr] md:gap-6"
              >
                {/* Left Vertical Chronological Rail */}
                <div className="relative flex items-center gap-3 md:flex-col md:items-end md:pt-5 md:pr-6">
                  {/* Continuous vertical spine on desktop */}
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute right-0 top-0 -bottom-4 w-px bg-[#e5e5e0]"
                  />
                  {/* Node marker on spine */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute -right-[4.5px] top-[26px] h-2.5 w-2.5 rounded-full border transition-colors ${
                      isSelected
                        ? 'border-lapis bg-lapis'
                        : matchesSelectedTradition
                          ? 'border-lapis bg-lapis-soft'
                          : 'border-[#c8c8c0] bg-canvas'
                    }`}
                  />
                  <span
                    className={`font-mono text-sm font-medium tabular-nums ${
                      isSelected ? 'text-lapis' : 'text-ink'
                    }`}
                  >
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums md:mt-0.5">
                    {item.year <= 1979
                      ? 'Classical'
                      : item.year <= 2005
                        ? 'Cognitive'
                        : 'Frontier'}
                  </span>
                </div>

                {/* Horizontal Editorial Formulation Card */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectSubTheory(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSubTheory(item);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`group cursor-pointer rounded-xl border bg-surface p-5 transition-colors duration-150 sm:p-6 ${
                    isSelected
                      ? 'border-lapis bg-lapis-soft/20'
                      : 'border-[#e5e5e0] hover:border-hairline-strong'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                        <span className="font-medium text-lapis">{item.traditionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.theorists.join(', ')}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-ink group-hover:text-lapis">
                        {item.name}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 self-start text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isSelected
                          ? 'text-lapis'
                          : 'text-ink-muted group-hover:text-lapis'
                      }`}
                    >
                      <span>{isSelected ? 'Focused in Sphere' : 'Inspect Lineage'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-secondary">
                    {item.contribution}
                  </p>

                  {/* Clickable Linked Phenomena Bar */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-hairline/80 pt-3 text-xs">
                    <span className="text-ink-muted">Linked phenomena:</span>
                    {item.linkedPhenomena.map((phenId) => {
                      const phen = THEORY_NODE_MAP[phenId];
                      const label = phen ? phen.label : phenId;
                      return (
                        <button
                          key={phenId}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPhenomenon(phenId);
                          }}
                          className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-lapis hover:decoration-lapis"
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
