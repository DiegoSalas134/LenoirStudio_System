import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../../components/atoms/Button";
import FileInput from "../../components/atoms/FileInput";
import Input from "../../components/atoms/Input";
import ContactField from "../../components/molecules/ContactField";
import FormField from "../../components/molecules/FormField";
import { getErrorCode, getErrorMessage } from "../../config/errors";
import type { SavedQuote } from "../../quotes/types/Quote";
import { formatLongDate, formatMoney, formatTimeRange, toDateString } from "../../utils/format";
import { IMAGE_ACCEPT, validateImage } from "../../utils/image";
import { isValidPhone, normalizePhone } from "../../utils/phone";
import { createAppointment, getAvailability } from "../services/appointments.service";
import type { AvailabilityBlock, AvailabilityDay, BookedAppointment } from "../types/Appointment";
import SlotPicker from "./SlotPicker";

const BOOKING_DAYS_AHEAD = 14;

// Replace the placeholder values with the studio's real deposit data.
const depositData = [
  { label: "Banco", value: "Nu" },
  { label: "CLABE", value: "638180000133131316" },
  { label: "Titular", value: "Sofía Miranda Becerra" },
];

type SelectedSlot = { date: string; block: AvailabilityBlock };

type BookingSectionProps = {
  quote: SavedQuote;
};

export default function BookingSection({ quote }: BookingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [days, setDays] = useState<AvailabilityDay[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState<SelectedSlot | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [receiptError, setReceiptError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [booked, setBooked] = useState<BookedAppointment | null>(null);

  const loadAvailability = useCallback(() => {
    const today = new Date();
    const last = new Date();
    last.setDate(today.getDate() + BOOKING_DAYS_AHEAD);

    getAvailability(toDateString(today), toDateString(last))
      .then((data) => {
        setDays(data);
        setLoadError("");
      })
      .catch((error) => setLoadError(getErrorMessage(error)));
  }, []);

  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    loadAvailability();
  }, [loadAvailability]);

  const handleReceipt = (file: File | null) => {
    setSubmitError("");
    const error = file ? validateImage(file) : null;
    setReceiptError(error ?? "");
    setReceipt(file && !error ? file : null);
  };

  const getValidationError = (): string | null => {
    if (!selected) return "Elige un horario para tu cita.";
    if (name.trim().length < 2) return "Escribe tu nombre.";
    if (!isValidPhone(phone)) return "Escribe un teléfono de 10 dígitos.";
    if (!receipt) return "Adjunta el comprobante de tu depósito.";
    return null;
  };

  const handleSubmit = async () => {
    const validationError = getValidationError();
    if (validationError || !selected || !receipt) {
      setSubmitError(validationError ?? "");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const appointment = await createAppointment(
        {
          name: name.trim(),
          phone: normalizePhone(phone),
          quoteCode: quote.code,
          slotStart: selected.block.start,
        },
        receipt,
      );
      setBooked(appointment);
    } catch (error) {
      setSubmitError(getErrorMessage(error));
      if (getErrorCode(error) === "SLOT_TAKEN") {
        // Someone else took the block: refresh the list so the client can choose another one.
        setSelected(null);
        loadAvailability();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const message = receiptError || submitError;

  return (
    <section id="reservar" ref={sectionRef} className="border-t border-divider-light bg-ivory px-8 py-20 text-ink">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-normal leading-[1.15] sm:text-5xl">Agenda tu cita</h2>

        {booked && selected && (
          <div className="mt-12 grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-serif text-3xl">Cita solicitada</p>
              <p className="mt-4 text-sm text-charcoal">
                Tu cita queda pendiente hasta que verifiquemos tu transferencia. Te confirmaremos por teléfono.
              </p>
              <p className="mt-6 break-all border-b border-ink pb-2 text-sm">{booked.code}</p>
            </div>
            <div>
              <ContactField tone="light" label="Fecha" value={formatLongDate(selected.date)} />
              <div className="mt-6">
                <ContactField tone="light" label="Horario" value={formatTimeRange(selected.block.label)} />
              </div>
              <div className="mt-6">
                <ContactField tone="light" label="Total estimado" value={formatMoney(booked.estimatedTotal)} />
              </div>
            </div>
          </div>
        )}

        {!booked && (
          <div className="mt-12 grid gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal">
                Elige un horario
              </p>
              {loadError && (
                <p role="alert" className="text-sm">
                  No se pudieron cargar los horarios: {loadError}
                </p>
              )}
              {!loadError && !days && <p className="text-sm text-charcoal">Cargando horarios…</p>}
              {days && (
                <SlotPicker
                  days={days}
                  selectedStart={selected?.block.start ?? null}
                  onSelect={(date, block) => {
                    setSelected({ date, block });
                    setSubmitError("");
                  }}
                />
              )}
            </div>

            <div className="flex flex-col gap-8">
              <FormField label="Nombre" htmlFor="customerName">
                <Input id="customerName" value={name} onChange={setName} />
              </FormField>

              <FormField label="Teléfono / WhatsApp" htmlFor="customerPhone" hint="10 dígitos.">
                <Input id="customerPhone" type="tel" value={phone} onChange={setPhone} />
              </FormField>

              <div>
                <p className="text-sm text-charcoal">
                  Realiza la transferencia del depósito y adjunta tu comprobante para apartar el horario.
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {depositData.map((item) => (
                    <ContactField key={item.label} tone="light" {...item} />
                  ))}
                </div>
              </div>

              <FormField
                label="Comprobante de depósito"
                htmlFor="receipt"
                hint="Captura o foto del comprobante. JPG o PNG, máximo 5 MB."
              >
                <FileInput id="receipt" accept={IMAGE_ACCEPT} fileName={receipt?.name} onChange={handleReceipt} />
              </FormField>

              {selected && (
                <p className="text-sm text-charcoal">
                  Horario elegido: {formatLongDate(selected.date)}, {formatTimeRange(selected.block.label)}
                </p>
              )}

              {message && (
                <p role="alert" className="text-sm text-ink">
                  {message}
                </p>
              )}

              <div>
                <Button
                  text={submitting ? "Enviando…" : "Confirmar cita"}
                  variant="dark"
                  disabled={submitting}
                  onClick={handleSubmit}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}