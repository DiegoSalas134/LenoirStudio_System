export type AvailabilityBlock = {
  start: string;
  end: string;
  label: string;
};

export type AvailabilityDay = {
  date: string;
  blocks: AvailabilityBlock[];
};

export type BookingInput = {
  name: string;
  phone: string;
  quoteCode: string;
  slotStart: string;
};

export type BookedAppointment = {
  code: string;
  status: string;
  slotStart: string;
  slotEnd: string;
  estimatedTotal: number;
};