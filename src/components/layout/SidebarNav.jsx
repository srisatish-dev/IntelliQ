import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { NAVIGATION_SECTIONS, OVERVIEW_ROUTE } from '../../data/navigation';

function getInitialExpandedGroups(pathname) {
  const initial = {
    'learn-understand': true,
    'practice-solve': true,
    'learning-intelligence': true,
    'career-discovery': true,
    'skill-assessment': true,
    'learning-path': true,
  };

  for (const section of NAVIGATION_SECTIONS) {
    for (const group of section.groups) {
      if (group.items.some((item) => item.path === pathname)) {
        initial[group.id] = true;
      }
    }
  }
  return initial;
}

/**
 * Shared expandable navigation tree rendered in both the desktop sidebar and mobile drawer.
 */
export function SidebarNav({ collapsed = false, onExpandSidebar, onNavigate }) {
  const { pathname } = useLocation();
  const [expandedGroups, setExpandedGroups] = useState(() =>
    getInitialExpandedGroups(pathname)
  );

  // Ensure the group containing the active route opens automatically on navigation.
  useEffect(() => {
    for (const section of NAVIGATION_SECTIONS) {
      for (const group of section.groups) {
        if (group.items.some((item) => item.path === pathname)) {
          setExpandedGroups((prev) =>
            prev[group.id] ? prev : { ...prev, [group.id]: true }
          );
        }
      }
    }
  }, [pathname]);

  const toggleGroup = (groupId) => {
    if (collapsed) {
      onExpandSidebar?.();
      setExpandedGroups((prev) => ({ ...prev, [groupId]: true }));
      return;
    }
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const OverviewIcon = OVERVIEW_ROUTE.icon;

  return (
    <nav aria-label="Primary Navigation" className="flex flex-col gap-5">
      {/* Overview */}
      <div className="flex flex-col gap-1">
        {!collapsed ? (
          <span className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Workspace
          </span>
        ) : null}
        <NavLink
          to={OVERVIEW_ROUTE.path}
          end
          onClick={onNavigate}
          title={OVERVIEW_ROUTE.label}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 border ${
              isActive
                ? 'bg-accent-tint text-accent-tint-text border-accent-primary/30'
                : 'text-text-secondary border-transparent hover:bg-surface-hover hover:text-text-primary'
            } ${collapsed ? 'justify-center px-2' : ''}`
          }
        >
          <OverviewIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          {!collapsed ? <span>{OVERVIEW_ROUTE.label}</span> : null}
        </NavLink>
      </div>

      {/* Academic Learning & Skill Development Sections */}
      {NAVIGATION_SECTIONS.map((section) => (
        <div key={section.id} className="flex flex-col gap-1.5">
          {!collapsed ? (
            <span className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              {section.title}
            </span>
          ) : (
            <div className="mx-2 border-t border-border-subtle my-0.5" />
          )}

          <div className="flex flex-col gap-1">
            {section.groups.map((group) => {
              const GroupIcon = group.icon;
              const isExpanded = Boolean(expandedGroups[group.id]);
              const hasActiveChild = group.items.some((item) => item.path === pathname);

              return (
                <div key={group.id} className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={!collapsed && isExpanded}
                    title={group.label}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors duration-150 cursor-pointer ${
                      hasActiveChild
                        ? 'text-text-primary bg-surface-subtle'
                        : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                    } ${collapsed ? 'justify-center px-2' : ''}`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <GroupIcon
                        className={`w-4 h-4 shrink-0 ${
                          hasActiveChild ? 'text-accent-text' : 'text-text-muted'
                        }`}
                        aria-hidden="true"
                      />
                      {!collapsed ? (
                        <span className="truncate">{group.label}</span>
                      ) : null}
                    </span>

                    {!collapsed ? (
                      isExpanded ? (
                        <ChevronDown
                          className="w-3.5 h-3.5 text-text-muted shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronRight
                          className="w-3.5 h-3.5 text-text-muted shrink-0"
                          aria-hidden="true"
                        />
                      )
                    ) : null}
                  </button>

                  {!collapsed && isExpanded ? (
                    <div className="flex flex-col gap-0.5 pl-4 ml-2.5 border-l border-border-subtle/80 mt-0.5 mb-1">
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <NavLink
                            key={item.id}
                            to={item.path}
                            onClick={onNavigate}
                            title={item.label}
                            className={({ isActive }) =>
                              `flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors duration-150 border ${
                                isActive
                                  ? 'bg-accent-tint text-accent-tint-text font-medium border-accent-primary/30'
                                  : 'text-text-secondary border-transparent hover:bg-surface-hover hover:text-text-primary'
                              }`
                            }
                          >
                            <ItemIcon className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
                            <span className="truncate">{item.label}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
