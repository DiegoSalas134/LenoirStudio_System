export const formatMoney = (amount: number): string => `$${amount.toLocaleString("es-MX")}`;

export const formatUnit = (unit: string, count: number): string => {
  const word = unit === "NAIL" ? "uña" : "pieza";
  return count === 1 ? word : `${word}s`;
};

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