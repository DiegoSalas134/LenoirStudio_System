import Select from "../../components/atoms/Select";
import FormField from "../../components/molecules/FormField";
import { formatMoney, formatUnit } from "../../utils/format";
import type { CatalogOption, QuoteInput } from "../types/Quote";

const MAX_NAILS = 10;

type RemovalPickerProps = {
  options: CatalogOption[];
  value: QuoteInput["removal"];
  onChange: (value: QuoteInput["removal"]) => void;
};

export default function RemovalPicker({ options, value, onChange }: RemovalPickerProps) {
  const handleSelect = (raw: string) => {
    const id = Number(raw);
    // 0 means "no removal"; otherwise keep the nail count and default to all nails.
    onChange(id === 0 ? null : { id, nailCount: value?.nailCount ?? MAX_NAILS });
  };

  return (
    <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
      <FormField label="Retiro de material" htmlFor="removal">
        <Select
          id="removal"
          value={value?.id ?? 0}
          options={[
            { value: 0, label: "Sin retiro" },
            ...options.map((option) => ({
              value: option.id,
              label: `${option.name} — ${formatMoney(option.price)} por ${formatUnit(option.unit, 1)}`,
            })),
          ]}
          onChange={handleSelect}
        />
      </FormField>

      {value && (
        <FormField label="Uñas a retirar" htmlFor="removalNails">
          <Select
            id="removalNails"
            value={value.nailCount}
            options={Array.from({ length: MAX_NAILS }, (_, index) => index + 1).map((count) => ({
              value: count,
              label: `${count} ${formatUnit("NAIL", count)}`,
            }))}
            onChange={(raw) => onChange({ id: value.id, nailCount: Number(raw) })}
          />
        </FormField>
      )}
    </div>
  );
}