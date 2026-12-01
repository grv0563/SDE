import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types/discourse';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const PRIMARY_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'sde-what', label: 'SDE: What' },
  { id: 'disruption-patterns', label: 'AI Disruption Patterns' },
  { id: 'grand-convergence', label: 'Grand Convergence' },
  { id: 'theory', label: 'Theory' },
  { id: 'reliability-index', label: 'AI Reliability Index' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif text-lg font-medium tracking-tight text-ink transition-colors duration-150 hover:text-lapis whitespace-nowrap shrink-0 sm:text-xl"
          aria-current={activePage === 'home' ? 'page' : undefined}
        >
          Self Driving Economy
        </a>

        {/* Desktop Right-Top Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`/${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-lapis'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity duration-150 ${
                    isActive ? 'bg-lapis opacity-100' : 'bg-ink opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Top-Down Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-top-down-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors duration-150 hover:bg-surface-subtle lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Top-Down Navigation Menu */}
      {mobileOpen && (
        <nav
          id="mobile-top-down-nav"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 pb-5 pt-2 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-hairline">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'home')}
                aria-current={activePage === 'home' ? 'page' : undefined}
                className={`flex min-h-12 items-center justify-between py-2.5 text-base font-medium transition-colors ${
                  activePage === 'home' ? 'text-lapis' : 'text-ink hover:text-lapis'
                }`}
              >
                <span>Home</span>
                {activePage === 'home' && (
                  <span className="font-mono text-xs text-lapis">Current</span>
                )}
              </a>
            </li>
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-12 items-center justify-between py-2.5 text-base font-medium transition-colors ${
                      isActive ? 'text-lapis' : 'text-ink hover:text-lapis'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-xs text-lapis">Current</span>
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/about"
                onClick={(e) => handleLinkClick(e, 'about')}
                aria-current={activePage === 'about' ? 'page' : undefined}
                className={`flex min-h-12 items-center justify-between py-2.5 text-base font-medium transition-colors ${
                  activePage === 'about' ? 'text-lapis' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span>About</span>
                {activePage === 'about' && (
                  <span className="font-mono text-xs text-lapis">Current</span>
                )}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
