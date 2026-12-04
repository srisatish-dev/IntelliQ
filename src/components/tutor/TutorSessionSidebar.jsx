import { MessageSquare, Plus } from 'lucide-react';
import { Button, Card } from '../ui';

/**
 * Left session list displaying ongoing and past conversations in the current session.
 */
export function TutorSessionSidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewConversation,
  disabled = false,
}) {
  return (
    <Card className="lg:col-span-3 flex flex-col gap-4 p-4 h-full">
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
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Conversation History
          </span>
          <span className="text-[11px] font-mono text-text-muted tabular-nums">
            {sessions.length}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 overflow-y-auto pr-0.5">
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
                className={`w-full text-left p-3 rounded-lg border transition-colors duration-150 flex flex-col gap-1 cursor-pointer disabled:opacity-60 ${
                  isActive
                    ? 'bg-accent-tint border-accent-primary/35 text-text-primary'
                    : 'bg-surface-subtle border-border-subtle text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold truncate ${
                      isActive ? 'text-accent-tint-text' : 'text-text-primary'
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
    </Card>
  );
}
