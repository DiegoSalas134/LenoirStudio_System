import SlotButton from "../../components/atoms/SlotButton";
import { formatLongDate, formatTimeRange } from "../../utils/format";
import type { AvailabilityBlock, AvailabilityDay } from "../types/Appointment";

type SlotPickerProps = {
  days: AvailabilityDay[];
  selectedStart: string | null;
  onSelect: (date: string, block: AvailabilityBlock) => void;
};

export default function SlotPicker({ days, selectedStart, onSelect }: SlotPickerProps) {
  if (days.length === 0) {
    return <p className="text-sm text-charcoal">No hay horarios disponibles en los próximos días.</p>;
  }

  return (
    <div className="max-h-[26rem] overflow-y-auto pr-2">
      {days.map((day) => (
        <div key={day.date} className="border-b border-divider-light py-5 first:pt-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal">
            {formatLongDate(day.date)}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {day.blocks.map((block) => (
              <SlotButton
                key={block.start}
                text={formatTimeRange(block.label)}
                selected={block.start === selectedStart}
                onClick={() => onSelect(day.date, block)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}