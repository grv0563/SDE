import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  NAV_PILLARS,
  isPathWithinPillar,
  normalizePath,
  type RouteNavItem,
} from '../routes/manifest';

export function Header() {
  const { pathname } = useLocation();
  const normPath = normalizePath(pathname);

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    'disruption-convergence': false,
    'future-progress': false,
    'growth-vs-progress': false,
  });

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 140);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownId(null);
        setMobileOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      clearCloseTimer();
    };
  }, []);

  const closeAllMenus = () => {
    clearCloseTimer();
    setOpenDropdownId(null);
    setMobileOpen(false);
  };

  const toggleMobileAccordion = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderDesktopDropdown = (item: RouteNavItem) => {
    const isOpen = openDropdownId === item.id;
    const isActive = isPathWithinPillar(normPath, item.path);

    return (
      <div
        key={item.id}
        className="relative"
        onMouseEnter={() => {
          clearCloseTimer();
          setOpenDropdownId(item.id);
        }}
        onMouseLeave={scheduleCloseDropdown}
      >
        <div className="inline-flex items-center gap-0.5">
          <Link
            to={item.path}
            onClick={closeAllMenus}
            aria-current={normPath === item.path ? 'page' : undefined}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 xl:text-sm ${
              isActive ? 'text-lapis' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {item.navLabel}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity duration-150 ${
                isActive ? 'bg-lapis opacity-100' : 'bg-ink opacity-0'
              }`}
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpenDropdownId((prev) => (prev === item.id ? null : item.id))}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            aria-label={`Toggle ${item.navLabel} submenu`}
            className={`inline-flex h-6 w-5 items-center justify-center rounded transition-colors ${
              isActive || isOpen ? 'text-lapis' : 'text-ink-muted hover:text-ink'
            }`}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Structured Flyout Panel */}
        {isOpen && item.children && (
          <div
            role="menu"
            aria-label={`${item.navLabel} pages`}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleCloseDropdown}
            className={`absolute top-full z-50 mt-2.5 rounded-lg border border-[#e5e5e0] bg-[#faf9f6] p-3.5 shadow-sm ${
              item.id === 'future-progress' ? 'right-0 w-[340px]' : 'left-0 w-[310px]'
            }`}
          >
            {/* Overview Header Link */}
            <div className="border-b border-[#e5e5e0] pb-2.5">
              <Link
                to={item.path}
                role="menuitem"
                onClick={closeAllMenus}
                className="group block rounded-md px-2 py-1.5 transition-colors hover:bg-surface"
              >
                <span
                  className={`block font-serif text-sm font-medium ${
                    normPath === item.path ? 'text-lapis' : 'text-ink group-hover:text-lapis'
                  }`}
                >
                  {item.title} Overview
                </span>
                {item.shortDescription && (
                  <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                    {item.shortDescription}
                  </span>
                )}
              </Link>
            </div>

            {/* Nested Children (2nd & 3rd Level) */}
            <ul className="mt-2.5 space-y-1">
              {item.children.map((child) => {
                const childActive = isPathWithinPillar(normPath, child.path);
                const childExact = normPath === child.path;

                return (
                  <li key={child.id}>
                    <Link
                      to={child.path}
                      role="menuitem"
                      onClick={closeAllMenus}
                      aria-current={childExact ? 'page' : undefined}
                      className={`block rounded-md px-2 py-1.5 transition-colors ${
                        childExact
                          ? 'bg-lapis-soft/55 text-lapis'
                          : 'text-ink hover:bg-surface hover:text-lapis'
                      }`}
                    >
                      <span
                        className={`block text-[13px] font-medium leading-snug ${
                          childActive ? 'text-lapis' : ''
                        }`}
                      >
                        {child.navLabel}
                      </span>
                      {child.shortDescription && !child.children && (
                        <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                          {child.shortDescription}
                        </span>
                      )}
                    </Link>

                    {/* 3rd-level indented philosophical sub-questions beneath Growth vs Progress */}
                    {child.children && child.children.length > 0 && (
                      <ul className="ml-3 mt-1 space-y-0.5 border-l border-[#e5e5e0] pl-3">
                        {child.children.map((grandChild) => {
                          const grandActive = normPath === grandChild.path;
                          return (
                            <li key={grandChild.id}>
                              <Link
                                to={grandChild.path}
                                role="menuitem"
                                onClick={closeAllMenus}
                                aria-current={grandActive ? 'page' : undefined}
                                className={`block rounded-md px-2 py-1.5 text-xs leading-snug transition-colors ${
                                  grandActive
                                    ? 'bg-lapis-soft/60 font-medium text-lapis'
                                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                                }`}
                              >
                                {grandChild.navLabel}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-16 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={closeAllMenus}
          className="font-serif text-lg font-medium tracking-tight text-ink transition-colors duration-150 hover:text-lapis whitespace-nowrap shrink-0 sm:text-xl"
        >
          Self Driving Economy
        </Link>

        {/* Desktop 7-Pillar Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_PILLARS.map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.id}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[#e5e5e0] bg-surface px-2.5 py-1 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-lapis hover:text-lapis whitespace-nowrap shrink-0 xl:text-sm"
                >
                  <span>{item.navLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
                </a>
              );
            }

            if (item.children && item.children.length > 0) {
              return renderDesktopDropdown(item);
            }

            const isActive = isPathWithinPillar(normPath, item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={closeAllMenus}
                aria-current={normPath === item.path ? 'page' : undefined}
                className={`relative py-1 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 xl:text-sm ${
                  isActive ? 'text-lapis' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.navLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity duration-150 ${
                    isActive ? 'bg-lapis opacity-100' : 'bg-ink opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-accordion-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors duration-150 hover:bg-surface-subtle lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nested Accordion Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-accordion-nav"
          aria-label="Mobile navigation"
          className="max-h-[calc(100svh-3.5rem)] overflow-y-auto border-t border-hairline bg-[#faf9f6] px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#e5e5e0]">
            {NAV_PILLARS.map((item) => {
              if (item.external) {
                return (
                  <li key={item.id} className="py-2">
                    <a
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeAllMenus}
                      className="flex min-h-11 items-center justify-between rounded-lg border border-[#e5e5e0] bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-lapis hover:text-lapis"
                    >
                      <span>{item.navLabel}</span>
                      <ArrowUpRight className="h-4 w-4 text-lapis" aria-hidden="true" />
                    </a>
                  </li>
                );
              }

              const isActive = isPathWithinPillar(normPath, item.path);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = Boolean(mobileExpanded[item.id]);

              if (!hasChildren) {
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      onClick={closeAllMenus}
                      aria-current={normPath === item.path ? 'page' : undefined}
                      className={`flex min-h-12 items-center justify-between py-2.5 text-base font-medium transition-colors ${
                        isActive ? 'text-lapis' : 'text-ink hover:text-lapis'
                      }`}
                    >
                      <span>{item.navLabel}</span>
                      {normPath === item.path && (
                        <span className="font-mono text-[11px] text-lapis">Current</span>
                      )}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.id} className="py-1">
                  <div className="flex min-h-11 items-center justify-between gap-2">
                    <Link
                      to={item.path}
                      onClick={closeAllMenus}
                      aria-current={normPath === item.path ? 'page' : undefined}
                      className={`flex-1 py-2 text-base font-medium transition-colors ${
                        isActive ? 'text-lapis' : 'text-ink hover:text-lapis'
                      }`}
                    >
                      {item.navLabel}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleMobileAccordion(item.id)}
                      aria-expanded={isExpanded}
                      aria-label={`Expand ${item.navLabel} sub-pages`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-secondary hover:bg-surface hover:text-ink"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isExpanded && item.children && (
                    <ul className="mb-2 ml-2 space-y-1 border-l border-[#e5e5e0] pl-3.5">
                      {item.children.map((child) => {
                        const childHasKids = Boolean(child.children && child.children.length > 0);
                        const childExpanded = Boolean(mobileExpanded[child.id]);
                        const childActive = isPathWithinPillar(normPath, child.path);

                        return (
                          <li key={child.id}>
                            <div className="flex items-center justify-between gap-2">
                              <Link
                                to={child.path}
                                onClick={closeAllMenus}
                                aria-current={normPath === child.path ? 'page' : undefined}
                                className={`flex-1 py-2 text-sm font-medium transition-colors ${
                                  childActive ? 'text-lapis' : 'text-ink-secondary hover:text-ink'
                                }`}
                              >
                                {child.navLabel}
                              </Link>
                              {childHasKids && (
                                <button
                                  type="button"
                                  onClick={() => toggleMobileAccordion(child.id)}
                                  aria-expanded={childExpanded}
                                  aria-label={`Expand ${child.navLabel} sub-questions`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-surface hover:text-ink"
                                >
                                  <ChevronDown
                                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                      childExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              )}
                            </div>

                            {childHasKids && childExpanded && child.children && (
                              <ul className="mb-1.5 ml-2 space-y-0.5 border-l border-[#e5e5e0] pl-3">
                                {child.children.map((grandChild) => {
                                  const grandActive = normPath === grandChild.path;
                                  return (
                                    <li key={grandChild.id}>
                                      <Link
                                        to={grandChild.path}
                                        onClick={closeAllMenus}
                                        aria-current={grandActive ? 'page' : undefined}
                                        className={`block py-1.5 text-xs transition-colors ${
                                          grandActive
                                            ? 'font-medium text-lapis'
                                            : 'text-ink-secondary hover:text-ink'
                                        }`}
                                      >
                                        {grandChild.navLabel}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
