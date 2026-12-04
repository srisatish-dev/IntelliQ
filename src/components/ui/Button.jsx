import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-accent-primary text-white hover:bg-accent-hover border border-transparent shadow-xs',
  ink:
    'bg-ink-bg text-ink-text hover:bg-ink-hover border border-transparent shadow-xs',
  secondary:
    'bg-surface-subtle text-text-primary border border-border-subtle hover:border-border-strong hover:bg-surface-hover',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary border border-transparent',
  outline:
    'bg-surface text-text-primary border border-border-subtle hover:border-border-strong hover:bg-surface-subtle',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'h-9 px-4 text-xs sm:text-sm gap-2 rounded-full',
  lg: 'h-10 px-5 text-sm gap-2 rounded-full',
  icon: 'h-9 w-9 p-0 rounded-full justify-center',
};

/**
 * Reusable pill button supporting native buttons and React Router links.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center font-semibold transition-all duration-150 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
