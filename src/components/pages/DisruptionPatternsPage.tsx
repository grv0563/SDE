import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DISRUPTION_PATTERNS } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import type { PageId } from '../../types/discourse';

interface DisruptionPatternsPageProps {
  onNavigate: (page: PageId) => void;
  onInspectConcept: (keywordId: string) => void;
}

export function DisruptionPatternsPage({
  onNavigate,
  onInspectConcept,
}: DisruptionPatternsPageProps) {
  const [selectedId, setSelectedId] = useState(DISRUPTION_PATTERNS[0].id);

  const activePattern =
    DISRUPTION_PATTERNS.find((p) => p.id === selectedId) ?? DISRUPTION_PATTERNS[0];

  const findKeywordId = (term: string): string | null => {
    const normalized = term.toLowerCase();
    const match = KEYWORDS.find(
      (k) => k.label.toLowerCase() === normalized || k.sphereLabel.toLowerCase() === normalized,
    );
    return match ? match.id : null;
  };

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Monograph 02 <span aria-hidden="true">·</span> Structural Economics
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          AI Disruption Patterns
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          Six recurring architectural shifts transforming legacy digital markets into Agentic
          Marketplaces, A2A coordination rails, and metered token economies.
        </p>
      </header>

      {/* Interactive Pattern Catalog */}
      <section className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-10">
        {/* Pattern Index Selector */}
        <div
          role="tablist"
          aria-label="AI disruption patterns"
          className="flex flex-col divide-y divide-hairline border-y border-hairline lg:col-span-5"
        >
          {DISRUPTION_PATTERNS.map((pattern) => {
            const active = pattern.id === activePattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(pattern.id)}
                className={`flex items-start gap-3.5 px-4 py-4 text-left transition-colors duration-150 ${
                  active ? 'bg-surface text-lapis' : 'text-ink hover:bg-surface-subtle'
                }`}
              >
                <span className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                  {pattern.index}.
                </span>
                <span className="font-serif text-lg font-medium leading-snug">
                  {pattern.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pattern Detail */}
        <div
          role="tabpanel"
          className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              Pattern {activePattern.index} of 0{DISRUPTION_PATTERNS.length}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              {activePattern.title}
            </h2>

            {/* Legacy vs. Agentic Contrast */}
            <div className="mt-6 grid grid-cols-1 gap-5 border-y border-hairline py-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-ink-muted">Legacy Primitive</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {activePattern.legacyPrimitive}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-lapis">Agentic Primitive</p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {activePattern.agenticPrimitive}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-secondary">
              <p className="text-ink">{activePattern.thesis}</p>
              <p>{activePattern.economicMechanism}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-hairline pt-5">
            <p className="mb-2.5 text-xs font-medium text-ink-muted">
              Inspect related nodes on the 3D sphere
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {activePattern.keyTerms.map((term) => {
                const kwId = findKeywordId(term);
                if (!kwId) {
                  return (
                    <span key={term} className="text-xs text-ink-secondary">
                      {term}
                    </span>
                  );
                }
                return (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onInspectConcept(kwId)}
                    className="text-xs font-medium text-lapis underline decoration-lapis/30 underline-offset-4 transition-colors hover:decoration-lapis"
                  >
                    {term}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Pull Quote */}
      <section className="border-y border-hairline py-12 text-center">
        <blockquote className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-ink sm:text-3xl">
          &ldquo;When discovery, negotiation, and verification move from human browsers to
          autonomous agents, competitive moats migrate from interface attention to provable
          execution reliability.&rdquo;
        </blockquote>
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-secondary">
          Explore the philosophical and frontier horizon connecting agency, axiology, and AGI.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('grand-convergence')}
          className="inline-flex items-center gap-2 rounded-lg bg-lapis px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-lapis-hover whitespace-nowrap"
        >
          <span>Next: Grand Convergence</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
