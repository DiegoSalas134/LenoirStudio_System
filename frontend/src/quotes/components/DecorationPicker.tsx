import { useState } from "react";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import FormField from "../../components/molecules/FormField";
import { formatMoney, formatUnit } from "../../utils/format";
import type { CatalogOption, QuoteInput } from "../types/Quote";

type DecorationPickerProps = {
  options: CatalogOption[];
  selected: QuoteInput["decorations"];
  onChange: (selected: QuoteInput["decorations"]) => void;
};

export default function DecorationPicker({ options, selected, onChange }: DecorationPickerProps) {
  const [pickedId, setPickedId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState("1");

  // Each decoration can only be added once, so the ones already chosen are not offered again.
  const available = options.filter((option) => !selected.some((item) => item.id === option.id));
  const current = available.find((option) => option.id === pickedId) ?? available[0];

  const add = () => {
    if (!current) return;
    const safeQuantity = Math.min(current.maxQuantity, Math.max(1, Number(quantity) || 1));
    onChange([...selected, { id: current.id, quantity: safeQuantity }]);
    setQuantity("1");
  };

  const remove = (id: number) => onChange(selected.filter((item) => item.id !== id));

  return (
    <div className="flex flex-col gap-6">
      {current && (
        <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
          <FormField label="Decoración" htmlFor="decoration">
            <Select
              id="decoration"
              value={current.id}
              options={available.map((option) => ({
                value: option.id,
                label: `${option.name} — ${formatMoney(option.price)} por ${formatUnit(option.unit, 1)}`,
              }))}
              onChange={(value) => setPickedId(Number(value))}
            />
          </FormField>
          <FormField
            label="Cantidad"
            htmlFor="decorationQuantity"
            hint={`Máx. ${current.maxQuantity} ${formatUnit(current.unit, current.maxQuantity)}`}
          >
            <Input
              id="decorationQuantity"
              type="number"
              min={1}
              max={current.maxQuantity}
              value={quantity}
              onChange={setQuantity}
            />
          </FormField>
        </div>
      )}

      {current && (
        <div>
          <Button text="Agregar decoración" variant="dark" onClick={add} />
        </div>
      )}

      {selected.length > 0 && (
        <ul>
          {selected.map((item) => {
            const option = options.find((candidate) => candidate.id === item.id);
            return (
              <li
                key={item.id}
                className="flex items-center justify-between border-b border-divider-light py-3 text-sm text-charcoal"
              >
                <span>
                  {option?.name} x {item.quantity} {option && formatUnit(option.unit, item.quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="border-b border-charcoal text-[10px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-ink hover:text-ink"
                >
                  Quitar
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}