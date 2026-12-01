import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONVERGENCE_AXES, DISRUPTION_PATTERNS } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import { Breadcrumbs } from '../Breadcrumbs';
import { SiblingStepper } from '../SiblingStepper';

interface DisruptionConvergencePageProps {
  onInspectConcept: (keywordId: string) => void;
}

function findKeywordIdByLabel(label: string): string | null {
  const normalized = label.toLowerCase();
  const match = KEYWORDS.find(
    (k) =>
      k.label.toLowerCase() === normalized ||
      k.sphereLabel.toLowerCase() === normalized ||
      k.id === normalized.replace(/\s+/g, '-'),
  );
  return match ? match.id : null;
}

export function DisruptionConvergencePage({
  onInspectConcept,
}: DisruptionConvergencePageProps) {
  const [activeLens, setActiveLens] = useState<'patterns' | 'convergence'>('patterns');

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Breadcrumbs />

      {/* Canonical Masthead */}
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Pillar 03 <span aria-hidden="true">·</span> Structural Shifts &amp; Physical Ceilings
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Disruption and Convergence
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          How autonomous agentic primitives reorganize markets and institutions—and where exponential
          intelligence collides with the physical laws of information and computation.
        </p>
      </header>

      {/* Structured Abstract + 2 Foundational Sub-Pages */}
      <section className="py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[#e5e5e0] bg-surface p-6 sm:p-8 lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-lapis">
              Pillar Abstract
            </p>
            <p className="mt-3 text-sm leading-[1.8] text-ink">
              Economic disruption and theoretical convergence are two halves of one phase transition.
              On the market surface, Agentic Marketplaces, A2A protocols, and continuous compliance
              replace legacy per-seat SaaS and human middleware. Beneath that surface, scaling
              cognition encounters hard physical walls: Shannon channel capacity, Landauer
              thermodynamic heat dissipation, and Turing–Bekenstein computational bounds.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-hairline pt-4 text-xs">
              <Link
                to="/theory?node=cybernetics-control"
                className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
              >
                Cybernetics in Theory Atlas →
              </Link>
              <Link
                to="/theory?node=free-energy-principle"
                className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
              >
                Free Energy Principle →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <Link
              to="/disruption-convergence/limits-of-information-processing"
              className="group flex flex-col justify-between rounded-xl border border-[#e5e5e0] bg-surface p-6 transition-colors duration-150 hover:border-lapis"
            >
              <div>
                <p className="font-mono text-xs text-ink-muted tabular-nums">Sub-Essay 01</p>
                <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-lapis">
                  Limits of Information Processing
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Shannon channel capacity, Landauer’s thermodynamic dissipation bound, and the move
                  toward neuromorphic and reversible computing.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-lapis">
                <span>Explore Information Bounds</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/disruption-convergence/limits-of-computation"
              className="group flex flex-col justify-between rounded-xl border border-[#e5e5e0] bg-surface p-6 transition-colors duration-150 hover:border-lapis"
            >
              <div>
                <p className="font-mono text-xs text-ink-muted tabular-nums">Sub-Essay 02</p>
                <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-lapis">
                  Limits of Computation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Computability, complexity classes (P, NP, BQP), Bekenstein and Margolus–Levitin
                  ceilings, and post-Transformer architectures.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-lapis">
                <span>Explore Computational Bounds</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Toggle: AI Disruption Patterns vs. Grand Convergence Axes */}
      <section className="border-t border-hairline pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs text-ink-muted">
              Macro Synthesis <span aria-hidden="true">·</span> Market &amp; Frontier Dynamics
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              {activeLens === 'patterns'
                ? 'Six AI Disruption Patterns'
                : 'Three Grand Convergence Axes'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Switch between AI Disruption Patterns and Grand Convergence Axes"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-hairline bg-surface p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLens === 'patterns'}
              onClick={() => setActiveLens('patterns')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                activeLens === 'patterns'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              AI Disruption Patterns (6)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLens === 'convergence'}
              onClick={() => setActiveLens('convergence')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                activeLens === 'convergence'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              Grand Convergence Axes (3)
            </button>
          </div>
        </div>

        {activeLens === 'patterns' ? (
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {DISRUPTION_PATTERNS.map((pattern) => (
              <div
                key={pattern.id}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-ink-muted tabular-nums">
                    Pattern {pattern.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                    {pattern.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {pattern.thesis}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                    {pattern.keyTerms.map((term) => {
                      const id = findKeywordIdByLabel(term);
                      if (!id) {
                        return (
                          <span key={term} className="text-ink-muted">
                            {term}
                          </span>
                        );
                      }
                      return (
                        <button
                          key={term}
                          type="button"
                          onClick={() => onInspectConcept(id)}
                          className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
                        >
                          {term}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-xl border border-[#e5e5e0] bg-canvas p-5">
                    <p className="text-xs font-medium text-ink-muted">Legacy Primitive</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {pattern.legacyPrimitive}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e5e0] bg-surface p-5">
                    <p className="text-xs font-medium text-lapis">Agentic Primitive</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {pattern.agenticPrimitive}
                    </p>
                  </div>
                  <div className="sm:col-span-2 rounded-xl border border-hairline bg-surface-subtle/60 px-5 py-4">
                    <p className="text-xs font-medium text-ink-muted">Economic Mechanism</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {pattern.economicMechanism}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {CONVERGENCE_AXES.map((axis) => (
              <div
                key={axis.id}
                className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-ink-muted tabular-nums">
                    Axis {axis.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                    {axis.title}
                  </h3>
                  <p className="mt-3 text-sm italic text-ink-secondary">{axis.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                    {axis.concepts.map((concept) => {
                      const id = findKeywordIdByLabel(concept);
                      if (!id) return null;
                      return (
                        <button
                          key={concept}
                          type="button"
                          onClick={() => onInspectConcept(id)}
                          className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
                        >
                          {concept}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="max-w-[68ch] space-y-5 text-base leading-[1.8] text-ink-secondary">
                    {axis.essay.map((paragraph, idx) => (
                      <p key={idx} className={idx === 0 ? 'text-ink' : undefined}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <blockquote className="mt-7 border-t border-hairline pt-4 font-serif text-lg italic text-ink">
                    &ldquo;{axis.keyQuestion}&rdquo;
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <SiblingStepper />
    </article>
  );
}
