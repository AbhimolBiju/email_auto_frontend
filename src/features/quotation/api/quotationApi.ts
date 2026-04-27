import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import { unwrapData } from "@/lib/apiEnvelope";
import type { QuoteBatchDetail, QuoteBatchListItem, QuoteResultItem } from "../types";

export async function fetchQuoteBatches(): Promise<QuoteBatchListItem[]> {
  const { data } = await apiClient.get<ApiEnvelope<QuoteBatchListItem[]>>(
    "/insurance/quotes/",
  );
  return unwrapData(data);
}

export async function fetchQuoteBatchDetail(
  batchId: number,
): Promise<QuoteBatchDetail> {
  const { data } = await apiClient.get<ApiEnvelope<QuoteBatchDetail>>(
    `/insurance/quotes/${batchId}/`,
  );
  return unwrapData(data);
}

export async function fetchQuoteBatchResults(
  batchId: number,
): Promise<QuoteResultItem[]> {
  const { data } = await apiClient.get<ApiEnvelope<QuoteResultItem[]>>(
    `/insurance/quotes/${batchId}/results/`,
  );
  return unwrapData(data);
}

export async function fetchLatestQuoteForDeal(
  dealId: number,
): Promise<QuoteBatchDetail | null> {
  const { data } = await apiClient.get<ApiEnvelope<QuoteBatchDetail | null>>(
    `/insurance/quotes/deal/${dealId}/latest/`,
  );
  return unwrapData(data);
}

export async function refreshQuotesForDeal(
  dealId: number,
): Promise<QuoteBatchDetail | null> {
  const { data } = await apiClient.post<ApiEnvelope<QuoteBatchDetail | null>>(
    `/insurance/quotes/${dealId}/refresh/`,
  );
  return unwrapData(data);
}
