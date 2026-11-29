type SelectOption = {
  value: string | number;
  label: string;
  disabled?: boolean;
};

type SelectProps = {
  id: string;
  value: string | number;
  options: SelectOption[];
  onChange: (value: string) => void;
};

export default function Select({ id, value, options, onChange }: SelectProps) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-none border-b border-ink bg-transparent py-2 text-sm text-ink focus:border-charcoal focus:outline-none"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );
}