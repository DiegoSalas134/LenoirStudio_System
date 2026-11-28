const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png"];

export const IMAGE_ACCEPT = IMAGE_TYPES.join(",");

// Returns an error message, or null when the file is acceptable.
export const validateImage = (file: File): string | null => {
  if (!IMAGE_TYPES.includes(file.type)) return "Solo se permiten imágenes JPG o PNG.";
  if (file.size > MAX_IMAGE_BYTES) return "La imagen no puede pesar más de 5 MB.";
  return null;
};