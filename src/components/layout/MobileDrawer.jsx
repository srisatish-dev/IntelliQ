import { useEffect } from 'react';
import { X, GraduationCap } from 'lucide-react';
import { SidebarNav } from './SidebarNav';
import { STUDENT_PROFILE } from '../../data/overviewData';

/**
 * Slide-over navigation drawer for tablet and mobile viewports.
 */
export function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[1px]" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-72 max-w-[85vw] h-full bg-shell border-r border-border-subtle flex flex-col justify-between">
        <div className="flex flex-col flex-1 min-h-0">
          <div className="h-15 px-4 border-b border-border-subtle flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-2xl iq-card-gradient text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-display text-sm font-bold text-text-primary">
                IntelliQ
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-1.5 rounded-xl text-text-secondary hover:bg-surface-hover hover:text-text-primary cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">
            <SidebarNav collapsed={false} onNavigate={onClose} />
          </div>
        </div>

        <div className="p-3 border-t border-border-subtle shrink-0">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-subtle border border-border-subtle">
            <div className="w-8 h-8 rounded-full bg-accent-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
              {STUDENT_PROFILE.initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-text-primary truncate">
                {STUDENT_PROFILE.name}
              </span>
              <span className="text-[11px] text-text-secondary truncate">
                {STUDENT_PROFILE.program}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
