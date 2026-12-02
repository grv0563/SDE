import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, X } from 'lucide-react';
import {
  SUB_THEORY_MAP,
  THEORY_FILTERS,
  THEORY_NODES,
  THEORY_NODE_MAP,
  THEORY_PHENOMENA,
  THEORY_TRADITIONS,
  getConnectedNodeIds,
  getSubTheoriesForPhenomenon,
  getTheoryGoogleUrl,
  type ChronologicalSubTheory,
  type TheoryFilterId,
  type TheoryNode,
} from '../../data/theoryGraph';
import { Breadcrumbs } from '../Breadcrumbs';
import { ChronologicalLineageExplorer } from '../ChronologicalLineageExplorer';
import { TheorySphere } from '../TheorySphere';

interface TheoryPageProps {
  initialNodeId?: string | null;
  onInspectAtlasConcept: (keywordId: string) => void;
}

export function TheoryPage({ initialNodeId = null, onInspectAtlasConcept }: TheoryPageProps) {
  const sphereSectionRef = useRef<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<TheoryFilterId>('all');
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    initialNodeId && THEORY_NODE_MAP[initialNodeId] ? initialNodeId : 'active-inference',
  );
  const [selectedSubTheoryId, setSelectedSubTheoryId] = useState<string | null>(null);

  const selectedNode: TheoryNode | null = selectedId
    ? (THEORY_NODE_MAP[selectedId] ?? null)
    : null;

  const activeSubTheory = selectedSubTheoryId
    ? (SUB_THEORY_MAP[selectedSubTheoryId] ?? null)
    : null;

  const connectedNodes: TheoryNode[] = selectedNode
    ? (activeSubTheory && activeSubTheory.traditionId === selectedNode.id
        ? activeSubTheory.linkedPhenomena
        : getConnectedNodeIds(selectedNode.id)
      )
        .map((id) => THEORY_NODE_MAP[id])
        .filter((n): n is TheoryNode => Boolean(n))
    : [];

  const phenomenonSubTheories: ChronologicalSubTheory[] =
    selectedNode && selectedNode.type === 'phenomenon'
      ? getSubTheoriesForPhenomenon(selectedNode.id)
      : [];

  const handleSelectNode = (nodeId: string | null) => {
    setSelectedId(nodeId);
    setSelectedSubTheoryId(null);
  };

  const handleToggleSubTheory = (subTheoryId: string) => {
    setSelectedSubTheoryId((prev) => (prev === subTheoryId ? null : subTheoryId));
  };

  const handleMatrixSelect = (nodeId: string) => {
    setSelectedId(nodeId);
    setSelectedSubTheoryId(null);
    sphereSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTimelineSubTheory = (subTheory: ChronologicalSubTheory) => {
    setSelectedId(subTheory.traditionId);
    setSelectedSubTheoryId(subTheory.id);
    sphereSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Breadcrumbs />

      {/* Section 1: Header & Framing */}
      <header className="border-b border-hairline pb-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs text-ink-muted">
              Pillar 04 <span aria-hidden="true">·</span> Interdisciplinary Atlas{' '}
              <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">{THEORY_NODES.length}</span> Nodes{' '}
              <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">31</span> Historical Theories
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Theory: Scholarship Traditions &amp; Thought of Intelligence
            </h1>
            <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
              Mapping how foundational scientific and philosophical traditions—from neuroscience and
              active inference to cybernetics and institutional social sciences—explain biological
              and artificial agency.
            </p>
          </div>

          {/* Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter theory sphere nodes"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-hairline bg-surface p-1 lg:self-end"
          >
            {THEORY_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-ink text-white'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Section 2: Interactive 3D Keyword Sphere Cloud */}
      <section
        ref={sphereSectionRef}
        aria-label="Interactive Theory and Scholarship Keyword Sphere"
        className="scroll-mt-20 py-10 lg:py-12"
      >
        <TheorySphere
          activeFilter={activeFilter}
          selectedId={selectedId}
          activeSubTheoryId={selectedSubTheoryId}
          onSelectNode={handleSelectNode}
          onClearSubTheory={() => setSelectedSubTheoryId(null)}
        />
      </section>

      {/* Section 3: Relational Matrix & Structured Brief Drawer */}
      <section
        aria-labelledby="relational-matrix-heading"
        className="border-t border-hairline pt-14 lg:pt-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Structured Brief Detail Panel (Left / Top on Mobile) */}
          <aside className="lg:col-span-4">
            {selectedNode ? (
              <div className="sticky top-24 rounded-xl border border-hairline bg-surface p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-ink-muted">
                    <span className="font-medium text-lapis">
                      {selectedNode.type === 'tradition'
                        ? 'Disciplinary Tradition'
                        : 'Psychological Phenomenon'}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono tabular-nums">
                      {selectedNode.type === 'tradition' ? 'r=1.00' : 'r=0.62'}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectNode(null)}
                    aria-label="Close brief panel"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                  {selectedNode.label}
                </h2>

                {selectedNode.parentId && THEORY_NODE_MAP[selectedNode.parentId] && (
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Parent Framework:{' '}
                    <button
                      type="button"
                      onClick={() => handleSelectNode(selectedNode.parentId!)}
                      className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
                    >
                      {THEORY_NODE_MAP[selectedNode.parentId].label}
                    </button>
                  </p>
                )}

                {selectedNode.childIds && selectedNode.childIds.length > 0 && (
                  <div className="mt-2 text-xs text-ink-muted">
                    <span>Nested Frameworks: </span>
                    <span className="inline-flex flex-wrap gap-x-2.5 gap-y-1">
                      {selectedNode.childIds.map((childId) => {
                        const child = THEORY_NODE_MAP[childId];
                        if (!child) return null;
                        return (
                          <button
                            key={childId}
                            type="button"
                            onClick={() => handleSelectNode(childId)}
                            className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
                          >
                            {child.sphereLabel}
                          </button>
                        );
                      })}
                    </span>
                  </div>
                )}

                <p className="mt-4 text-[15px] leading-relaxed text-ink">
                  {selectedNode.brief}
                </p>

                {selectedNode.subConcepts && selectedNode.subConcepts.length > 0 && (
                  <div className="mt-5 border-t border-hairline pt-4">
                    <p className="text-xs font-medium text-ink-muted">Sub-Concepts</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {selectedNode.subConcepts.join(' · ')}
                    </p>
                  </div>
                )}

                {/* Interactive Historical Sub-Theories (for Traditions) or Explaining Theories (for Phenomena) */}
                {selectedNode.type === 'tradition' &&
                  selectedNode.theories &&
                  selectedNode.theories.length > 0 && (
                    <div className="mt-5 border-t border-hairline pt-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-ink-muted">
                          Historical Sub-Theories ({selectedNode.theories.length})
                        </p>
                        {activeSubTheory && activeSubTheory.traditionId === selectedNode.id && (
                          <button
                            type="button"
                            onClick={() => setSelectedSubTheoryId(null)}
                            className="text-[11px] font-medium text-lapis hover:underline"
                          >
                            Show all links
                          </button>
                        )}
                      </div>

                      <ol className="space-y-2.5">
                        {selectedNode.theories.map((sub, idx) => {
                          const isActiveSub = selectedSubTheoryId === sub.id;
                          return (
                            <li key={sub.id}>
                              <button
                                type="button"
                                onClick={() => handleToggleSubTheory(sub.id)}
                                aria-pressed={isActiveSub}
                                className={`w-full rounded-lg border p-3 text-left transition-colors duration-150 ${
                                  isActiveSub
                                    ? 'border-lapis bg-lapis-soft/45'
                                    : 'border-[#e5e5e0] bg-canvas/70 hover:border-hairline-strong hover:bg-canvas'
                                }`}
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                    0{idx + 1}. [{sub.period}]
                                  </span>
                                  <span className="font-mono text-[10px] text-lapis tabular-nums">
                                    {sub.linkedPhenomena.length} links
                                  </span>
                                </div>
                                <p
                                  className={`mt-1 font-serif text-sm font-medium leading-snug ${
                                    isActiveSub ? 'text-lapis' : 'text-ink'
                                  }`}
                                >
                                  {sub.name}
                                </p>
                                <p className="mt-1 text-[11px] font-medium text-ink-muted">
                                  {sub.theorists.join(', ')}
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                                  {sub.contribution}
                                </p>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}

                {selectedNode.type === 'phenomenon' && phenomenonSubTheories.length > 0 && (
                  <div className="mt-5 border-t border-hairline pt-4">
                    <p className="mb-3 text-xs font-medium text-ink-muted">
                      Formulations Explaining {selectedNode.label} ({phenomenonSubTheories.length})
                    </p>
                    <ol className="max-h-72 space-y-2 overflow-y-auto pr-1">
                      {phenomenonSubTheories.map((sub, idx) => (
                        <li key={sub.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectTimelineSubTheory(sub)}
                            className="w-full rounded-lg border border-[#e5e5e0] bg-canvas/70 p-2.5 text-left transition-colors hover:border-lapis hover:bg-lapis-soft/25"
                          >
                            <div className="flex items-baseline justify-between gap-2 text-[11px] text-ink-muted">
                              <span className="font-mono tabular-nums">
                                {String(idx + 1).padStart(2, '0')}. [{sub.period}]
                              </span>
                              <span className="truncate font-medium text-lapis">
                                {sub.traditionLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 font-serif text-sm font-medium text-ink">
                              {sub.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-ink-muted">
                              {sub.theorists.join(', ')}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {connectedNodes.length > 0 && (
                  <div className="mt-5 border-t border-hairline pt-4">
                    <p className="mb-2.5 text-xs font-medium text-ink-muted">
                      {activeSubTheory && activeSubTheory.traditionId === selectedNode.id
                        ? `Sub-Theory Linked Phenomena (${connectedNodes.length})`
                        : `Linked ${
                            selectedNode.type === 'tradition'
                              ? 'Phenomena & Frameworks'
                              : 'Disciplinary Traditions'
                          } (${connectedNodes.length})`}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {connectedNodes.map((conn) => (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => handleSelectNode(conn.id)}
                          className="rounded-md border border-hairline bg-canvas px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-lapis hover:text-lapis"
                        >
                          {conn.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5">
                  <a
                    href={getTheoryGoogleUrl(
                      activeSubTheory && activeSubTheory.traditionId === selectedNode.id
                        ? `"${activeSubTheory.name}" ${activeSubTheory.theorists[0] ?? ''}`
                        : selectedNode.searchQuery,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-lapis px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-lapis-hover whitespace-nowrap"
                  >
                    <span>Explore Scholarship</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {selectedNode.atlasKeywordId && (
                    <button
                      type="button"
                      onClick={() => onInspectAtlasConcept(selectedNode.atlasKeywordId!)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-surface-subtle whitespace-nowrap"
                    >
                      <Compass className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
                      <span>Locate in 100-Concept Atlas</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
                <p className="text-xs text-ink-muted">Brief Drawer</p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  Select a Tradition or Phenomenon
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Click any node on the 3D sphere, any row in the relational matrix, or any
                  historical formulation below to inspect its lineage, theorists, and linked
                  phenomena.
                </p>
                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="mb-2.5 text-xs font-medium text-ink-muted">Featured Entry Points</p>
                  <ul className="divide-y divide-hairline">
                    {[
                      'active-inference',
                      'free-energy-principle',
                      'cybernetics-control',
                      'agency',
                    ].map((id) => {
                      const item = THEORY_NODE_MAP[id];
                      if (!item) return null;
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            onClick={() => handleSelectNode(id)}
                            className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-ink hover:text-lapis"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </aside>

          {/* Traditions × Phenomena Relational Matrix (Right) */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-ink-muted">
                  Bidirectional Cross-Reference <span aria-hidden="true">·</span> 10 Traditions ×
                  12 Phenomena
                </p>
                <h2
                  id="relational-matrix-heading"
                  className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl"
                >
                  Relational Matrix
                </h2>
              </div>

              {activeSubTheory ? (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-ink-muted">
                    Isolated:{' '}
                    <span className="font-medium text-lapis">{activeSubTheory.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSubTheoryId(null)}
                    className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <p className="text-xs text-ink-muted">
                  Click any row, column, or intersection to focus on the sphere
                </p>
              )}
            </div>

            <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline bg-canvas">
                    <th className="sticky left-0 z-10 bg-canvas px-4 py-3 text-xs font-medium text-ink-muted">
                      Tradition / Framework
                    </th>
                    {THEORY_PHENOMENA.map((phen) => {
                      const active =
                        selectedId === phen.id ||
                        Boolean(activeSubTheory?.linkedPhenomena.includes(phen.id));
                      return (
                        <th
                          key={phen.id}
                          scope="col"
                          className="px-1.5 py-3 text-center align-bottom"
                        >
                          <button
                            type="button"
                            onClick={() => handleMatrixSelect(phen.id)}
                            className={`inline-block [writing-mode:vertical-rl] rotate-180 text-[11px] font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'text-lapis font-semibold'
                                : 'text-ink-secondary hover:text-ink'
                            }`}
                          >
                            {phen.sphereLabel}
                          </button>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline text-xs">
                  {THEORY_TRADITIONS.map((trad) => {
                    const rowSelected = selectedId === trad.id;
                    const isChild = Boolean(trad.parentId);
                    const isSubTheoryRow = activeSubTheory?.traditionId === trad.id;

                    return (
                      <tr
                        key={trad.id}
                        className={`transition-colors ${
                          rowSelected ? 'bg-lapis-soft/45' : 'hover:bg-surface-subtle/60'
                        }`}
                      >
                        <th
                          scope="row"
                          className={`sticky left-0 z-10 px-4 py-3 font-medium whitespace-nowrap ${
                            rowSelected ? 'bg-lapis-soft/70 text-lapis' : 'bg-surface text-ink'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleMatrixSelect(trad.id)}
                            className={`flex items-center gap-1.5 text-left transition-colors hover:text-lapis ${
                              isChild ? 'pl-3 text-[12px] text-ink-secondary' : 'text-[13px]'
                            } ${rowSelected ? 'text-lapis font-semibold' : ''}`}
                          >
                            {isChild && (
                              <span aria-hidden="true" className="font-mono text-ink-muted">
                                └
                              </span>
                            )}
                            <span>{trad.label}</span>
                          </button>
                        </th>

                        {THEORY_PHENOMENA.map((phen) => {
                          const linked = trad.links.includes(phen.id);
                          const matchesSubTheoryLink =
                            isSubTheoryRow &&
                            Boolean(activeSubTheory?.linkedPhenomena.includes(phen.id));

                          let dotClass = 'h-2 w-2 bg-ink/55';
                          if (activeSubTheory) {
                            if (matchesSubTheoryLink) {
                              dotClass = 'h-2.5 w-2.5 bg-lapis scale-110';
                            } else {
                              dotClass = 'h-2 w-2 bg-ink/18';
                            }
                          } else if (linked && (selectedId === trad.id || selectedId === phen.id)) {
                            dotClass = 'h-2.5 w-2.5 bg-lapis scale-110';
                          }

                          return (
                            <td key={phen.id} className="px-1.5 py-2.5 text-center">
                              {linked ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleMatrixSelect(selectedId === trad.id ? phen.id : trad.id)
                                  }
                                  aria-label={`${trad.label} links to ${phen.label}`}
                                  title={`${trad.label} ↔ ${phen.label}`}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-lapis-soft"
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`block rounded-full transition-transform ${dotClass}`}
                                  />
                                </button>
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-1 w-1 rounded-full bg-hairline"
                                />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-3 font-serif text-xs italic text-ink-muted">
              Fig. 2 — Bidirectional disciplinary mapping across ten foundational scholarship
              traditions (including the Neuroscience Active Inference lineage) and twelve core
              psychological and institutional phenomena.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Chronological Lineage Explorer (1781 -> 2024, 31 Formulations) */}
      <ChronologicalLineageExplorer
        selectedSubTheoryId={selectedSubTheoryId}
        selectedNodeId={selectedId}
        onSelectSubTheory={handleSelectTimelineSubTheory}
        onSelectPhenomenon={handleMatrixSelect}
      />
    </article>
  );
}
