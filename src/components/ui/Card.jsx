const CARD_VARIANTS = {
  default: 'bg-surface border border-border-subtle shadow-card',
  subtle: 'bg-surface-subtle border border-border-subtle',
  interactive:
    'bg-surface border border-border-subtle shadow-card hover:border-border-strong hover:bg-surface-hover/50 transition-colors duration-150',
  accent: 'bg-surface border border-accent-primary/40 shadow-card',
};

/**
 * Base surface container for IntelliQ panels and content blocks.
 */
export function Card({
  children,
  variant = 'default',
  padding = 'p-5',
  className = '',
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={`rounded-[10px] ${CARD_VARIANTS[variant] || CARD_VARIANTS.default} ${padding} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`font-display text-base font-semibold text-text-primary ${className}`}>
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = '' }) {
  return (
    <p className={`text-sm text-text-secondary leading-relaxed ${className}`}>
      {children}
    </p>
  );
}
