import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, id, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-ink-900">
        {label}
      </label>
      <input
        id={id}
        className={`h-11 rounded-sm border px-3 text-base font-body text-ink-900 ' +
          'focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600 ' +
          '${error ? 'border-error-700' : 'border-border'} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-error-700 mt-1">{error}</p>}
    </div>
  );
}