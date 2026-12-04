const CARD_VARIANTS = {
  default: 'bg-surface border border-border-subtle shadow-card',
  subtle: 'bg-surface-subtle border border-border-subtle',
  tint: 'iq-pastel-surface border border-accent-primary/20 shadow-card',
  gradient: 'iq-card-gradient text-white border border-transparent',
  interactive:
    'bg-surface border border-border-subtle shadow-card hover:border-accent-primary/45 hover:-translate-y-0.5 hover:shadow-popover transition-all duration-150',
  accent: 'bg-surface border border-accent-primary/40 shadow-card',
};

/**
 * Base surface container for IntelliQ panels and bento cards.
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
      className={`rounded-3xl ${CARD_VARIANTS[variant] || CARD_VARIANTS.default} ${padding} ${className}`}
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
    <h3 className={`font-display text-base font-bold text-text-primary ${className}`}>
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
