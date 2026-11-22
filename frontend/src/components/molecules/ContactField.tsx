type ContactFieldProps = {
  label: string;
  value: string;
};

export default function ContactField({ label, value }: ContactFieldProps) {
  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-pebble">{label}</p>
      <p className="mt-2 border-b border-divider-dark pb-2 text-sm text-white">{value}</p>
    </div>
  );
}