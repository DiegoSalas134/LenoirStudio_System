import { client } from "../../config/axios";
import type { AvailabilityDay, BookedAppointment, BookingInput } from "../types/Appointment";

export const getAvailability = async (from: string, to: string): Promise<AvailabilityDay[]> => {
  const { data } = await client.get<AvailabilityDay[]>("/availability", { params: { from, to } });
  return data;
};

// The backend expects multipart/form-data: the text fields plus the deposit receipt image.
export const createAppointment = async (input: BookingInput, receipt: File): Promise<BookedAppointment> => {
  const formData = new FormData();
  formData.append("name", input.name);
  formData.append("phone", input.phone);
  formData.append("quoteCode", input.quoteCode);
  formData.append("slotStart", input.slotStart);
  formData.append("receipt", receipt);
  const { data } = await client.post<BookedAppointment>("/appointments", formData);
  return data;
};