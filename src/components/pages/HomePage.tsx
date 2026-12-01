import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS, HOME_THESIS } from '../../data/editorialContent';
import { KEYWORDS } from '../../data/keywords';
import type { PageId } from '../../types/discourse';
import { ConceptBriefPanel } from '../ConceptBriefPanel';
import { DiscourseTimeline } from '../DiscourseTimeline';
import { KeywordSphere } from '../KeywordSphere';

interface HomePageProps {
  selectedKeywordId: string | null;
  onSelectKeyword: (id: string | null) => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  selectedKeywordId,
  onSelectKeyword,
  onNavigate,
}: HomePageProps) {
  const atlasSectionRef = useRef<HTMLElement | null>(null);

  const selectedKeyword = selectedKeywordId
    ? (KEYWORDS.find((k) => k.id === selectedKeywordId) ?? null)
    : null;

  const handleFocusOnSphere = (keywordId: string) => {
    onSelectKeyword(keywordId);
    atlasSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
      {/* Compact Editorial Masthead */}
      <section
        ref={atlasSectionRef}
        aria-label="Interactive discourse atlas"
        className="scroll-mt-20 pb-16 lg:pb-24"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs text-ink-muted">
              Conceptual Atlas <span aria-hidden="true">·</span> AI, Agentic AI, AGI &amp; ASI Discourse
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              Mapping the Self Driving Economy
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            An interactive circular lexicon of{' '}
            <span className="font-mono text-ink tabular-nums">{KEYWORDS.length}</span> foundational
            ideas shaping autonomous markets, human–agent institutions, and global AGI discourse.
          </p>
        </div>

        {/* 3D Circular HTML Keyword Cloud + Contextual Brief Panel */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <KeywordSphere
              selectedId={selectedKeywordId}
              onSelectKeyword={(id) => onSelectKeyword(id)}
            />
          </div>
          <div className="lg:col-span-4">
            <ConceptBriefPanel
              selectedKeyword={selectedKeyword}
              onSelectKeyword={(id) => onSelectKeyword(id)}
              onClearSelection={() => onSelectKeyword(null)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>

      {/* D3.js Longitudinal Discourse Evolution Timeline */}
      <DiscourseTimeline
        selectedKeywordId={selectedKeywordId}
        onFocusOnSphere={handleFocusOnSphere}
      />

      {/* Core Thesis Section: H2 Self Driving Economy and Society */}
      <section
        aria-labelledby="sde-society-heading"
        className="border-t border-hairline pt-16 lg:pt-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 70% Reading Column */}
          <div className="lg:col-span-8">
            <p className="text-xs text-ink-muted">
              02 <span aria-hidden="true">·</span> Core Thesis
            </p>
            <h2
              id="sde-society-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {HOME_THESIS.heading}
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
              {HOME_THESIS.subheading}
            </p>

            <div className="mt-8 max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink-secondary">
              {HOME_THESIS.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* 30% Archival Margin Notes */}
          <aside
            aria-label="Monograph reading pathways"
            className="flex flex-col justify-start border-t border-hairline pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2"
          >
            <p className="text-xs font-medium text-ink-muted">Margin Notes &amp; Essays</p>
            <div className="mt-6 divide-y divide-hairline">
              {HOME_THESIS.marginNotes.map((note) => (
                <div key={note.index} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {note.index}.
                    </span>
                    <h3 className="font-serif text-lg font-medium text-ink">{note.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{note.body}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate(note.targetPage)}
                    className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-lapis transition-colors hover:text-lapis-hover"
                  >
                    <span>{note.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-hairline pt-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-ink-muted tabular-nums">04.</span>
                <h3 className="font-serif text-lg font-medium text-ink">Future &amp; Progress</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Interrogating the Progress Ultimatum and whether growth and progress are necessary,
                replaceable, or intrinsically valuable.
              </p>
              <Link
                to="/future-progress"
                className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-lapis transition-colors hover:text-lapis-hover"
              >
                <span>Explore Future &amp; Progress</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-6 border-t border-hairline pt-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-ink-muted tabular-nums">05.</span>
                <h3 className="font-serif text-lg font-medium text-ink">
                  Agent Reliability Index
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Empirical execution standards and live agent benchmarks published at{' '}
                {EXTERNAL_LINKS.reliabilityIndexLabel}.
              </p>
              <a
                href={EXTERNAL_LINKS.reliabilityIndexUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-lapis transition-colors hover:text-lapis-hover"
              >
                <span>Visit Agent Reliability Index</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
