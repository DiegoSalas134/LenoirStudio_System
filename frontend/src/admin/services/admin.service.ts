import { client } from "../../config/axios";
import type { AdminAppointment, AppointmentStatus, ConfirmInput } from "../types/AdminAppointment";

export const getAppointments = async (status?: AppointmentStatus): Promise<AdminAppointment[]> => {
  const { data } = await client.get<AdminAppointment[]>("/admin/appointments", {
    params: status ? { status } : undefined,
  });
  return data;
};

export const confirmAppointment = async (code: string, input: ConfirmInput): Promise<void> => {
  await client.patch(`/admin/appointments/${code}/confirm`, input);
};

export const cancelAppointment = async (code: string): Promise<void> => {
  await client.patch(`/admin/appointments/${code}/cancel`);
};

export const completeAppointment = async (code: string): Promise<void> => {
  await client.patch(`/admin/appointments/${code}/complete`);
};