export const formatMoney = (amount: number): string => `$${amount.toLocaleString("es-MX")}`;

export const formatUnit = (unit: string, count: number): string => {
  const word = unit === "NAIL" ? "uña" : "pieza";
  return count === 1 ? word : `${word}s`;
};