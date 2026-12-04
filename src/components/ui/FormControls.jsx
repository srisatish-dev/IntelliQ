const BASE_INPUT =
  'w-full rounded-xl bg-surface-subtle border border-border-subtle px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted transition-colors duration-150 focus:bg-surface focus:border-accent-primary focus:outline-none disabled:opacity-50';

export function FieldLabel({ label, hint, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-text-secondary tracking-wide">
          {label}
        </span>
        {hint ? <span className="text-xs text-text-muted">{hint}</span> : null}
      </div>
      {children}
    </label>
  );
}

export function TextInput({ className = '', ...props }) {
  return <input className={`${BASE_INPUT} ${className}`} {...props} />;
}

export function TextArea({ className = '', rows = 4, ...props }) {
  return <textarea rows={rows} className={`${BASE_INPUT} resize-y ${className}`} {...props} />;
}

export function SelectField({ children, className = '', ...props }) {
  return (
    <select className={`${BASE_INPUT} cursor-pointer ${className}`} {...props}>
      {children}
    </select>
  );
}
