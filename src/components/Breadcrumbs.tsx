import { Link, useLocation } from 'react-router-dom';
import { getBreadcrumbs } from '../routes/manifest';

interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({ className = '' }: BreadcrumbsProps) {
  const { pathname } = useLocation();
  const crumbs = getBreadcrumbs(pathname);

  if (crumbs.length <= 1) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-muted ${className}`}
    >
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        return (
          <span key={crumb.path} className="inline-flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-hairline-strong">
                /
              </span>
            )}
            {isLast ? (
              <span aria-current="page" className="font-medium text-ink">
                {crumb.breadcrumbLabel}
              </span>
            ) : (
              <Link
                to={crumb.path}
                className="transition-colors duration-150 hover:text-lapis"
              >
                {crumb.breadcrumbLabel}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
