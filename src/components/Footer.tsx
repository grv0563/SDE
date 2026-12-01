import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS } from '../data/editorialContent';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline bg-surface">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Masthead Row */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <Link
              to="/"
              className="font-serif text-xl font-medium text-ink transition-colors hover:text-lapis"
            >
              Self Driving Economy
            </Link>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
              An independent editorial publication, interactive conceptual lexicon, and theoretical
              atlas documenting the transition toward autonomous and hybrid AI economies.
            </p>
          </div>
          <a
            href={EXTERNAL_LINKS.reliabilityIndexUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-[#e5e5e0] bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-lapis hover:text-lapis whitespace-nowrap shrink-0 lg:self-end"
          >
            <span>Empirical Benchmarks: {EXTERNAL_LINKS.reliabilityIndexLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Organized Pillar Columns Mirroring the 7-Pillar Sitemap */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Core Thesis */}
          <div>
            <p className="text-xs font-medium text-ink-muted">Core Thesis</p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-ink-secondary transition-colors hover:text-ink">
                  Home &amp; 100-Concept Atlas
                </Link>
              </li>
              <li>
                <Link to="/thesis" className="text-ink-secondary transition-colors hover:text-ink">
                  The Thesis (SDE)
                </Link>
              </li>
              <li>
                <Link to="/theory" className="text-ink-secondary transition-colors hover:text-ink">
                  Theory: Scholarship &amp; Intelligence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Foundations & Limits */}
          <div>
            <p className="text-xs font-medium text-ink-muted">Foundations &amp; Limits</p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/disruption-convergence"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Disruption &amp; Convergence
                </Link>
              </li>
              <li>
                <Link
                  to="/disruption-convergence/limits-of-information-processing"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Limits of Information Processing
                </Link>
              </li>
              <li>
                <Link
                  to="/disruption-convergence/limits-of-computation"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Limits of Computation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Future & Progress */}
          <div>
            <p className="text-xs font-medium text-ink-muted">Future &amp; Progress</p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/future-progress"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Future &amp; Progress Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/future-progress/progress-ultimatum"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Progress Ultimatum
                </Link>
              </li>
              <li>
                <Link
                  to="/future-progress/growth-vs-progress"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Growth vs Progress
                </Link>
              </li>
              <li className="border-l border-[#e5e5e0] pl-3">
                <Link
                  to="/future-progress/growth-vs-progress/necessary-or-optional"
                  className="text-xs text-ink-secondary transition-colors hover:text-ink"
                >
                  Necessary or Optional?
                </Link>
              </li>
              <li className="border-l border-[#e5e5e0] pl-3">
                <Link
                  to="/future-progress/growth-vs-progress/alternatives"
                  className="text-xs text-ink-secondary transition-colors hover:text-ink"
                >
                  Alternatives to Progress &amp; Growth
                </Link>
              </li>
              <li className="border-l border-[#e5e5e0] pl-3">
                <Link
                  to="/future-progress/growth-vs-progress/end-or-means"
                  className="text-xs text-ink-secondary transition-colors hover:text-ink"
                >
                  End or Means: Intrinsic or Extrinsic?
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Ecosystem & About */}
          <div>
            <p className="text-xs font-medium text-ink-muted">Ecosystem &amp; About</p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href={EXTERNAL_LINKS.reliabilityIndexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-lapis"
                >
                  <span>Agent Reliability Index</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  to="/reliability-index"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Reliability Framework Brief
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink-secondary transition-colors hover:text-ink">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-secondary transition-colors hover:text-ink">
                  Contact
                </Link>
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

        {/* Bottom Copyright & Registration Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; 2026 Self Driving Economy. All rights reserved. Registered 2026.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="transition-colors hover:text-ink">
              About
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="transition-colors hover:text-ink">
              Contact
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href={EXTERNAL_LINKS.reliabilityIndexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 transition-colors hover:text-lapis"
            >
              <span>agentreliabilityindex.com</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
