import { isAxiosError } from "axios";

type ApiError = { error?: { code?: string; message?: string } };

const MESSAGES: Record<string, string> = {
  SLOT_TAKEN: "Ese horario ya no está disponible. Elige otro.",
  QUOTE_ALREADY_BOOKED: "Esta cotización ya tiene una cita agendada.",
  OUT_OF_WINDOW: "Las citas se agendan con al menos 24 horas y hasta 14 días de anticipación.",
  INVALID_SLOT: "El horario elegido no es válido.",
  FILE_REQUIRED: "Adjunta la imagen requerida.",
  FILE_TOO_LARGE: "La imagen no puede pesar más de 5 MB.",
  UNSUPPORTED_FILE: "Solo se permiten imágenes JPG o PNG.",
  TOO_MANY_REQUESTS: "Demasiados intentos. Intenta de nuevo en unos minutos.",
  UNAUTHENTICATED: "Tu sesión expiró. Inicia sesión de nuevo.",
  INVALID_CREDENTIALS: "Usuario o contraseña incorrectos.",
  FORBIDDEN: "No tienes permiso para esta acción.",
  INVALID_STATUS: "Esta cita ya cambió de estado. Actualiza la lista.",
  INVALID_DEPOSIT: "El depósito no puede ser mayor al total final.",
  APPOINTMENT_NOT_STARTED: "La cita todavía no ha comenzado, aún no se puede marcar como completada.",
};

export function getErrorCode(error: unknown): string | undefined {
  return isAxiosError<ApiError>(error) ? error.response?.data?.error?.code : undefined;
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    if (!error.response) return "No se pudo conectar con el servidor";
    const code = error.response.data?.error?.code;
    return (code ? MESSAGES[code] : undefined) ?? error.response.data?.error?.message ?? `Error ${error.response.status}`;
  }
  return "Ocurrió un error inesperado";
}