import { PanelLeftClose, PanelLeftOpen, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SidebarNav } from './SidebarNav';
import { STUDENT_PROFILE } from '../../data/overviewData';

/**
 * Persistent collapsible desktop sidebar.
 */
export function Sidebar({ collapsed, onToggleCollapse, onExpand }) {
  return (
    <aside
      aria-label="Sidebar"
      className={`hidden lg:flex flex-col justify-between shrink-0 bg-shell border-r border-border-subtle sticky top-0 h-screen transition-[width] duration-150 ${
        collapsed ? 'w-[72px]' : 'w-[272px]'
      }`}
    >
      {/* Top Brand + Navigation */}
      <div className="flex flex-col flex-1 min-h-0">
        <div
          className={`h-14 px-3.5 border-b border-border-subtle flex items-center shrink-0 ${
            collapsed ? 'justify-center' : 'justify-between gap-2'
          }`}
        >
          {!collapsed ? (
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-md bg-accent-primary text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-sm font-bold tracking-tight text-text-primary leading-none">
                  IntelliQ
                </span>
                <span className="text-[11px] text-text-muted mt-0.5 truncate">
                  Learning Platform
                </span>
              </div>
            </Link>
          ) : null}

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-md text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <SidebarNav collapsed={collapsed} onExpandSidebar={onExpand} />
        </div>
      </div>

      {/* Student Profile Footer */}
      <div className="p-3 border-t border-border-subtle shrink-0">
        <div
          className={`flex items-center gap-2.5 p-2 rounded-lg bg-surface-subtle border border-border-subtle ${
            collapsed ? 'justify-center' : ''
          }`}
          title={`${STUDENT_PROFILE.name} — ${STUDENT_PROFILE.program}`}
        >
          <div className="w-8 h-8 rounded-full bg-accent-tint border border-accent-primary/30 text-accent-tint-text text-xs font-semibold flex items-center justify-center shrink-0">
            {STUDENT_PROFILE.initials}
          </div>
          {!collapsed ? (
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-text-primary truncate">
                {STUDENT_PROFILE.name}
              </span>
              <span className="text-[11px] text-text-secondary truncate">
                {STUDENT_PROFILE.program}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
