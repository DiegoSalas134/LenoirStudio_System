type ContactFieldProps = {
  label: string;
  value: string;
  tone?: "dark" | "light";
};

const tones = {
  dark: { label: "text-pebble", value: "border-divider-dark text-white" },
  light: { label: "text-charcoal", value: "border-divider-light text-ink" },
};

export default function ContactField({ label, value, tone = "dark" }: ContactFieldProps) {
  return (
    <div>
      <p className={`text-[10px] font-medium uppercase tracking-[0.2em] ${tones[tone].label}`}>{label}</p>
      <p className={`mt-2 border-b pb-2 text-sm ${tones[tone].value}`}>{value}</p>
    </div>
  );
}