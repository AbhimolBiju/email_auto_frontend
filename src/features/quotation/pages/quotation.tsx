import { useEffect, useMemo, useState } from "react";
import { Eye, Loader2, RefreshCw } from "lucide-react";
import { QuoteComparisonModal } from "../components/QuoteComparisonModal";
import {
  fetchQuoteBatchDetail,
  fetchQuoteBatches,
  refreshQuotesForDeal,
} from "../api/quotationApi";
import type { QuoteBatchDetail, QuoteBatchListItem } from "../types";
import { formatCurrency, formatDateTime, formatStatusLabel } from "../utils";

const FILTERS = [
  { key: "all", label: "All Quotes" },
  { key: "processing", label: "Processing" },
  { key: "success", label: "Ready" },
  { key: "failed", label: "Failed" },
];

export default function Quotation() {
  const [rows, setRows] = useState<QuoteBatchListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedBatch, setSelectedBatch] = useState<QuoteBatchDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [refreshingDealId, setRefreshingDealId] = useState<number | null>(null);

  const loadBatches = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchQuoteBatches();
      setRows(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load quotations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBatches();
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesFilter = filter === "all" ? true : row.status === filter;
      const haystack = `${row.reference_no} ${row.customer_name} ${row.vehicle} ${row.product}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [rows, filter, query]);

  const stats = useMemo(() => {
    return {
      total: rows.length,
      processing: rows.filter((row) => row.status === "processing").length,
      success: rows.filter((row) => ["success", "partial_success"].includes(row.status)).length,
      failed: rows.filter((row) => row.status === "failed").length,
    };
  }, [rows]);

  const handleView = async (batchId: number) => {
    try {
      setDetailLoading(true);
      setDetailError(null);
      const batch = await fetchQuoteBatchDetail(batchId);
      setSelectedBatch(batch);
    } catch (err) {
      setDetailError(err instanceof Error ? err.message : "Failed to load quote details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const handleRefresh = async (dealId: number) => {
    try {
      setRefreshingDealId(dealId);
      await refreshQuotesForDeal(dealId);
      await loadBatches();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh quotes.");
    } finally {
      setRefreshingDealId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef2f8] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#34476a]">Quotations</h1>
            <p className="mt-2 text-[#6a7b97]">
              Live insurer quotes generated from verified motor documents.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadBatches()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[16px] border border-[#d8dfec] bg-white px-5 font-semibold text-[#44577b] shadow-sm"
          >
            <RefreshCw size={16} />
            Refresh List
          </button>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <StatCard label="Total Quotes" value={stats.total} />
          <StatCard label="Processing" value={stats.processing} />
          <StatCard label="Ready" value={stats.success} />
          <StatCard label="Failed" value={stats.failed} />
        </div>

        <div className="rounded-[28px] border border-[#dfe6f1] bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {FILTERS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    filter === item.key
                      ? "bg-[#6b63e6] text-white"
                      : "bg-[#f4f6fb] text-[#5f7090]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search quote ref, customer, vehicle..."
              className="h-12 w-full rounded-[16px] border border-[#d9e1ee] px-4 text-sm text-[#34476a] outline-none transition focus:border-[#6b63e6] lg:max-w-[340px]"
            />
          </div>

          {loading ? (
            <div className="mt-6 space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  
                  className="h-16 animate-pulse rounded-[18px] bg-[#eef2f8]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mt-6 rounded-[20px] border border-[#ffd7d7] bg-[#fff6f6] p-6 text-[#bb4d4d]">
              <p>{error}</p>
              <button
                type="button"
                onClick={() => void loadBatches()}
                className="mt-4 rounded-[14px] bg-white px-4 py-2 font-semibold text-[#44577b]"
              >
                Retry
              </button>
            </div>
          ) : filteredRows.length === 0 ? (
            <div className="mt-6 rounded-[20px] border border-dashed border-[#d9e1ee] bg-[#fafbfd] p-12 text-center">
              <p className="text-lg font-semibold text-[#44577b]">
                No quotation batches yet
              </p>
              <p className="mt-2 text-sm text-[#7c8ba5]">
                Once a motor deal reaches Quotation, the live provider engine will
                create a batch here automatically.
              </p>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-[1120px] w-full text-left">
                <thead>
                  <tr className="border-b border-[#e6ebf3] text-xs uppercase tracking-wide text-[#8b9ab5]">
                    <th className="px-4 py-3">Quote Ref</th>
                    <th className="px-4 py-3">Deal ID</th>
                    <th className="px-4 py-3">Customer Name</th>
                    <th className="px-4 py-3">Vehicle</th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Requested Time</th>
                    <th className="px-4 py-3">Best Provider</th>
                    <th className="px-4 py-3">Best Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-[#eef2f8] text-sm text-[#34476a]"
                    >
                      <td className="px-4 py-4 font-semibold">{row.reference_no}</td>
                      <td className="px-4 py-4">#{row.deal_id}</td>
                      <td className="px-4 py-4 font-medium">{row.customer_name}</td>
                      <td className="px-4 py-4">{row.vehicle || "-"}</td>
                      <td className="px-4 py-4">{row.product}</td>
                      <td className="px-4 py-4">{formatDateTime(row.requested_at)}</td>
                      <td className="px-4 py-4">{row.best_provider || "-"}</td>
                      <td className="px-4 py-4 font-semibold text-[#4a4fe0]">
                        {row.best_total != null
                          ? `AED ${formatCurrency(row.best_total)}`
                          : "-"}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            row.status === "failed"
                              ? "bg-[#ffe6e6] text-[#d84848]"
                              : row.status === "processing"
                                ? "bg-[#fff4d8] text-[#b98600]"
                                : "bg-[#dbf7ea] text-[#159864]"
                          }`}
                        >
                          {formatStatusLabel(row.status)}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => void handleView(row.id)}
                            className="inline-flex h-10 items-center gap-2 rounded-[14px] border border-[#d8dfec] bg-white px-4 font-semibold text-[#44577b]"
                          >
                            <Eye size={16} />
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleRefresh(row.deal_id)}
                            className="inline-flex h-10 items-center gap-2 rounded-[14px] bg-[#6b63e6] px-4 font-semibold text-white"
                          >
                            {refreshingDealId === row.deal_id ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : (
                              <RefreshCw size={16} />
                            )}
                            Refresh
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedBatch ? (
        <QuoteComparisonModal
          batch={selectedBatch}
          loading={detailLoading}
          error={detailError}
          onClose={() => {
            setSelectedBatch(null);
            setDetailError(null);
          }}
        />
      ) : null}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[24px] border border-[#dfe6f1] bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#95a4be]">
        {label}
      </p>
      <p className="mt-3 text-4xl font-bold text-[#34476a]">{value}</p>
    </div>
  );
}
