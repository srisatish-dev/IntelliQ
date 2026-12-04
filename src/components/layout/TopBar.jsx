import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { findRouteMeta } from '../../data/navigation';
import { STUDENT_PROFILE } from '../../data/overviewData';

/**
 * Compact sticky top header displaying active route context and mobile drawer toggle.
 */
export function TopBar({ onOpenMobileNav }) {
  const { pathname } = useLocation();
  const routeMeta = findRouteMeta(pathname);

  return (
    <header className="h-14 bg-shell/95 backdrop-blur-xs border-b border-border-subtle px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden p-1.5 rounded-md text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs min-w-0">
          <span className="text-text-muted hidden sm:inline shrink-0">
            {routeMeta.section}
          </span>
          <span className="text-border-strong hidden sm:inline shrink-0">/</span>
          {routeMeta.groupLabel ? (
            <>
              <span className="text-text-secondary hidden md:inline shrink-0">
                {routeMeta.groupLabel}
              </span>
              <span className="text-border-strong hidden md:inline shrink-0">/</span>
            </>
          ) : null}
          <span className="text-sm font-semibold text-text-primary truncate">
            {routeMeta.label}
          </span>
        </nav>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md bg-surface border border-border-subtle text-xs text-text-secondary tabular-nums">
          {STUDENT_PROFILE.semester} • Target: {STUDENT_PROFILE.targetRole}
        </span>
      </div>
    </header>
  );
}
