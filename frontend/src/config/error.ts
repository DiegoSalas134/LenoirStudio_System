import { isAxiosError } from "axios";

type ApiError = { error?: { code?: string; message?: string } };

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    if (!error.response) return "No se pudo conectar con el servidor";
    return error.response.data?.error?.message ?? `Error ${error.response.status}`;
  }
  return "Ocurrió un error inesperado";
}