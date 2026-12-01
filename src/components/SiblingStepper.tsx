import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getSiblingNavigation } from '../routes/manifest';

export function SiblingStepper() {
  const { pathname } = useLocation();
  const siblingNav = getSiblingNavigation(pathname);

  if (!siblingNav) return null;

  const { sectionTitle, items, currentIndex, prev, next } = siblingNav;

  return (
    <nav
      aria-label={`${sectionTitle} section progression`}
      className="mt-16 border-t border-hairline pt-12"
    >
      {/* Compact Section Index Strip */}
      <div className="mb-8 rounded-xl border border-[#e5e5e0] bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-3">
          <p className="text-xs font-medium text-ink-muted">
            Section Progression <span aria-hidden="true">·</span> {sectionTitle}
          </p>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
        </div>

        <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            const isNestedChild = item.path.split('/').length >= 4;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex items-baseline gap-2.5 rounded-lg border px-3 py-2.5 text-xs transition-colors duration-150 ${
                    isCurrent
                      ? 'border-lapis bg-lapis-soft/45 font-medium text-lapis'
                      : 'border-transparent bg-canvas/70 text-ink-secondary hover:border-[#e5e5e0] hover:bg-canvas hover:text-ink'
                  }`}
                >
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="truncate">
                    {isNestedChild ? `↳ ${item.navLabel}` : item.navLabel}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Sequential Prev / Next Stepper */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            to={prev.path}
            className="group flex flex-col justify-between rounded-xl border border-[#e5e5e0] bg-surface p-5 transition-colors duration-150 hover:border-lapis"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Previous in {sectionTitle}</span>
            </span>
            <span className="mt-2 font-serif text-lg font-medium text-ink transition-colors group-hover:text-lapis">
              {prev.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={next.path}
            className="group flex flex-col justify-between rounded-xl border border-[#e5e5e0] bg-surface p-5 text-left transition-colors duration-150 hover:border-lapis sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <span>Next in {sectionTitle}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 font-serif text-lg font-medium text-ink transition-colors group-hover:text-lapis">
              {next.title}
            </span>
          </Link>
        ) : (
          <Link
            to="/theory"
            className="group flex flex-col justify-between rounded-xl border border-[#e5e5e0] bg-surface p-5 text-left transition-colors duration-150 hover:border-lapis sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <span>Explore Theoretical Grounding</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 font-serif text-lg font-medium text-ink transition-colors group-hover:text-lapis">
              Theory: Scholarship Traditions &amp; Thought of Intelligence
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
