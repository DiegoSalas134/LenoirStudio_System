import { formatMoney } from "../../utils/format";
import type { QuoteResult } from "../types/Quote";

type QuoteSummaryProps = {
  result: QuoteResult | null;
  error: string;
};

function Row({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex justify-between border-b border-divider-light py-3 text-sm text-charcoal">
      <span>{label}</span>
      <span>{formatMoney(amount)}</span>
    </div>
  );
}

export default function QuoteSummary({ result, error }: QuoteSummaryProps) {
  if (error) {
    return (
      <p role="alert" className="text-sm text-ink">
        {error}
      </p>
    );
  }

  if (!result) {
    return <p className="text-sm text-charcoal">Calculando…</p>;
  }

  return (
    <div>
      <Row label={result.technique.name} amount={result.technique.price} />
      <Row label={`Largo ${result.length.value}`} amount={result.length.charge} />
      <Row label={`Tonos extra (${result.extraTones.count})`} amount={result.extraTones.charge} />
      {result.decorations.map((item) => (
        <Row key={item.id} label={`${item.name} x ${item.quantity}`} amount={item.subtotal} />
      ))}
      {result.removal && (
        <Row label={`${result.removal.name} x ${result.removal.nailCount}`} amount={result.removal.subtotal} />
      )}
      <div className="flex items-baseline justify-between pt-6">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal">Total estimado</span>
        <span className="font-serif text-4xl text-ink">{formatMoney(result.estimatedTotal)}</span>
      </div>
    </div>
  );
}