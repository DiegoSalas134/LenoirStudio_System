import { useEffect, useMemo, useRef, useState } from "react";
import Button from "../../components/atoms/Button";
import FileInput from "../../components/atoms/FileInput";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import FormField from "../../components/molecules/FormField";
import { getErrorMessage } from "../../config/errors";
import { formatMoney } from "../../utils/format";
import { calculateQuote, getCatalog, saveQuote } from "../services/quotes.service";
import type { Catalog, QuoteInput, QuoteResult, SavedQuote } from "../types/Quote";
import DecorationPicker from "./DecorationPicker";
import QuoteSummary from "./QuoteSummary";
import RemovalPicker from "./RemovalPicker";

const MAX_LENGTH = 9;
const MAX_EXTRA_TONES = 20;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png"];

type QuoteSectionProps = {
  onSaved?: (quote: SavedQuote) => void;
};

export default function QuoteSection({ onSaved }: QuoteSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [loadError, setLoadError] = useState("");

  const [techniqueId, setTechniqueId] = useState<number | null>(null);
  const [nailLength, setNailLength] = useState(1);
  const [extraTones, setExtraTones] = useState(0);
  const [decorationItems, setDecorationItems] = useState<QuoteInput["decorations"]>([]);
  const [removal, setRemoval] = useState<QuoteInput["removal"]>(null);

  const [result, setResult] = useState<QuoteResult | null>(null);
  const [calcError, setCalcError] = useState("");

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedQuote, setSavedQuote] = useState<SavedQuote | null>(null);

  const technique = catalog?.techniques.find((item) => item.id === techniqueId);
  // If the technique supports less length than the one selected, use the technique's maximum.
  const effectiveLength = technique ? Math.min(nailLength, technique.maxLength) : nailLength;

  const input = useMemo<QuoteInput | null>(
    () =>
      techniqueId === null
        ? null
        : { techniqueId, length: effectiveLength, extraTones, decorations: decorationItems, removal },
    [techniqueId, effectiveLength, extraTones, decorationItems, removal],
  );

  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    getCatalog()
      .then((data) => {
        setCatalog(data);
        setTechniqueId(data.techniques[0]?.id ?? null);
      })
      .catch((error) => setLoadError(getErrorMessage(error)));
  }, []);

  useEffect(() => {
    if (!input) return;
    let cancelled = false;

    calculateQuote(input)
      .then((data) => {
        if (cancelled) return;
        setResult(data);
        setCalcError("");
      })
      .catch((error) => {
        if (cancelled) return;
        setResult(null);
        setCalcError(getErrorMessage(error));
      });

    return () => {
      cancelled = true;
    };
  }, [input]);

  const handlePhoto = (file: File | null) => {
    setPhotoError("");
    setSaveError("");
    if (!file) {
      setPhoto(null);
    } else if (!PHOTO_TYPES.includes(file.type)) {
      setPhoto(null);
      setPhotoError("Solo se permiten imágenes JPG o PNG.");
    } else if (file.size > MAX_PHOTO_BYTES) {
      setPhoto(null);
      setPhotoError("La imagen no puede pesar más de 5 MB.");
    } else {
      setPhoto(file);
    }
  };

  const handleSave = async () => {
    if (!input) return;
    if (!photo) {
      setSaveError("Adjunta una foto de referencia de tus uñas para guardar la cotización.");
      return;
    }

    setSaving(true);
    setSaveError("");
    try {
      const saved = await saveQuote(input, photo);
      setSavedQuote(saved);
      onSaved?.(saved);
    } catch (error) {
      setSaveError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="cotizar" ref={sectionRef} className="bg-ivory px-8 py-20 text-ink">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-normal leading-[1.15] sm:text-5xl">Cotiza tu set</h2>

        {loadError && (
          <p role="alert" className="mt-12 text-sm">
            No se pudo cargar el catálogo: {loadError}
          </p>
        )}

        {!loadError && !catalog && <p className="mt-12 text-sm text-charcoal">Cargando catálogo…</p>}

        {savedQuote && (
          <div className="mt-12 grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-serif text-3xl">Cotización guardada</p>
              <p className="mt-4 text-sm text-charcoal">Este es el código de tu cotización:</p>
              <p className="mt-3 break-all border-b border-ink pb-2 text-sm">{savedQuote.code}</p>
            </div>
            <QuoteSummary result={savedQuote} error="" />
          </div>
        )}

        {!savedQuote && catalog && technique && (
          <div className="mt-12 grid gap-16 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <FormField label="Técnica" htmlFor="technique">
                <Select
                  id="technique"
                  value={technique.id}
                  options={catalog.techniques.map((item) => ({
                    value: item.id,
                    label: `${item.name} — ${formatMoney(item.price)}`,
                  }))}
                  onChange={(value) => setTechniqueId(Number(value))}
                />
              </FormField>

              <FormField
                label="Largo"
                htmlFor="length"
                hint={`Incluye hasta el largo ${technique.includedLength}. Cada largo extra cuesta ${formatMoney(technique.extraLengthPrice)}.`}
              >
                <Select
                  id="length"
                  value={effectiveLength}
                  options={Array.from({ length: MAX_LENGTH }, (_, index) => index + 1).map((value) => ({
                    value,
                    label: `Largo ${value}`,
                    disabled: value > technique.maxLength,
                  }))}
                  onChange={(value) => setNailLength(Number(value))}
                />
              </FormField>

              <FormField
                label="Tonos extra"
                htmlFor="extraTones"
                hint={`Esta técnica incluye ${technique.includedTones} tonos. Cada tono extra cuesta ${formatMoney(catalog.extraTonePrice)}.`}
              >
                <Input
                  id="extraTones"
                  type="number"
                  min={0}
                  max={MAX_EXTRA_TONES}
                  value={extraTones}
                  onChange={(value) => setExtraTones(Math.min(MAX_EXTRA_TONES, Math.max(0, Number(value) || 0)))}
                />
              </FormField>

              <DecorationPicker options={catalog.decorations} selected={decorationItems} onChange={setDecorationItems} />

              <RemovalPicker options={catalog.removals} value={removal} onChange={setRemoval} />
            </div>

            <div className="flex flex-col gap-10">
              <QuoteSummary result={result} error={calcError} />

              <FormField
                label="Foto de referencia"
                htmlFor="referencePhoto"
                hint="Una foto de tus uñas actuales. JPG o PNG, máximo 5 MB."
              >
                <FileInput
                  id="referencePhoto"
                  accept="image/jpeg,image/png"
                  fileName={photo?.name}
                  onChange={handlePhoto}
                />
              </FormField>

              {(photoError || saveError) && (
                <p role="alert" className="text-sm text-ink">
                  {photoError || saveError}
                </p>
              )}

              <div>
                <Button
                  text={saving ? "Guardando…" : "Guardar cotización"}
                  variant="dark"
                  disabled={saving || !result}
                  onClick={handleSave}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}