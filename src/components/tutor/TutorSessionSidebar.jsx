import { MessageSquare, Plus } from 'lucide-react';
import { Button } from '../ui';

/**
 * Integrated conversation session rail for the AI Personal Tutor studio.
 */
export function TutorSessionSidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewConversation,
  disabled = false,
}) {
  return (
    <aside className="lg:w-[260px] shrink-0 bg-surface-subtle/70 border-b lg:border-b-0 lg:border-r border-border-subtle p-4 flex flex-col gap-4">
      <Button
        variant="primary"
        onClick={onNewConversation}
        disabled={disabled}
        className="w-full"
      >
        <Plus className="w-4 h-4" aria-hidden="true" />
        <span>New Conversation</span>
      </Button>

      <div className="flex flex-col gap-2 min-h-0 flex-1">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Conversation History
          </span>
          <span className="text-[11px] font-mono text-text-muted tabular-nums">
            {sessions.length}
          </span>
        </div>

        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto pb-1 lg:pb-0">
          {sessions.map((session) => {
            const isActive = session.id === activeSessionId;
            const messageCount = session.messages.length;
            return (
              <button
                key={session.id}
                type="button"
                onClick={() => onSelectSession(session.id)}
                disabled={disabled}
                aria-current={isActive ? 'true' : undefined}
                className={`min-w-[190px] lg:min-w-0 w-full text-left p-3 rounded-2xl border transition-all duration-150 flex flex-col gap-1 cursor-pointer disabled:opacity-60 ${
                  isActive
                    ? 'bg-surface border-accent-primary/50 shadow-card text-text-primary'
                    : 'bg-transparent border-transparent text-text-secondary hover:bg-surface/70 hover:text-text-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold truncate ${
                      isActive ? 'text-accent-text' : 'text-text-primary'
                    }`}
                  >
                    {session.title}
                  </span>
                  <MessageSquare
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-accent-text' : 'text-text-muted'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-text-muted">
                  <span className="truncate">
                    {session.subject || 'Any Subject'}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {messageCount > 0 ? `${messageCount} msgs` : session.updatedAt}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
