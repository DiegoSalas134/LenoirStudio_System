type InputProps = {
  id: string;
  value: string | number;
  type?: "text" | "number" | "tel" | "password";
  min?: number;
  max?: number;
  autoComplete?: string;
  onChange: (value: string) => void;
};

export default function Input({ id, value, type = "text", min, max, autoComplete, onChange }: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      min={min}
      max={max}
      autoComplete={autoComplete}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-none border-b border-ink bg-transparent py-2 text-sm text-ink focus:border-charcoal focus:outline-none"
    />
  );
}