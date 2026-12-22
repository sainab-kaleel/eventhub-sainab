'use client';
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Search events..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 w-56 rounded-sm border border-border bg-white px-3 text-sm text-ink-900
                 placeholder:text-ink-600
                 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600"
    />
  );
}