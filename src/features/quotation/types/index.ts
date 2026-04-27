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

export interface QuoteNormalizedResponse {
  provider: string;
  provider_name?: string;
  logo?: string;
  premium?: number | null;
  vat?: number | null;
  total?: number | null;
  currency?: string;
  plan_name?: string;
  response_time_ms?: number;
  status?: string;
  benefits?: Record<string, string | boolean | null>;
  optional_covers?: Record<string, string | boolean | null>;
  vehicle_details?: Record<string, string | boolean | null>;
  coverage_amount?: string | null;
  deductible?: string | null;
  coverage_score?: number;
  ranking?: number | null;
  recommended?: boolean;
  is_best_value?: boolean;
  is_cheapest?: boolean;
}

export interface QuoteResultItem {
  id: number;
  provider: string;
  provider_name: string;
  logo: string;
  premium: number | null;
  vat: number | null;
  total: number | null;
  currency: string;
  plan_name: string;
  response_time_ms: number;
  ranking: number | null;
  coverage_score: number;
  status: string;
  error_message: string;
  normalized_response: QuoteNormalizedResponse;
  raw_response: Record<string, unknown>;
  recommended: boolean;
  is_cheapest: boolean;
  is_best_value: boolean;
  created_at: string;
}

export interface QuoteBatchListItem {
  id: number;
  reference_no: string;
  deal_id: number;
  lead_id: number | null;
  customer_name: string;
  vehicle: string;
  product: string;
  requested_at: string;
  best_provider: string;
  best_total: number | null;
  status: string;
  cache_expires_at: string | null;
  result_count: number;
}

export interface QuoteBatchDetail {
  id: number;
  reference_no: string;
  deal_id: number;
  lead_id: number | null;
  customer_name: string;
  product: string;
  vehicle: string;
  requested_at: string;
  status: string;
  stage: string;
  best_provider: string;
  best_total: number | null;
  cache_expires_at: string | null;
  results: QuoteResultItem[];
}

export interface ComparisonValueRow {
  key: string;
  label: string;
  values: Array<string | boolean | null | undefined>;
}

export interface ComparisonSection {
  title: string;
  rows: ComparisonValueRow[];
}
