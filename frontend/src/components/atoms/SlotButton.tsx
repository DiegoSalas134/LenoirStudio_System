type SlotButtonProps = {
  text: string;
  selected: boolean;
  onClick: () => void;
};

export default function SlotButton({ text, selected, onClick }: SlotButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`border px-5 py-2 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
        selected ? "border-ink bg-ink text-ivory" : "border-ink text-ink hover:bg-ink hover:text-ivory"
      }`}
    >
      {text}
    </button>
  );
}