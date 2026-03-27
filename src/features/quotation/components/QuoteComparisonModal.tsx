import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { QuoteBatchDetail, QuoteResultItem } from "../types";
import { formatDateTime, formatStatusLabel } from "../utils";
import { QuoteProviderCard } from "./QuoteProviderCard";
import mockData from "../data/car_insurance_comparison.json";

type QuoteComparisonModalProps = {
  batch: QuoteBatchDetail;
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
};

export function QuoteComparisonModal({
  batch,
  loading = false,
  error = null,
  onClose,
}: QuoteComparisonModalProps) {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101530]/45 px-4 py-6 backdrop-blur-sm">
      <div className="relative max-h-[95vh] w-full max-w-[1450px] overflow-hidden rounded-[20px] bg-white shadow-2xl flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 text-white transition hover:bg-gray-600 z-10"
        >
          <X size={18} />
        </button>

        <div className="flex-1 overflow-y-auto px-6 pb-4 pt-4 md:px-8 custom-scrollbar">
          {/* Header */}
          <h2 className="text-center text-[20px] font-bold text-[#4b5563] mb-4">
            Quote Comparison - {batch.reference_no}
          </h2>

          {/* Info Strip */}
          <div className="mx-auto mb-4 flex max-w-4xl flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#f8f9fa] px-8 py-2.5 shadow-sm border border-[#f0f2f6]">
            {/* Customer */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 overflow-hidden rounded-full border border-gray-200 bg-white">
                <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400">Customer</p>
                <p className="text-[14px] font-bold text-[#374151]">{batch.customer_name}</p>
              </div>
            </div>

            {/* Product */}
            <div>
              <p className="text-[11px] font-semibold text-gray-400">Product</p>
              <p className="text-[14px] font-bold text-[#374151]">{batch.product}</p>
            </div>

            {/* Created */}
            <div>
              <p className="text-[11px] font-semibold text-gray-400">Created</p>
              <p className="text-[14px] font-bold text-[#374151]">{formatDateTime(batch.requested_at)}</p>
            </div>

            {/* Status */}
            <div>
              <p className="mb-0.5 text-[11px] font-semibold text-gray-400">Status</p>
              <span className="inline-flex rounded-full bg-[#6b63e6] px-4 py-0.5 text-[11px] font-bold text-white">
                {formatStatusLabel(batch.status)}
              </span>
            </div>
          </div>

          {/* Cards Area */}
          {loading ? (
            <div className="flex justify-center gap-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[460px] w-[260px] animate-pulse rounded-[20px] bg-[#eef2f8]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8 rounded-[24px] border border-[#ffd7d7] bg-[#fff7f7] p-6 text-center text-[#b44d4d]">
              {error}
            </div>
          ) : (
            <div className="flex flex-wrap items-stretch justify-center gap-2">
              {(batch.results?.length > 0 ? batch.results : (mockData.insurers as any[])).map((result, index) => {
                const isMock = !batch.results || batch.results.length === 0;
                
                const mappedResult: QuoteResultItem = !isMock ? result as QuoteResultItem : {
                  id: index,
                  provider: result.id,
                  provider_name: result.name,
                  logo: "", // Will use initials if empty
                  premium: result.pricing?.base ?? 0,
                  vat: result.pricing?.vat ?? 0,
                  total: result.pricing?.total ?? 0,
                  currency: result.pricing?.currency ?? "AED",
                  plan_name: result.type,
                  response_time_ms: 0,
                  ranking: 1,
                  coverage_score: 100,
                  status: batch.status === "failed" || batch.status === "Failed" ? "Failed" : "Failed", // User wants to show failed status
                  error_message: "",
                  normalized_response: {
                    benefits: result.benefits || {},
                    coverage_amount: "500,000",
                    deductible: result.vehicle_detail?.excess || "TBA"
                  },
                  raw_response: {},
                  recommended: result.pricing?.is_best_value ?? false,
                  is_cheapest: false,
                  is_best_value: result.pricing?.is_best_value ?? false,
                  created_at: new Date().toISOString()
                } as QuoteResultItem;

                return <QuoteProviderCard key={mappedResult.id} result={mappedResult} />;
              })}
            </div>
          )}

          {/* Bottom Texts & Buttons */}
          <p className="mx-auto mt-4 text-center text-[13px] font-medium text-[#6b7280]">
            You are viewing the Policy accepted by the Customer. Click the button given below to share the policy by email.
          </p>

          <div className="mt-3 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                navigate(`/tasks?batchId=${batch.id}&dealId=${batch.deal_id}`)
              }
              className="flex h-[42px] items-center justify-center rounded-[8px] bg-[#6b63e6] px-8 text-[14px] font-bold text-white shadow-sm transition hover:opacity-95 min-w-[200px]"
            >
              Proceed to Issuance
            </button>
            <button
              type="button"
              onClick={() =>
                navigate(`/tasks?batchId=${batch.id}&dealId=${batch.deal_id}`)
              }
              className="flex h-[42px] items-center justify-center rounded-[8px] border border-gray-300 bg-white px-8 text-[14px] font-bold text-[#4b5563] shadow-sm transition hover:bg-gray-50 min-w-[200px]"
            >
              View Detailed Quotes
            </button>
          </div>

          <div className="mx-auto mt-3 max-w-[800px] rounded-[8px] bg-[#f8f9fc] border border-[#eff1f5] px-6 py-2.5 text-center text-[12px] font-medium text-[#4f46e5]">
            <span className="font-bold">Next Steps:</span> Once customer confirms quote, system will automatically request: MER, BOR, KYC, MAF with digital signature, and COC (if Abu Dhabi policy)
          </div>
        </div>
      </div>
    </div>
  );
}
