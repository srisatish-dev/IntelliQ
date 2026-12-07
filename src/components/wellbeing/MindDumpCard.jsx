import {
  CheckCircle2,
  Circle,
  Clock,
  GripVertical,
  Pencil,
  Trash2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { Badge } from '../ui';

const PRIORITY_TONE = {
  High: 'danger',
  Medium: 'warning',
  Low: 'neutral',
};

const CATEGORY_TONE = {
  Thought: 'accent',
  Task: 'success',
  Idea: 'warning',
  Reminder: 'neutral',
};

/**
 * Draggable Mind Dump note/task card with inline prioritization, lane movement, edit, and delete controls.
 */
export function MindDumpCard({
  item,
  isDragging,
  onDragStart,
  onDragEnd,
  onDropOnCard,
  onToggleComplete,
  onMoveToLater,
  onMoveToPending,
  onCyclePriority,
  onEdit,
  onDelete,
}) {
  const isCompleted = item.lane === 'completed';

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart?.(e, item.id)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onDropOnCard?.(e, item.lane, item.id);
      }}
      aria-label={item.title}
      className={`group rounded-2xl bg-surface border p-3.5 flex flex-col gap-2.5 transition-all cursor-grab active:cursor-grabbing ${
        isDragging
          ? 'opacity-45 border-accent-primary shadow-popover scale-[0.98]'
          : 'border-border-subtle hover:border-border-strong shadow-xs'
      }`}
    >
      {/* Top Bar: Complete Toggle + Category + Priority + Actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
          <GripVertical
            className="w-3.5 h-3.5 text-text-muted shrink-0 opacity-70 group-hover:opacity-100"
            aria-hidden="true"
          />
          <Badge tone={CATEGORY_TONE[item.category] || 'neutral'}>
            {item.category}
          </Badge>
          <button
            type="button"
            onClick={() => onCyclePriority?.(item)}
            title="Click to cycle priority (High / Medium / Low)"
            className="cursor-pointer"
          >
            <Badge tone={PRIORITY_TONE[item.priority] || 'neutral'}>
              {item.priority}
            </Badge>
          </button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit?.(item)}
            aria-label={`Edit ${item.title}`}
            title="Edit item"
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(item.id)}
            aria-label={`Delete ${item.title}`}
            title="Delete item"
            className="p-1.5 rounded-lg text-text-muted hover:text-status-danger-text hover:bg-status-danger-bg/50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-start gap-2.5">
        <button
          type="button"
          onClick={() => onToggleComplete?.(item)}
          aria-label={isCompleted ? `Reopen ${item.title}` : `Complete ${item.title}`}
          className="mt-0.5 text-text-muted hover:text-accent-text transition-colors shrink-0 cursor-pointer"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-4 h-4 text-status-success" aria-hidden="true" />
          ) : (
            <Circle className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-sm font-semibold leading-snug ${
              isCompleted ? 'line-through text-text-muted' : 'text-text-primary'
            }`}
          >
            {item.title}
          </h3>
          {item.description ? (
            <p className="text-xs text-text-secondary leading-relaxed mt-1">
              {item.description}
            </p>
          ) : null}
        </div>
      </div>

      {/* Footer Meta & Quick Lane Actions */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-subtle/70 flex-wrap">
        <div className="flex items-center gap-2 text-[11px] text-text-muted">
          <span className="px-2 py-0.5 rounded-full bg-surface-subtle border border-border-subtle font-medium text-text-secondary">
            {item.group}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {item.createdAt}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {item.lane === 'pending' ? (
            <button
              type="button"
              onClick={() => onMoveToLater?.(item.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-tint/70 hover:bg-accent-tint text-[11px] font-semibold text-accent-tint-text transition-colors cursor-pointer"
            >
              <span>Plan for Later</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </button>
          ) : null}

          {item.lane === 'later' ? (
            <button
              type="button"
              onClick={() => onMoveToPending?.(item.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-subtle hover:bg-surface-hover border border-border-subtle text-[11px] font-semibold text-text-secondary transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Move to Pending</span>
            </button>
          ) : null}

          {item.lane === 'completed' ? (
            <button
              type="button"
              onClick={() => onMoveToPending?.(item.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-subtle hover:bg-surface-hover border border-border-subtle text-[11px] font-semibold text-text-secondary transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Restore</span>
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
