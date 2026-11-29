export const formatMoney = (amount: number): string => `$${amount.toLocaleString("es-MX")}`;

export const formatUnit = (unit: string, count: number): string => {
  const word = unit === "NAIL" ? "uña" : "pieza";
  return count === 1 ? word : `${word}s`;
};

// Local date as YYYY-MM-DD (toISOString would use UTC and could shift the day).
export const toDateString = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

// "2026-11-23" -> "lunes 23 de noviembre"
export const formatLongDate = (date: string): string =>
  new Date(`${date}T12:00:00`).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });

// "10:00-13:00" -> "10:00 – 13:00"
export const formatTimeRange = (label: string): string => label.replace("-", " – ");

const STUDIO_TIME_ZONE = "America/Mexico_City";

// "2026-11-25T16:00:00.000Z" -> "miércoles, 25 de noviembre"
export const formatSlotDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: STUDIO_TIME_ZONE,
  });

// Start and end ISO dates -> "10:00 – 13:00" in the studio's time zone
export const formatSlotTime = (startIso: string, endIso: string): string => {
  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: STUDIO_TIME_ZONE,
  };
  const format = (iso: string) => new Date(iso).toLocaleTimeString("es-MX", options);
  return `${format(startIso)} – ${format(endIso)}`;
};