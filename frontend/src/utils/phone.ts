// "(449) 123-4567", "449 123 4567" and "+52 449 123 4567" all become "4491234567"
export const normalizePhone = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("52") ? digits.slice(2) : digits;
};

export const isValidPhone = (value: string): boolean => /^\d{10}$/.test(normalizePhone(value));