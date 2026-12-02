import { useCallback, useEffect, useState, type RefObject } from 'react';
import { ArrowUp, ChevronDown, List } from 'lucide-react';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  containerRef: RefObject<HTMLElement | null>;
  contentKey: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’"“”]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function TableOfContents({ containerRef, contentKey }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [readProgress, setReadProgress] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  // Parse h2 and h3 headings inside the article container whenever contentKey changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rafId = window.requestAnimationFrame(() => {
      const elements = Array.from(container.querySelectorAll<HTMLHeadingElement>('h2, h3')).filter(
        (el) => !el.hasAttribute('data-toc-ignore'),
      );

      const usedIds = new Map<string, number>();
      const parsed: TocHeading[] = [];

      for (const el of elements) {
        const rawText = (el.dataset.tocLabel ?? el.textContent ?? '').trim();
        if (!rawText) continue;

        let id = el.id?.trim();
        if (!id) {
          const base = slugifyHeading(rawText) || 'section';
          const count = usedIds.get(base) ?? 0;
          usedIds.set(base, count + 1);
          id = count === 0 ? base : `${base}-${count + 1}`;
          el.id = id;
        } else {
          usedIds.set(id, (usedIds.get(id) ?? 0) + 1);
        }

        if (!el.classList.contains('scroll-mt-24')) {
          el.classList.add('scroll-mt-24');
        }

        const level: 2 | 3 = el.tagName === 'H3' ? 3 : 2;
        parsed.push({ id, text: rawText, level });
      }

      setHeadings(parsed);
      setMobileOpen(false);

      // Respect deep-linked hash on initial load, otherwise default to first heading
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && parsed.some((item) => item.id === hashId)) {
        setActiveId(hashId);
        const target = document.getElementById(hashId);
        if (target) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      } else {
        setActiveId(parsed[0]?.id ?? '');
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [containerRef, contentKey]);

  // Scroll-spy + article reading progress tracker
  useEffect(() => {
    if (headings.length === 0) return;

    let ticking = false;

    const updateScrollState = () => {
      ticking = false;
      const container = containerRef.current;
      if (!container) return;

      // Determine active heading based on viewport offset beneath sticky header
      const activationOffset = 132;
      let currentId = headings[0].id;

      for (let i = 0; i < headings.length; i += 1) {
        const el = document.getElementById(headings[i].id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= activationOffset) {
          currentId = headings[i].id;
        } else {
          break;
        }
      }

      // If reader has scrolled to the bottom of the page, highlight the final heading
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        currentId = headings[headings.length - 1].id;
      }

      setActiveId(currentId);

      // Calculate reading progress across the article container
      const rect = container.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight * 0.55);
      const scrolled = Math.max(0, -rect.top + 100);
      const pct = Math.max(0, Math.min(100, Math.round((scrolled / totalScrollable) * 100)));
      setReadProgress(pct);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };

    const initialRaf = window.requestAnimationFrame(updateScrollState);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [containerRef, headings]);

  const handleAnchorClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;

      setActiveId(id);
      setMobileOpen(false);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });

      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }
    },
    [],
  );

  const handleScrollToTop = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  if (headings.length === 0) {
    return null;
  }

  const activeHeading = headings.find((h) => h.id === activeId) ?? headings[0];

  const renderHeadingList = () => (
    <ol className="relative space-y-0.5 border-l border-[#e5e5e0]">
      {headings.map((item) => {
        const isActive = item.id === activeId;
        const isSub = item.level === 3;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleAnchorClick(e, item.id)}
              aria-current={isActive ? 'location' : undefined}
              title={item.text}
              className={`-ml-px block border-l-2 py-1.5 leading-snug transition-colors duration-150 ${
                isSub ? 'pl-5 text-xs' : 'pl-3.5 text-[13px]'
              } ${
                isActive
                  ? 'border-lapis font-medium text-lapis'
                  : isSub
                    ? 'border-transparent text-ink-muted hover:border-hairline-strong hover:text-ink'
                    : 'border-transparent font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink'
              }`}
            >
              <span className={isSub ? 'line-clamp-2' : 'block'}>{item.text}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Mobile & Tablet Compact Collapsible Floating Bar (< lg) */}
      <div className="mb-8 lg:hidden">
        <div className="rounded-xl border border-[#e5e5e0] bg-[#faf9f6] shadow-xs">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-essay-toc"
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <List className="h-4 w-4 shrink-0 text-lapis" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  On This Page · {readProgress}%
                </p>
                <p className="truncate text-xs font-medium text-ink">{activeHeading?.text}</p>
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ${
                mobileOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileOpen && (
            <nav
              id="mobile-essay-toc"
              aria-label="Table of contents"
              className="border-t border-[#e5e5e0] px-4 py-3.5"
            >
              {renderHeadingList()}
            </nav>
          )}
        </div>
      </div>

      {/* Desktop Floating Sticky Sidebar (>= lg) */}
      <aside
        aria-label="Article navigation"
        className="hidden lg:block lg:sticky lg:top-24 lg:self-start"
      >
        <nav
          aria-label="Table of contents"
          className="rounded-xl border border-[#e5e5e0] bg-[#faf9f6]/95 p-5 shadow-xs backdrop-blur-sm"
        >
          {/* Header & Reading Progress */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              <List className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
              <span>Contents</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
              {readProgress}%
            </span>
          </div>

          {/* Hairline Progress Track */}
          <div
            aria-hidden="true"
            className="mt-2.5 mb-4 h-px w-full overflow-hidden bg-[#e5e5e0]"
          >
            <div
              className="h-full bg-lapis transition-[width] duration-150"
              style={{ width: `${readProgress}%` }}
            />
          </div>

          {/* Scrollable Anchor List */}
          <div className="max-h-[calc(100svh-14.5rem)] overflow-y-auto pr-1">
            {renderHeadingList()}
          </div>

          {/* Quiet Return-to-Top Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-[#e5e5e0] pt-3 text-[11px] text-ink-muted">
            <span className="font-mono tabular-nums">{headings.length} sections</span>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1 font-medium text-ink-secondary transition-colors hover:text-lapis"
            >
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
