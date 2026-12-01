import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/editorialContent';
import type { PageId } from '../types/discourse';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleInternalClick = (event: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="mt-24 border-t border-hairline bg-surface">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Registration */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleInternalClick(e, 'home')}
              className="font-serif text-lg font-medium text-ink hover:text-lapis"
            >
              Self Driving Economy
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              An editorial inquiry and spatial lexicon documenting the passage toward autonomous and
              human–agent hybrid economies, organizations, and societies.
            </p>
          </div>

          {/* Core Monographs */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium text-ink-muted">Monographs</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="/sde-what"
                  onClick={(e) => handleInternalClick(e, 'sde-what')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  SDE: What
                </a>
              </li>
              <li>
                <a
                  href="/disruption-patterns"
                  onClick={(e) => handleInternalClick(e, 'disruption-patterns')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  AI Disruption Patterns
                </a>
              </li>
              <li>
                <a
                  href="/grand-convergence"
                  onClick={(e) => handleInternalClick(e, 'grand-convergence')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Grand Convergence
                </a>
              </li>
              <li>
                <a
                  href="/theory"
                  onClick={(e) => handleInternalClick(e, 'theory')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Theory &amp; Scholarship
                </a>
              </li>
              <li>
                <a
                  href="/reliability-index"
                  onClick={(e) => handleInternalClick(e, 'reliability-index')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Agent Reliability Index
                </a>
              </li>
            </ul>
          </div>

          {/* Institution & External */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium text-ink-muted">Publication</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleInternalClick(e, 'about')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleInternalClick(e, 'contact')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.reliabilityIndexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-lapis"
                >
                  <span>{EXTERNAL_LINKS.reliabilityIndexLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-lapis"
                >
                  <span>{EXTERNAL_LINKS.contactLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Year of Registration */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; 2026 Self Driving Economy. All rights reserved. Registered 2026.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/about"
              onClick={(e) => handleInternalClick(e, 'about')}
              className="transition-colors hover:text-ink"
            >
              About
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/contact"
              onClick={(e) => handleInternalClick(e, 'contact')}
              className="transition-colors hover:text-ink"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
