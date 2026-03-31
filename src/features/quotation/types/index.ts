export interface QuotationStat {
  id: string;
  title: string;
  value: number;
  icon: React.ElementType;
}

export interface Insurer {
  name: string;
  badgeColor: string;
}

export interface QuoteRequest {
  id: string;
  quoteId: string;
  leadId: string;
  firstName: string;
  productType: string;
  insurers: Insurer[];
  bestPremium: string;
  status: "Approved" | "Pending" | "Sent";
}
