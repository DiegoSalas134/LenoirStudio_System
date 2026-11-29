import { useState } from "react";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import FormField from "../../components/molecules/FormField";
import { getErrorMessage } from "../../config/errors";
import type { ConfirmInput } from "../types/AdminAppointment";

const MAX_TOTAL = 100000;

type ConfirmFormProps = {
  code: string;
  estimatedTotal: number;
  onSubmit: (input: ConfirmInput) => Promise<void>;
  onClose: () => void;
};

export default function ConfirmForm({ code, estimatedTotal, onSubmit, onClose }: ConfirmFormProps) {
  const [finalTotal, setFinalTotal] = useState(String(estimatedTotal));
  const [deposit, setDeposit] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async () => {
    const total = Number(finalTotal);
    const depositAmount = Number(deposit);

    if (finalTotal.trim() === "" || !Number.isInteger(total) || total < 0 || total > MAX_TOTAL) {
      setError(`El total final debe ser un número entero entre 0 y ${MAX_TOTAL}.`);
      return;
    }
    if (deposit.trim() === "" || !Number.isInteger(depositAmount) || depositAmount < 0) {
      setError("Escribe el depósito recibido (número entero).");
      return;
    }
    if (depositAmount > total) {
      setError("El depósito no puede ser mayor al total final.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onSubmit({ finalTotal: total, depositAmount });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
      setBusy(false);
    }
  };

  return (
    <div className="mt-6 flex max-w-md flex-col gap-6">
      <FormField label="Total final" htmlFor={`finalTotal-${code}`} hint="Puedes ajustarlo si cambió el diseño.">
        <Input id={`finalTotal-${code}`} type="number" min={0} max={MAX_TOTAL} value={finalTotal} onChange={setFinalTotal} />
      </FormField>

      <FormField label="Depósito recibido" htmlFor={`deposit-${code}`}>
        <Input id={`deposit-${code}`} type="number" min={0} max={MAX_TOTAL} value={deposit} onChange={setDeposit} />
      </FormField>

      {error && (
        <p role="alert" className="text-sm text-ink">
          {error}
        </p>
      )}

      <div className="flex gap-4">
        <Button text={busy ? "Confirmando…" : "Guardar confirmación"} variant="dark" disabled={busy} onClick={handleSubmit} />
        <Button text="Volver" variant="dark" disabled={busy} onClick={onClose} />
      </div>
    </div>
  );
}