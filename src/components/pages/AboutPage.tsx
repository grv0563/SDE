import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import type { PageId } from '../../types/discourse';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Publication Record <span aria-hidden="true">·</span> Registered 2026
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          About Self Driving Economy
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          An independent editorial publication dedicated to clear conceptual vocabulary and
          structural analysis of autonomous and hybrid AI economies.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-16">
        <div className="max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary lg:col-span-8">
          <p className="editorial-dropcap text-ink">
            Public conversation surrounding artificial intelligence frequently oscillates between
            breathless commercial hype and abstract speculation. Self Driving Economy exists to hold
            a disciplined middle ground—synthesizing the technical, economic, organizational, and
            philosophical vocabulary shaping how intelligent agents integrate into real markets and
            civic life.
          </p>
          <p>
            The interactive circular keyword cloud on the front page indexes{' '}
            <span className="font-mono text-sm text-ink tabular-nums">{KEYWORDS.length}</span>{' '}
            foundational concepts drawn from mainstream AI, Agentic AI, AGI, and ASI discourse. Each
            entry links both inward to structured monographs and outward to open web research so
            readers can trace ideas across disciplines without friction.
          </p>
          <p>
            Alongside this publication, companion benchmarking work on empirical execution standards
            is published through the Agent Reliability Index, while author correspondence and broader
            writings are hosted at{' '}
            <a
              href={EXTERNAL_LINKS.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
            >
              {EXTERNAL_LINKS.contactLabel}
            </a>
            .
          </p>
        </div>

        <aside className="border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-xs font-medium text-ink-muted">Colophon</p>
          <dl className="mt-5 divide-y divide-hairline text-sm">
            <div className="py-3.5 first:pt-0">
              <dt className="text-xs text-ink-muted">Title</dt>
              <dd className="mt-1 font-medium text-ink">Self Driving Economy</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-ink-muted">Year of Registration</dt>
              <dd className="mt-1 font-mono text-ink tabular-nums">2026</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-ink-muted">Indexed Discourse Concepts</dt>
              <dd className="mt-1 font-mono text-ink tabular-nums">{KEYWORDS.length} nodes</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-ink-muted">Companion Index</dt>
              <dd className="mt-1">
                <a
                  href={EXTERNAL_LINKS.reliabilityIndexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-lapis hover:text-lapis-hover"
                >
                  <span>{EXTERNAL_LINKS.reliabilityIndexLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </dd>
            </div>
            <div className="py-3.5 last:pb-0">
              <dt className="text-xs text-ink-muted">Correspondence</dt>
              <dd className="mt-1">
                <a
                  href={EXTERNAL_LINKS.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-lapis hover:text-lapis-hover"
                >
                  <span>{EXTERNAL_LINKS.contactLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-lapis hover:text-lapis-hover"
          >
            <span>Return to Conceptual Atlas</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </aside>
      </section>
    </article>
  );
}
