export interface MyDocumentContent {
  CreatedAt: string;
  id: string;
  quoteState: string;
  reportState: string;
  Currency?: string;
  preReportPrice: number;
  finalPrice: number;
  Brand?: string;
  Model: string;
  Patent: string;
  color?: string;
  Version?: string;
  transmission?: string;
  kilometers?: number;
  ownerDni?: string;
  Repairs?: Repair[];
}

export interface Repair {
  id: number;
  description: string;
  price: number;
}