import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, RELIABILITY_DIMENSIONS } from '../../data/editorialContent';

interface ReliabilityIndexPageProps {
  onInspectConcept: (keywordId: string) => void;
}

export function ReliabilityIndexPage({ onInspectConcept }: ReliabilityIndexPageProps) {
  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <header className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs text-ink-muted">
            Companion Benchmark <span aria-hidden="true">·</span> Verification &amp; Standards
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Agent Reliability Index
          </h1>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
            Autonomy scales no faster than verifiable reliability. Evaluating whether AI agents can
            be trusted with consequential economic, enterprise, and civic mandates.
          </p>
        </div>

        <a
          href={EXTERNAL_LINKS.reliabilityIndexUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-lapis px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-lapis-hover whitespace-nowrap shrink-0 lg:self-end"
        >
          <span>Visit {EXTERNAL_LINKS.reliabilityIndexLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      {/* Why Reliability Gates Autonomy */}
      <section className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-16">
        <div className="max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary lg:col-span-8">
          <p className="editorial-dropcap text-ink">
            A single language-model call that succeeds ninety-five percent of the time feels
            impressive in interactive chat. Chained across a twenty-step enterprise procurement or
            financial settlement loop, that same per-step error rate compounds into a systemic
            reliability cliff. In a Self Driving Economy, capability without deterministic
            reliability creates fragile automation rather than durable productivity.
          </p>
          <p>
            The Agent Reliability Index provides an independent lens for assessing production
            readiness across{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('agent-reliability')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Agent Reliability
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('compliance')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Compliance
            </button>
            , and{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('governance')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Governance
            </button>
            —moving discourse beyond synthetic benchmark hype toward measurable operational trust.
          </p>
        </div>

        {/* External Reference Frame */}
        <aside className="rounded-xl border border-hairline bg-surface p-6 sm:p-7 lg:col-span-4">
          <p className="text-xs font-medium text-ink-muted">Dedicated Portal</p>
          <h2 className="mt-2 font-serif text-xl font-medium text-ink">
            {EXTERNAL_LINKS.reliabilityIndexLabel}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Access ongoing index methodology, empirical reliability frameworks, and longitudinal
            evaluations directly on the companion index domain.
          </p>
          <a
            href={EXTERNAL_LINKS.reliabilityIndexUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-hairline-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-lapis hover:text-lapis whitespace-nowrap"
          >
            <span>Open External Index</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </aside>
      </section>

      {/* Four Evaluation Pillars */}
      <section className="border-t border-hairline py-14">
        <p className="text-xs text-ink-muted">
          Evaluation Architecture <span aria-hidden="true">·</span> Four Dimensions
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
          Core Reliability Dimensions
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {RELIABILITY_DIMENSIONS.map((dim) => (
            <div
              key={dim.index}
              className="rounded-xl border border-hairline bg-surface p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-xs text-lapis tabular-nums">{dim.index}.</span>
                <span className="text-xs text-ink-muted">{dim.metricLabel}</span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-medium text-ink">{dim.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{dim.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
          <button
            type="button"
            onClick={() => onInspectConcept('agent-reliability')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
          >
            <span>Locate Agent Reliability on the 3D sphere</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <a
            href={EXTERNAL_LINKS.reliabilityIndexUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-lapis hover:text-lapis-hover"
          >
            <span>{EXTERNAL_LINKS.reliabilityIndexUrl}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </article>
  );
}
