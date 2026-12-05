import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AGENT_TAXONOMY_TIERS, AUTONOMOUS_VS_HYBRID } from '../../data/editorialContent';
import type { PageId } from '../../types/discourse';
import { Breadcrumbs } from '../Breadcrumbs';
import { FiveChallengesManifesto } from '../thesis/FiveChallengesManifesto';

interface SdeWhatPageProps {
  onNavigate: (page: PageId) => void;
  onInspectConcept: (keywordId: string) => void;
}

export function SdeWhatPage({ onInspectConcept }: SdeWhatPageProps) {
  const [selectedTierId, setSelectedTierId] = useState(AGENT_TAXONOMY_TIERS[0].id);
  const [lens, setLens] = useState<'both' | 'autonomous' | 'hybrid'>('both');

  const activeTier =
    AGENT_TAXONOMY_TIERS.find((t) => t.id === selectedTierId) ?? AGENT_TAXONOMY_TIERS[0];

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Breadcrumbs />

      {/* Page Masthead */}
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Pillar 02 <span aria-hidden="true">·</span> Foundational Manifesto
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          The Thesis (SDE)
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          Defining the Self-Driving Economy, autonomous enterprise architectures, and
          macro-coordination transitions—distinguishing full autonomy from durable human–agent
          hybridism.
        </p>
      </header>

      {/* Core Framing Essay */}
      <section className="grid grid-cols-1 gap-12 pt-14 pb-4 lg:grid-cols-12 lg:gap-16">
        <div className="max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary lg:col-span-8">
          <p className="editorial-dropcap text-ink">
            An economy becomes self-driving when the routine coordination loops binding production,
            distribution, financing, and civic delivery execute autonomously through interoperable
            AI agents. Unlike conventional automation—which repeats brittle scripts inside static
            silos—agentic systems perceive real-time state, adapt to unexpected exceptions, and
            negotiate across organizational boundaries.
          </p>
          <p>
            This shift unfolds simultaneously across three nested scales. At the firm level, a{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('self-driving-organization')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Self Driving Organization
            </button>{' '}
            replaces manual administrative handoffs with orchestrated multi-agent pipelines. At the
            market level, a{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('self-driving-economy')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Self Driving Economy
            </button>{' '}
            connects those firms via continuous price discovery and programmatic settlement. At the
            civic level, a{' '}
            <button
              type="button"
              onClick={() => onInspectConcept('self-driving-society')}
              className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 hover:text-lapis hover:decoration-lapis"
            >
              Self Driving Society
            </button>{' '}
            embeds adaptive intelligence inside energy grids, mobility networks, and public services.
          </p>
        </div>

        <aside className="border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-xs font-medium text-ink-muted">Three Nested Scales</p>
          <dl className="mt-5 divide-y divide-hairline text-sm">
            <div className="py-4 first:pt-0">
              <dt className="font-serif text-base font-medium text-ink">
                01. Organization
              </dt>
              <dd className="mt-1 leading-relaxed text-ink-secondary">
                Internal treasury, procurement, engineering, and customer resolution running as
                governed agentic loops.
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-serif text-base font-medium text-ink">
                02. Economy
              </dt>
              <dd className="mt-1 leading-relaxed text-ink-secondary">
                Cross-firm Agentic Marketplaces, A2A contracts, and metered inference settlement.
              </dd>
            </div>
            <div className="py-4 last:pb-0">
              <dt className="font-serif text-base font-medium text-ink">
                03. Society
              </dt>
              <dd className="mt-1 leading-relaxed text-ink-secondary">
                Public Agents and civic guardrails ensuring autonomous gains serve broad human
                flourishing.
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Five Fundamental Challenges Editorial Manifesto */}
      <FiveChallengesManifesto headingLevel="h2" />

      {/* Interactive 5-Tier Agent Taxonomy Explorer */}
      <section className="border-t border-hairline py-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs text-ink-muted">
              Taxonomy <span aria-hidden="true">·</span> Five Tiers of Delegation
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Agent Taxonomy
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Every tier carries distinct authority, risk exposure, and verification requirements.
            Select a tier to examine its mandate and reliability threshold.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tier Selector List */}
          <div
            role="tablist"
            aria-label="Agent taxonomy tiers"
            className="flex flex-col divide-y divide-hairline border-y border-hairline lg:col-span-5"
          >
            {AGENT_TAXONOMY_TIERS.map((tier) => {
              const active = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`flex items-baseline justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 ${
                    active ? 'bg-surface text-lapis' : 'hover:bg-surface-subtle text-ink'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {tier.index}.
                    </span>
                    <span className="font-serif text-lg font-medium">{tier.name}</span>
                  </div>
                  <span className="text-xs text-ink-muted whitespace-nowrap">{tier.scope}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tier Detail Card */}
          <div
            role="tabpanel"
            className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="text-xs text-ink-muted">
              <span className="font-mono tabular-nums">Tier {activeTier.index}</span>
              <span aria-hidden="true"> · </span>
              <span>{activeTier.scope}</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ink">{activeTier.name}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink">{activeTier.mandate}</p>

            <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-ink-muted">Representative Domains</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {activeTier.examples}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted">Reliability Threshold</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {activeTier.reliabilityThreshold}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Autonomous vs. Hybrid Comparison */}
      <section className="border-t border-hairline py-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs text-ink-muted">
              Comparative Architecture <span aria-hidden="true">·</span> Human + AI Agent
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Autonomous vs. Hybrid Equilibrium
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter architectural lens"
            className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-surface p-1 self-start"
          >
            {(
              [
                { id: 'both', label: 'Side by Side' },
                { id: 'hybrid', label: 'Hybrid (AI + Human)' },
                { id: 'autonomous', label: 'Autonomous' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setLens(option.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  lens === option.id
                    ? 'bg-ink text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {AUTONOMOUS_VS_HYBRID.map((row) => (
            <div
              key={row.dimension}
              className="grid grid-cols-1 gap-6 py-6 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <h3 className="font-serif text-lg font-medium text-ink">{row.dimension}</h3>
              </div>

              {(lens === 'both' || lens === 'hybrid') && (
                <div className={lens === 'both' ? 'md:col-span-5' : 'md:col-span-9'}>
                  <p className="text-xs font-medium text-lapis">Hybrid — AI Agent + Human</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{row.hybrid}</p>
                </div>
              )}

              {(lens === 'both' || lens === 'autonomous') && (
                <div className={lens === 'both' ? 'md:col-span-4' : 'md:col-span-9'}>
                  <p className="text-xs font-medium text-ink-muted">Autonomous Ideal</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {row.autonomous}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Next Pillar Doorway */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-secondary">
            Continue to examine how agentic primitives reorganize industries—and where physical
            information and computation ceilings bind scale.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/future-progress"
              className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-lapis hover:text-lapis whitespace-nowrap"
            >
              <span>Future &amp; Progress</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/disruption-convergence"
              className="inline-flex items-center gap-2 rounded-lg bg-lapis px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-lapis-hover whitespace-nowrap"
            >
              <span>Next: Disruption &amp; Convergence</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
