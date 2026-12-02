import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS } from '../../data/editorialContent';
import { PILLAR_ESSAYS } from '../../data/pillarContent';
import { Breadcrumbs } from '../Breadcrumbs';
import { SiblingStepper } from '../SiblingStepper';
import { TableOfContents } from '../TableOfContents';

interface PillarEssayPageProps {
  routePath: string;
  onInspectAtlasConcept: (keywordId: string) => void;
}

export function PillarEssayPage({ routePath, onInspectAtlasConcept }: PillarEssayPageProps) {
  const articleBodyRef = useRef<HTMLDivElement | null>(null);
  const essay = PILLAR_ESSAYS[routePath];

  if (!essay) {
    return null;
  }

  return (
    <article className="mx-auto max-w-[1380px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Breadcrumbs />

      {/* Canonical Page Masthead */}
      <header className="max-w-3xl border-b border-hairline pb-10">
        <p className="text-xs text-ink-muted">{essay.kicker}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
          {essay.title}
        </h1>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
          {essay.subtitle}
        </p>
      </header>

      {/* 3-Column Editorial Layout: Floating TOC Sidebar | Primary Essay | Cross-Link Margin */}
      <section className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:py-14">
        {/* Left Floating Sticky Table of Contents */}
        <div className="lg:col-span-3">
          <TableOfContents containerRef={articleBodyRef} contentKey={routePath} />
        </div>

        {/* Center Primary Essay Body (Parsed for h2 & h3 TOC anchors) */}
        <div ref={articleBodyRef} className="lg:col-span-9 xl:col-span-6">
          {/* Structured Abstract Block */}
          <div className="rounded-xl border border-[#e5e5e0] bg-surface p-6 sm:p-8">
            <h2
              id="structured-abstract"
              className="scroll-mt-24 font-mono text-[11px] font-medium uppercase tracking-wider text-lapis"
            >
              Structured Abstract
            </h2>
            <p className="mt-3 text-base leading-[1.8] text-ink">{essay.abstract}</p>
          </div>

          {/* Framing Analysis Paragraphs */}
          <div className="mt-10">
            <h2
              id="framing-analysis"
              className="scroll-mt-24 font-serif text-2xl font-medium text-ink"
            >
              Framing Analysis
            </h2>
            <div className="mt-5 max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary">
              {essay.essayParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Nested Section Doorways (if overview/landing page) */}
          {essay.childDoorways && essay.childDoorways.length > 0 && (
            <div className="mt-12 border-t border-hairline pt-10">
              <p className="text-xs font-medium text-ink-muted">Section Pathways</p>
              <h2
                id="inquiries-in-this-section"
                className="mt-2 scroll-mt-24 font-serif text-2xl font-medium text-ink"
              >
                Inquiries in This Section
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4">
                {essay.childDoorways.map((child) => (
                  <Link
                    key={child.path}
                    to={child.path}
                    className="group flex flex-col justify-between gap-4 rounded-xl border border-[#e5e5e0] bg-surface p-5 transition-colors duration-150 hover:border-lapis sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="max-w-xl">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {child.index}.
                        </span>
                        <h3 className="scroll-mt-24 font-serif text-xl font-medium text-ink transition-colors group-hover:text-lapis">
                          {child.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {child.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-lapis whitespace-nowrap shrink-0">
                      <span>Read Inquiry</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Key Thesis Questions */}
          <div className="mt-12 border-t border-hairline pt-10">
            <p className="text-xs text-ink-muted">
              Inquiry Agenda <span aria-hidden="true">·</span> Core Prompts
            </p>
            <h2
              id="key-thesis-questions"
              className="mt-2 scroll-mt-24 font-serif text-2xl font-medium text-ink sm:text-3xl"
            >
              Key Thesis Questions
            </h2>
            <ol className="mt-6 divide-y divide-hairline border-y border-hairline">
              {essay.thesisQuestions.map((item) => (
                <li key={item.index} className="py-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-lapis tabular-nums">
                      Q{item.index}.
                    </span>
                    <h3
                      data-toc-label={`Q${item.index}. ${item.question}`}
                      className="scroll-mt-24 font-serif text-lg font-medium leading-snug text-ink sm:text-xl"
                    >
                      {item.question}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-8 text-sm leading-relaxed text-ink-secondary">
                    {item.framing}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Analytical Dimensions */}
          <div className="mt-12 border-t border-hairline pt-10">
            <p className="text-xs text-ink-muted">Framework Breakdown</p>
            <h2
              id="analytical-dimensions"
              className="mt-2 scroll-mt-24 font-serif text-2xl font-medium text-ink"
            >
              Analytical Dimensions
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 xl:grid-cols-1">
              {essay.analyticalDimensions.map((dim) => (
                <div
                  key={dim.index}
                  className="rounded-xl border border-[#e5e5e0] bg-surface p-5"
                >
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {dim.index}.
                  </span>
                  <h3 className="mt-2 scroll-mt-24 font-serif text-base font-medium leading-snug text-ink">
                    {dim.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{dim.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Margin: Cross-Links to /theory and / 3D Concept Atlas */}
        <aside className="grid grid-cols-1 gap-8 border-t border-hairline pt-8 md:grid-cols-3 lg:col-span-12 xl:col-span-3 xl:flex xl:flex-col xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
          {/* Theory Graph Links */}
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Linked Nodes in Theory Atlas
            </p>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {essay.theoryNodeLinks.map((node) => (
                <li key={node.id}>
                  <Link
                    to={`/theory?node=${encodeURIComponent(node.id)}`}
                    className="group block py-3.5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-base font-medium text-ink group-hover:text-lapis">
                        {node.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-lapis" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{node.note}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Home 100-Concept Atlas Links */}
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Inspect on 100-Concept 3D Sphere
            </p>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {essay.atlasKeywordLinks.map((kw) => (
                <li key={kw.id}>
                  <button
                    type="button"
                    onClick={() => onInspectAtlasConcept(kw.id)}
                    className="group w-full py-3.5 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-ink group-hover:text-lapis">
                        {kw.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-lapis" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{kw.note}</p>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Empirical Bridge to Agent Reliability Index */}
          <div className="self-start rounded-xl border border-[#e5e5e0] bg-surface p-5">
            <p className="text-xs font-medium text-ink-muted">Empirical Companion</p>
            <h3 className="mt-1.5 font-serif text-lg font-medium text-ink">
              Agent Reliability Index
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Bridge theoretical boundaries and philosophical limits to live empirical reliability
              benchmarks for autonomous AI agents.
            </p>
            <a
              href={EXTERNAL_LINKS.reliabilityIndexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:text-lapis-hover"
            >
              <span>Visit {EXTERNAL_LINKS.reliabilityIndexLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>

      <SiblingStepper />
    </article>
  );
}
