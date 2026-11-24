type FileInputProps = {
  id: string;
  accept: string;
  fileName?: string;
  onChange: (file: File | null) => void;
};

export default function FileInput({ id, accept, fileName, onChange }: FileInputProps) {
  return (
    <div className="flex items-center gap-4">
      <input
        id={id}
        type="file"
        accept={accept}
        className="peer sr-only"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />
      <label
        htmlFor={id}
        className="cursor-pointer border border-ink px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-ivory peer-focus-visible:outline peer-focus-visible:outline-offset-2"
      >
        Elegir imagen
      </label>
      <span className="truncate text-xs text-charcoal">{fileName ?? "Ningún archivo seleccionado"}</span>
    </div>
  );
}