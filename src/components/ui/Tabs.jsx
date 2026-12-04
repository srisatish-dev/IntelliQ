/**
 * Segmented tab control for multi-step or multi-mode feature workspaces.
 */
export function Tabs({ items, activeId, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      className={`inline-flex items-center gap-1 p-1 rounded-lg bg-surface-subtle border border-border-subtle ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange?.(item.id)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors duration-150 cursor-pointer ${
              isActive
                ? 'bg-surface text-text-primary shadow-xs border border-border-subtle'
                : 'text-text-secondary hover:text-text-primary border border-transparent'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
