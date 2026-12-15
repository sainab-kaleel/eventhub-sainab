interface SearchInputProps{
   value: string
   onChange:(value:string) => void;
}
export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Search events..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
    />
  );
}