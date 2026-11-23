type InputProps = {
  id: string;
  value: string | number;
  type?: "text" | "number" | "tel";
  min?: number;
  max?: number;
  onChange: (value: string) => void;
};

export default function Input({ id, value, type = "text", min, max, onChange }: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      min={min}
      max={max}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-none border-b border-ink bg-transparent py-2 text-sm text-ink focus:border-charcoal focus:outline-none"
    />
  );
}