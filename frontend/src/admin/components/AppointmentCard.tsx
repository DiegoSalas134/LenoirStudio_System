import { useState } from "react";
import Button from "../../components/atoms/Button";
import StatusBadge from "../../components/atoms/StatusBadge";
import TextLink from "../../components/atoms/TextLink";
import ContactField from "../../components/molecules/ContactField";
import { API_ORIGIN } from "../../config/axios";
import { getErrorMessage } from "../../config/errors";
import QuoteSummary from "../../quotes/components/QuoteSummary";
import { formatMoney, formatSlotDate, formatSlotTime } from "../../utils/format";
import type { AdminAppointment, ConfirmInput } from "../types/AdminAppointment";
import ConfirmForm from "./ConfirmForm";

type AppointmentCardProps = {
  appointment: AdminAppointment;
  onConfirm: (code: string, input: ConfirmInput) => Promise<void>;
  onCancel: (code: string) => Promise<void>;
  onComplete: (code: string) => Promise<void>;
};

export default function AppointmentCard({ appointment, onConfirm, onCancel, onComplete }: AppointmentCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const { status } = appointment;
  // The backend is the one that enforces this rule; the button is only disabled to make it clear.
  const hasStarted = new Date(appointment.slotStart).getTime() <= Date.now();

  const runAction = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (actionError) {
      setError(getErrorMessage(actionError));
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = () => {
    if (!window.confirm("¿Cancelar esta cita? El horario quedará libre otra vez.")) return;
    return runAction(() => onCancel(appointment.code));
  };

  const handleComplete = () => {
    if (!window.confirm("¿Marcar esta cita como completada?")) return;
    return runAction(() => onComplete(appointment.code));
  };

  return (
    <article className="border-b border-divider-light py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-serif text-2xl capitalize">{formatSlotDate(appointment.slotStart)}</p>
          <p className="mt-1 text-sm text-charcoal">{formatSlotTime(appointment.slotStart, appointment.slotEnd)}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        <ContactField tone="light" label="Clienta" value={appointment.customer.name} />
        <ContactField tone="light" label="Teléfono" value={appointment.customer.phone} />
        <ContactField tone="light" label="Total estimado" value={formatMoney(appointment.estimatedTotal)} />
      </div>

      {appointment.finalTotal !== null && appointment.depositAmount !== null && (
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <ContactField tone="light" label="Total final" value={formatMoney(appointment.finalTotal)} />
          <ContactField tone="light" label="Depósito" value={formatMoney(appointment.depositAmount)} />
          <ContactField tone="light" label="Saldo" value={formatMoney(appointment.balance ?? 0)} />
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-8">
        <TextLink text="Ver comprobante" href={`${API_ORIGIN}${appointment.receiptUrl}`} tone="light" newTab />
        <TextLink text="Ver foto de referencia" href={`${API_ORIGIN}${appointment.referencePhotoUrl}`} tone="light" newTab />
      </div>

      <details className="mt-6">
        <summary className="cursor-pointer text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal">
          Ver cotización
        </summary>
        <div className="mt-4 max-w-md">
          <QuoteSummary result={appointment.quote} error="" />
        </div>
      </details>

      {confirming && (
        <ConfirmForm
          code={appointment.code}
          estimatedTotal={appointment.estimatedTotal}
          onSubmit={async (input) => {
            await onConfirm(appointment.code, input);
            setConfirming(false);
          }}
          onClose={() => setConfirming(false)}
        />
      )}

      {!confirming && (status === "PENDING" || status === "CONFIRMED") && (
        <div className="mt-6 flex flex-wrap gap-4">
          {status === "PENDING" && <Button text="Confirmar cita" variant="dark" onClick={() => setConfirming(true)} />}
          {status === "CONFIRMED" && (
            <Button
              text="Marcar como completada"
              variant="dark"
              disabled={busy || !hasStarted}
              onClick={handleComplete}
            />
          )}
          <Button text="Cancelar cita" variant="dark" disabled={busy} onClick={handleCancel} />
        </div>
      )}

      {status === "CONFIRMED" && !hasStarted && !confirming && (
        <p className="mt-4 text-xs text-charcoal">Podrás marcarla como completada cuando inicie la cita.</p>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-ink">
          {error}
        </p>
      )}
    </article>
  );
}