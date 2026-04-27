import { useEffect, useState } from "react";
import { ChevronLeft, Loader2, RefreshCw } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { QuoteComparisonTable } from "../components/QuoteComparisonTable";
import {
  fetchLatestQuoteForDeal,
  fetchQuoteBatchDetail,
  refreshQuotesForDeal,
} from "../api/quotationApi";
import type { QuoteBatchDetail } from "../types";
import { formatDateTime, formatStatusLabel } from "../utils";

export function ComparisonTablePage() {
  const [searchParams] = useSearchParams();
  const batchId = searchParams.get("batchId");
  const dealId = searchParams.get("dealId");

  const [batch, setBatch] = useState<QuoteBatchDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      if (batchId) {
        setBatch(await fetchQuoteBatchDetail(Number(batchId)));
      } else if (dealId) {
        setBatch(await fetchLatestQuoteForDeal(Number(dealId)));
      } else {
        setBatch(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load detailed quotes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [batchId, dealId]);

  const handleRefresh = async () => {
    if (!dealId) return;
    try {
      setRefreshing(true);
      await refreshQuotesForDeal(Number(dealId));
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh quotes.");
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/quotations"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9e1ee] bg-white text-[#44577b] shadow-sm"
            >
              <ChevronLeft size={18} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-[#34476a]">
                Detailed Quotes
              </h1>
              <p className="mt-1 text-sm text-[#6f809d]">
                Benefit-by-benefit comparison across active providers
              </p>
            </div>
          </div>

          {dealId ? (
            <button
              type="button"
              onClick={() => void handleRefresh()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[16px] bg-[#6b63e6] px-5 font-semibold text-white shadow-sm"
            >
              {refreshing ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              Refresh Quotes
            </button>
          ) : null}
        </div>

        {loading ? (
          <div className="space-y-4">
            <div className="h-20 animate-pulse rounded-[24px] bg-[#e8edf6]" />
            <div className="h-[600px] animate-pulse rounded-[24px] bg-[#eef2f8]" />
          </div>
        ) : error ? (
          <div className="rounded-[24px] border border-[#ffd7d7] bg-[#fff7f7] p-6 text-[#b44d4d]">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => void load()}
              className="mt-4 rounded-[14px] bg-white px-4 py-2 font-semibold text-[#44577b]"
            >
              Retry
            </button>
          </div>
        ) : !batch ? (
          <div className="rounded-[24px] border border-dashed border-[#d9e1ee] bg-white p-10 text-center">
            <p className="text-lg font-semibold text-[#44577b]">
              No live quote batch found for this deal.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 grid gap-4 rounded-[24px] bg-[#463da0] p-5 text-white shadow-sm md:grid-cols-4">
              <SummaryItem label="Customer" value={batch.customer_name} />
              <SummaryItem label="Product" value={batch.product} />
              <SummaryItem label="Created" value={formatDateTime(batch.requested_at)} />
              <SummaryItem label="Status" value={formatStatusLabel(batch.status)} />
            </div>

            <div className="overflow-x-auto pb-6">
              <div className="min-w-[1180px]">
                <QuoteComparisonTable batch={batch} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm uppercase tracking-wide text-white/70">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
