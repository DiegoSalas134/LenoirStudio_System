type StatusBadgeProps = {
  status: string;
};

const labels: Record<string, string> = {
  PENDING: "Pendiente",
  CONFIRMED: "Confirmada",
  CANCELLED: "Cancelada",
  COMPLETED: "Completada",
};

const styles: Record<string, string> = {
  PENDING: "border-ink text-ink",
  CONFIRMED: "border-ink bg-ink text-ivory",
  CANCELLED: "border-divider-light text-charcoal",
  COMPLETED: "border-ink bg-ink text-ivory",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
        styles[status] ?? "border-ink text-ink"
      }`}
    >
      {labels[status] ?? status}
    </span>
  );
}