import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../admin/components/AppointmentCard";
import {
  cancelAppointment,
  completeAppointment,
  confirmAppointment,
  getAppointments,
} from "../admin/services/admin.service";
import type { AdminAppointment, AppointmentStatus, ConfirmInput } from "../admin/types/AdminAppointment";
import { logout } from "../auth/services/auth.service";
import Button from "../components/atoms/Button";
import Select from "../components/atoms/Select";
import TextLink from "../components/atoms/TextLink";
import FormField from "../components/molecules/FormField";
import { getErrorCode, getErrorMessage } from "../config/errors";

const filters = [
  { value: "", label: "Todas" },
  { value: "PENDING", label: "Pendientes" },
  { value: "CONFIRMED", label: "Confirmadas" },
  { value: "CANCELLED", label: "Canceladas" },
  { value: "COMPLETED", label: "Completadas" },
];

export default function AdminAppointmentsPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("PENDING");
  const [appointments, setAppointments] = useState<AdminAppointment[] | null>(null);
  const [loadError, setLoadError] = useState("");

  const goToLogin = useCallback(() => navigate("/admin/login", { replace: true }), [navigate]);

  const load = useCallback(async () => {
    try {
      const data = await getAppointments((status || undefined) as AppointmentStatus | undefined);
      setAppointments(data);
      setLoadError("");
    } catch (error) {
      if (getErrorCode(error) === "UNAUTHENTICATED") {
        goToLogin();
        return;
      }
      setLoadError(getErrorMessage(error));
    }
  }, [status, goToLogin]);

  useEffect(() => {
    load();
  }, [load]);

  // Runs an admin action, sends the user to the login when the session expired and refreshes the list.
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      if (getErrorCode(error) === "UNAUTHENTICATED") {
        goToLogin();
        return;
      }
      throw error;
    }
    await load();
  };

  const handleConfirm = (code: string, input: ConfirmInput) => run(() => confirmAppointment(code, input));
  const handleCancel = (code: string) => run(() => cancelAppointment(code));
  const handleComplete = (code: string) => run(() => completeAppointment(code));

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      goToLogin();
    }
  };

  return (
    <main className="min-h-screen bg-ivory px-8 py-12 text-ink">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h1 className="font-serif text-4xl font-normal leading-[1.15] sm:text-5xl">Citas</h1>
          <div className="flex items-center gap-8">
            <TextLink text="Ver sitio" href="/" tone="light" />
            <Button text="Cerrar sesión" variant="dark" onClick={handleLogout} />
          </div>
        </div>

        <div className="mt-10 max-w-xs">
          <FormField label="Estado" htmlFor="statusFilter">
            <Select id="statusFilter" value={status} options={filters} onChange={setStatus} />
          </FormField>
        </div>

        <div className="mt-10">
          {loadError && (
            <p role="alert" className="text-sm">
              No se pudieron cargar las citas: {loadError}
            </p>
          )}
          {!loadError && !appointments && <p className="text-sm text-charcoal">Cargando citas…</p>}
          {appointments && appointments.length === 0 && (
            <p className="text-sm text-charcoal">No hay citas con este estado.</p>
          )}
          {appointments?.map((appointment) => (
            <AppointmentCard
              key={appointment.code}
              appointment={appointment}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
              onComplete={handleComplete}
            />
          ))}
        </div>
      </div>
    </main>
  );
}