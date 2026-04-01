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


export interface InsuranceCompany {
  id: string;
  name: string;
  logoUrl: string;
  planName: string;
  grossPrice: number;
  vat: number;
  total: number;
}

export interface DataRow {
  label: string;
  values: string[];
}

export interface Section {
  title: string;
  rows: DataRow[];
}

export interface BreadcrumbStep {
  label: string;
  href?: string;
}