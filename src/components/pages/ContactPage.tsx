import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/editorialContent';

const INQUIRY_TOPICS = [
  'Editorial Discourse & Research',
  'Agent Reliability Index Collaboration',
  'Speaking, Advisory & Briefings',
  'Press & Citations',
];

export function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(EXTERNAL_LINKS.contactUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="mx-auto max-w-[1320px] px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <header className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs text-ink-muted">
            Correspondence <span aria-hidden="true">·</span> Direct Channel
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Contact
          </h1>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-ink-secondary sm:text-xl">
            For research dialogue, speaking inquiries, institutional briefings, and collaborations
            around the Self Driving Economy and Agent Reliability Index.
          </p>
        </div>

        <a
          href={EXTERNAL_LINKS.contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-lapis px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-lapis-hover whitespace-nowrap shrink-0 lg:self-end"
        >
          <span>Visit {EXTERNAL_LINKS.contactLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      <section className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-16">
        {/* Primary External Contact Card */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <p className="text-xs font-medium text-ink-muted">Author &amp; Editorial Portal</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Gaurav Shakya
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-secondary">
              Direct correspondence, published essays, advisory engagements, and contact details are
              maintained at the primary personal domain below.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
              <a
                href={EXTERNAL_LINKS.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-lapis whitespace-nowrap"
              >
                <span>Open {EXTERNAL_LINKS.contactLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-surface-subtle whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-lapis" aria-hidden="true" />
                    <span>URL Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <span>Copy Domain URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Correspondence Focus Areas */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-ink-muted">Areas of Correspondence</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Select a topic to preview the relevant context before reaching out via{' '}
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

          <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
            {INQUIRY_TOPICS.map((topic, idx) => {
              const active = selectedTopic === topic;
              return (
                <li key={topic}>
                  <button
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`flex w-full items-center justify-between py-3.5 text-left text-sm transition-colors ${
                      active ? 'font-medium text-lapis' : 'text-ink hover:text-lapis'
                    }`}
                  >
                    <span>
                      <span className="mr-2.5 font-mono text-xs text-ink-muted tabular-nums">
                        0{idx + 1}.
                      </span>
                      {topic}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 rounded-lg border border-hairline bg-surface-subtle/60 p-4 text-xs leading-relaxed text-ink-secondary">
            <span className="font-medium text-ink">Selected focus: {selectedTopic}.</span>{' '}
            Include a brief outline of your research question, institutional context, or timeline
            when connecting through{' '}
            <a
              href={EXTERNAL_LINKS.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-lapis underline underline-offset-2"
            >
              {EXTERNAL_LINKS.contactLabel}
            </a>
            .
          </div>
        </div>
      </section>
    </article>
  );
}
