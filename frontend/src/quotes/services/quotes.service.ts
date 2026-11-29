import { client } from "../../config/axios";
import type { Catalog, QuoteInput, QuoteResult, SavedQuote } from "../types/Quote";

export const getCatalog = async (): Promise<Catalog> => {
  const { data } = await client.get<Catalog>("/catalog");
  return data;
};

export const calculateQuote = async (input: QuoteInput): Promise<QuoteResult> => {
  const { data } = await client.post<QuoteResult>("/quotes/calculate", input);
  return data;
};

// The backend expects multipart/form-data: the quote as a JSON string plus the photo file.
export const saveQuote = async (input: QuoteInput, referencePhoto: File): Promise<SavedQuote> => {
  const formData = new FormData();
  formData.append("quote", JSON.stringify(input));
  formData.append("referencePhoto", referencePhoto);
  const { data } = await client.post<SavedQuote>("/quotes", formData);
  return data;
};