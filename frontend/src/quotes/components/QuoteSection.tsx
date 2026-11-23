import { useEffect, useRef, useState } from "react";
import { getErrorMessage } from "../../config/errors";
import FormField from "../../components/molecules/FormField";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import { formatMoney } from "../../utils/format";
import { calculateQuote, getCatalog } from "../services/quotes.service";
import type { Catalog, QuoteResult } from "../types/Quote";
import QuoteSummary from "./QuoteSummary";

const MAX_LENGTH = 9;
const MAX_EXTRA_TONES = 20;

export default function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [loadError, setLoadError] = useState("");
  const [techniqueId, setTechniqueId] = useState<number | null>(null);
  const [nailLength, setNailLength] = useState(1);
  const [extraTones, setExtraTones] = useState(0);
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [calcError, setCalcError] = useState("");

  const technique = catalog?.techniques.find((item) => item.id === techniqueId);
  // If the technique supports less length than the one selected, use the technique's maximum.
  const effectiveLength = technique ? Math.min(nailLength, technique.maxLength) : nailLength;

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
    if (techniqueId === null) return;
    let cancelled = false;

    calculateQuote({ techniqueId, length: effectiveLength, extraTones, decorations: [], removal: null })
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
  }, [techniqueId, effectiveLength, extraTones]);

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

        {catalog && technique && (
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
            </div>

            <QuoteSummary result={result} error={calcError} />
          </div>
        )}
      </div>
    </section>
  );
}