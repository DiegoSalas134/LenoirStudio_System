export type Technique = {
  id: number;
  name: string;
  price: number;
  includedLength: number;
  maxLength: number;
  extraLengthPrice: number;
  includedTones: number;
};

export type CatalogOption = {
  id: number;
  name: string;
  price: number;
  unit: string;
  maxQuantity: number;
};

export type Catalog = {
  techniques: Technique[];
  extraTonePrice: number;
  decorations: CatalogOption[];
  removals: CatalogOption[];
};

export type QuoteInput = {
  techniqueId: number;
  length: number;
  extraTones: number;
  decorations: { id: number; quantity: number }[];
  removal: { id: number; nailCount: number } | null;
};

export type QuoteResult = {
  technique: { id: number; name: string; price: number };
  length: { value: number; charge: number };
  extraTones: { count: number; unitPrice: number; charge: number };
  decorations: {
    id: number;
    name: string;
    unit: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
  decorationsTotal: number;
  removal: { id: number; name: string; nailCount: number; unitPrice: number; subtotal: number } | null;
  estimatedTotal: number;
};

export type SavedQuote = QuoteResult & { code: string };