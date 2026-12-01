import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import { ALL_SUB_THEORIES } from '../../data/theoryGraph';
import { Breadcrumbs } from '../Breadcrumbs';

export function AboutPage() {
  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Breadcrumbs />

      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">
          Pillar 07 <span aria-hidden="true">·</span> Publication Record &amp; Methodology
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          About Self Driving Economy
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          Mission, author background, interdisciplinary research methodology, and institutional
          correspondence.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-16">
        <div className="max-w-[68ch] space-y-10 lg:col-span-8">
          {/* Mission */}
          <div>
            <p className="font-mono text-xs text-ink-muted">01 · Mission</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Conceptual Clarity at an Economic Phase Transition
            </h2>
            <div className="mt-4 space-y-4 text-base leading-[1.8] text-ink-secondary">
              <p className="editorial-dropcap text-ink">
                Public conversation surrounding artificial intelligence frequently oscillates
                between commercial hype and untethered speculation. Self Driving Economy exists to
                hold a disciplined middle ground—synthesizing the technical, economic,
                organizational, physical, and philosophical frameworks shaping how autonomous agents
                integrate into real markets and civic institutions.
              </p>
              <p>
                Our architecture bridges three layers rarely studied together: empirical compute and
                market shifts (mapped in the 100-Concept 3D Atlas), historical scientific and
                philosophical scholarship (mapped across 10 traditions and{' '}
                <span className="font-mono text-sm text-ink tabular-nums">
                  {ALL_SUB_THEORIES.length}
                </span>{' '}
                formulations from 1781 to the present), and civilizational axiology examining growth
                versus progress.
              </p>
            </div>
          </div>

          {/* Research Methodology */}
          <div className="border-t border-hairline pt-8">
            <p className="font-mono text-xs text-ink-muted">02 · Research Methodology</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Cross-Disciplinary Synthesis &amp; Empirical Grounding
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#e5e5e0] bg-surface p-5">
                <p className="font-mono text-xs text-lapis">A · Spatial Taxonomy</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Tracking {KEYWORDS.length} active technological, business, and societal concepts
                  across radial shells linking hardware primitives to macro-governance.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5e5e0] bg-surface p-5">
                <p className="font-mono text-xs text-lapis">B · Historical Lineage</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Anchoring contemporary AI discourse in primary literature—from Kant, Wiener, and
                  Ashby to Friston’s Active Inference and Ostrom’s polycentric governance.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5e5e0] bg-surface p-5">
                <p className="font-mono text-xs text-lapis">C · Physical &amp; Formal Bounds</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Testing economic projections against Shannon information bounds, Landauer
                  thermodynamics, and algorithmic complexity limits.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5e5e0] bg-surface p-5">
                <p className="font-mono text-xs text-lapis">D · Benchmark Accountability</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Pairing theoretical claims with empirical execution evaluation published at{' '}
                  <a
                    href={EXTERNAL_LINKS.reliabilityIndexUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-lapis underline decoration-lapis/30 underline-offset-4 hover:decoration-lapis"
                  >
                    {EXTERNAL_LINKS.reliabilityIndexLabel}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Author & Institutional Correspondence */}
          <div className="border-t border-hairline pt-8">
            <p className="font-mono text-xs text-ink-muted">03 · Author &amp; Correspondence</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
              Editorial Stewardship
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-ink-secondary">
              Self Driving Economy is authored and curated by Gaurav Shakya as an independent
              research archive exploring autonomous economic coordination, agent reliability
              standards, and post-industrial progress philosophy. Research inquiries, academic
              collaborations, speaking requests, and editorial correspondence are welcomed via{' '}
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
        </div>

        {/* Right Colophon & Quick Pillar Cross-Links */}
        <aside className="border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-xs font-medium text-ink-muted">Publication Colophon</p>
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
              <dd className="mt-1 font-mono text-ink tabular-nums">{KEYWORDS.length} concepts</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-ink-muted">Historical Theory Formulations</dt>
              <dd className="mt-1 font-mono text-ink tabular-nums">
                {ALL_SUB_THEORIES.length} formulations (1781–2024)
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-ink-muted">Companion Benchmark</dt>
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
              <dt className="text-xs text-ink-muted">Institutional Contact</dt>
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

          <div className="mt-8 space-y-2.5 border-t border-hairline pt-6">
            <Link
              to="/"
              className="flex items-center justify-between text-sm font-medium text-lapis hover:text-lapis-hover"
            >
              <span>Return to 100-Concept Atlas</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/thesis"
              className="flex items-center justify-between text-sm font-medium text-ink hover:text-lapis"
            >
              <span>Read The Thesis (SDE)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/theory"
              className="flex items-center justify-between text-sm font-medium text-ink hover:text-lapis"
            >
              <span>Explore Theory &amp; Scholarship</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </section>
    </article>
  );
}
