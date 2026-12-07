import { Menu, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLearning } from '../../context/LearningContext';
import { useTheme } from '../../context/ThemeContext';
import { findRouteMeta } from '../../data/navigation';
import { STUDENT_PROFILE } from '../../data/overviewData';

/**
 * Modern floating top header with section tabs, Light/Dark switch, and high-contrast CTA.
 */
export function TopBar({ onOpenMobileNav }) {
  const { pathname } = useLocation();
  const routeMeta = findRouteMeta(pathname);
  const { selectedCareer } = useLearning();
  const { theme, setTheme } = useTheme();

  const isAcademic = routeMeta.section === 'Academic Learning';
  const isSkills = routeMeta.section === 'Skill Development';
  const isWellbeing = routeMeta.section === 'Student Well-being & Mental Wellness';

  return (
    <header className="sticky top-0 z-30 px-4 sm:px-6 lg:px-8 pt-3">
      <div className="max-w-[1380px] mx-auto h-14 px-4 sm:px-5 rounded-2xl bg-shell/90 backdrop-blur-md border border-border-subtle shadow-card flex items-center justify-between gap-4">
        {/* Left: Mobile Drawer Trigger + Section Tabs (Reference 1 style) */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-xl text-text-secondary hover:bg-surface-subtle hover:text-text-primary transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          <nav aria-label="Workspace Sections" className="hidden md:flex items-center gap-3.5 xl:gap-5 shrink-0">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-1 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-accent-primary text-text-primary'
                    : 'border-transparent text-text-muted hover:text-text-primary'
                }`
              }
            >
              Dashboard
            </NavLink>
            <Link
              to="/tutor"
              className={`py-1 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                isAcademic
                  ? 'border-accent-primary text-text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              Academic Learning
            </Link>
            <Link
              to="/careers"
              className={`py-1 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                isSkills
                  ? 'border-accent-primary text-text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              Skill Development
            </Link>
            <Link
              to="/mind-dump"
              className={`py-1 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                isWellbeing
                  ? 'border-accent-primary text-text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              Well-being
            </Link>
          </nav>

          <div className="flex items-center gap-2 text-xs min-w-0 md:hidden">
            <span className="font-display text-sm font-bold text-text-primary truncate">
              {routeMeta.label}
            </span>
          </div>
        </div>

        {/* Right: Active Target Context, Light/Dark Pill Switch, Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden 2xl:inline-flex items-center px-3 py-1.5 rounded-full bg-surface-subtle border border-border-subtle text-[11px] font-semibold text-text-secondary tabular-nums">
            {STUDENT_PROFILE.semester} • {selectedCareer?.title || STUDENT_PROFILE.targetRole}
          </span>

          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex items-center p-0.5 rounded-full bg-surface-subtle border border-border-subtle"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-accent-primary text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Sun className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">Light</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-accent-primary text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Moon className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">Dark</span>
            </button>
          </div>

          <Link
            to="/quiz"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink-bg text-ink-text hover:bg-ink-hover text-xs font-semibold transition-colors"
          >
            <span>Quick Quiz</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
