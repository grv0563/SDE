import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONVERGENCE_AXES } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import type { PageId } from '../../types/discourse';

interface GrandConvergencePageProps {
  onNavigate: (page: PageId) => void;
  onInspectConcept: (keywordId: string) => void;
}

export function GrandConvergencePage({
  onNavigate,
  onInspectConcept,
}: GrandConvergencePageProps) {
  const [activeAxisId, setActiveAxisId] = useState(CONVERGENCE_AXES[0].id);

  const activeAxis =
    CONVERGENCE_AXES.find((a) => a.id === activeAxisId) ?? CONVERGENCE_AXES[0];

  const resolveConceptId = (name: string): string | null => {
    const match = KEYWORDS.find((k) => k.label.toLowerCase() === name.toLowerCase());
    return match ? match.id : null;
  };

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Monograph 03 <span aria-hidden="true">·</span> Philosophy &amp; Frontier Horizon
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Grand Convergence
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          Where cognitive science, phenomenology, axiology, and frontier intelligence intersect—and
          why governance and AI safety belong at the foundation rather than the periphery.
        </p>
      </header>

      {/* Axis Selector Tabs */}
      <section className="py-12">
        <div
          role="tablist"
          aria-label="Grand convergence axes"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
        >
          {CONVERGENCE_AXES.map((axis) => {
            const active = axis.id === activeAxis.id;
            return (
              <button
                key={axis.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveAxisId(axis.id)}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors sm:text-sm whitespace-nowrap ${
                  active
                    ? 'bg-ink text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                <span className="mr-2 font-mono text-[11px] opacity-75 tabular-nums">
                  {axis.index}.
                </span>
                {axis.title}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Reading Layout */}
        <div
          role="tabpanel"
          className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-medium text-ink">{activeAxis.title}</h2>
            <p className="mt-3 font-serif text-lg italic text-ink-secondary">
              {activeAxis.subtitle}
            </p>

            <div className="mt-8 max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary">
              {activeAxis.essay.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="flex flex-col justify-between border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="text-xs font-medium text-ink-muted">Guiding Question</p>
              <p className="mt-3 font-serif text-xl italic leading-snug text-ink">
                {activeAxis.keyQuestion}
              </p>

              <div className="mt-8 border-t border-hairline pt-6">
                <p className="text-xs font-medium text-ink-muted">
                  Concepts in this axis (click to locate on sphere)
                </p>
                <ul className="mt-3 divide-y divide-hairline">
                  {activeAxis.concepts.map((concept) => {
                    const id = resolveConceptId(concept);
                    return (
                      <li key={concept} className="py-2.5">
                        {id ? (
                          <button
                            type="button"
                            onClick={() => onInspectConcept(id)}
                            className="flex w-full items-center justify-between text-left text-sm font-medium text-ink transition-colors hover:text-lapis"
                          >
                            <span>{concept}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                          </button>
                        ) : (
                          <span className="text-sm text-ink-secondary">{concept}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-10">
        <p className="text-sm text-ink-secondary">
          Examine the empirical standard that gates safe economic autonomy.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('reliability-index')}
          className="inline-flex items-center gap-2 rounded-lg bg-lapis px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-lapis-hover whitespace-nowrap"
        >
          <span>Next: Agent Reliability Index</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
