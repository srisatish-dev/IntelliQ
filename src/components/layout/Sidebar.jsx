import {
  PanelLeftClose,
  PanelLeftOpen,
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Compass,
  MessageSquare,
  FileText,
  Network,
  CheckSquare,
  Sigma,
  BarChart3,
  Map,
  Heart,
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SidebarNav } from './SidebarNav';
import { STUDENT_PROFILE } from '../../data/overviewData';

const DOCK_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, match: (p) => p === '/' },
  {
    label: 'AI Personal Tutor',
    to: '/tutor',
    icon: MessageSquare,
    match: (p) => p === '/tutor',
  },
  {
    label: 'Study Material',
    to: '/materials',
    icon: FileText,
    match: (p) => p === '/materials',
  },
  {
    label: 'Concept Map',
    to: '/concepts',
    icon: Network,
    match: (p) => p === '/concepts',
  },
  {
    label: 'Quiz & Evaluator',
    to: '/quiz',
    icon: CheckSquare,
    match: (p) => p === '/quiz',
  },
  {
    label: 'Formula Solver',
    to: '/formula-solver',
    icon: Sigma,
    match: (p) => p === '/formula-solver',
  },
  {
    label: 'Analytics',
    to: '/analytics',
    icon: BarChart3,
    match: (p) => p === '/analytics' || p === '/adaptive',
  },
  {
    label: 'Career & Skills',
    to: '/careers',
    icon: Compass,
    match: (p) => p === '/careers' || p === '/skill-gaps',
  },
  {
    label: 'Personalized Roadmap',
    to: '/roadmap',
    icon: Map,
    match: (p) => p === '/roadmap',
  },
  {
    label: 'Well-being & Wellness',
    to: '/mind-dump',
    icon: Heart,
    match: (p) =>
      p === '/mind-dump' || p === '/study-companion' || p === '/stress-relief',
  },
];

/**
 * Dual-tier modern SaaS sidebar:
 * 1) Signature floating violet icon dock (Reference 1 visual anchor).
 * 2) Collapsible contextual navigation drawer with expandable module categories.
 */
export function Sidebar({ collapsed, onToggleCollapse, onExpand }) {
  const { pathname } = useLocation();

  return (
    <aside
      aria-label="Sidebar"
      className="hidden lg:flex shrink-0 sticky top-0 h-screen p-3 pr-0 gap-2.5 select-none"
    >
      {/* 1. Signature Floating Violet Brand Dock */}
      <div className="w-[62px] rounded-[24px] iq-dock-gradient text-white flex flex-col items-center justify-between py-4 shrink-0">
        <div className="flex flex-col items-center gap-3 w-full">
          <Link
            to="/"
            title="IntelliQ"
            className="w-10 h-10 rounded-2xl bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </Link>

          <div className="w-6 border-t border-white/20 my-1" />

          <div className="flex flex-col items-center gap-1.5 w-full px-2">
            {DOCK_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.match(pathname);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={item.label}
                  aria-label={item.label}
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-150 ${
                    active
                      ? 'bg-white text-[#5345E8] shadow-sm scale-[1.03]'
                      : 'text-white/75 hover:text-white hover:bg-white/15'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </NavLink>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-10 h-10 rounded-2xl bg-white/12 hover:bg-white/22 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* 2. Collapsible Navigation Tree Panel */}
      {!collapsed ? (
        <div className="w-[238px] rounded-[24px] bg-shell border border-border-subtle shadow-card flex flex-col justify-between overflow-hidden">
          <div className="flex flex-col flex-1 min-h-0">
            <div className="h-14 px-4 border-b border-border-subtle flex items-center justify-between gap-2 shrink-0">
              <div className="flex flex-col">
                <span className="font-display text-sm font-extrabold tracking-tight text-text-primary leading-none">
                  IntelliQ
                </span>
                <span className="text-[11px] font-medium text-text-muted mt-0.5">
                  AI Learning Platform
                </span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-tint text-accent-tint-text text-[10px] font-bold">
                <BookOpen className="w-2.5 h-2.5" aria-hidden="true" />
                v1.0
              </span>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3.5">
              <SidebarNav collapsed={false} onExpandSidebar={onExpand} />
            </div>
          </div>

          <div className="p-3 border-t border-border-subtle shrink-0">
            <div className="flex items-center gap-2.5 p-2 rounded-2xl bg-surface-subtle border border-border-subtle">
              <div className="w-8 h-8 rounded-xl bg-accent-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                {STUDENT_PROFILE.initials}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-text-primary truncate">
                  {STUDENT_PROFILE.name}
                </span>
                <span className="text-[11px] text-text-muted truncate">
                  {STUDENT_PROFILE.program}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
