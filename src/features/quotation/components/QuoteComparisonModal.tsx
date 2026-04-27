import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { QuoteBatchDetail } from "../types";
import { formatCurrency, formatDateTime, formatStatusLabel } from "../utils";
import { QuoteProviderCard } from "./QuoteProviderCard";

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
      <div className="relative max-h-[95vh] w-full max-w-[1760px] overflow-hidden rounded-[36px] bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#7f8798] text-white transition hover:opacity-90"
        >
          <X size={28} />
        </button>

        <div className="max-h-[95vh] overflow-y-auto px-6 pb-8 pt-10 md:px-12">
          <h2 className="text-center text-3xl font-bold text-[#35486a] md:text-[38px]">
            Quote Comparison - {batch.reference_no}
          </h2>

          <div className="mx-auto mt-8 grid max-w-[1350px] gap-4 rounded-[28px] border border-[#e8edf5] bg-[#f7f8fc] p-5 shadow-sm md:grid-cols-4">
            <InfoBlock label="Customer" value={batch.customer_name} />
            <InfoBlock label="Product" value={batch.product} />
            <InfoBlock label="Created" value={formatDateTime(batch.requested_at)} />
            <InfoBlock
              label="Status"
              value={formatStatusLabel(batch.status)}
              pill
            />
          </div>

          {loading ? (
            <div className="mt-8 grid gap-5 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[460px] animate-pulse rounded-[28px] bg-[#eef2f8]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8 rounded-[24px] border border-[#ffd7d7] bg-[#fff7f7] p-6 text-center text-[#b44d4d]">
              {error}
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {batch.results.map((result) => (
                <QuoteProviderCard key={result.id} result={result} />
              ))}
            </div>
          )}

          <p className="mx-auto mt-8 max-w-[1100px] text-center text-lg text-[#627493]">
            You are viewing the latest live quotes for this deal. Continue to the
            detailed comparison view for benefit-by-benefit breakdown and
            provider-level decisions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                navigate(`/tasks?batchId=${batch.id}&dealId=${batch.deal_id}`)
              }
              className="h-16 min-w-[280px] rounded-[22px] bg-[#6b63e6] px-8 text-xl font-semibold text-white shadow-[0_16px_36px_rgba(107,99,230,0.28)] transition hover:opacity-95"
            >
              Proceed to Issuance
            </button>
            <button
              type="button"
              onClick={() =>
                navigate(`/tasks?batchId=${batch.id}&dealId=${batch.deal_id}`)
              }
              className="h-16 min-w-[280px] rounded-[22px] border border-[#d7deeb] bg-white px-8 text-xl font-semibold text-[#44577b] transition hover:border-[#6b63e6]"
            >
              View Detailed Quotes
            </button>
          </div>

          <div className="mx-auto mt-10 max-w-[1450px] rounded-[24px] border border-[#e5e8f2] bg-[#fbfcff] px-6 py-5 text-sm text-[#627493]">
            <span className="font-semibold text-[#3f4f8e]">Next Steps:</span>{" "}
            Once the customer confirms a quote, the team can continue with
            issuance workflows and provider-specific compliance documents.
            Current best offer:{" "}
            <span className="font-semibold text-[#3f4f8e]">
              {batch.best_provider || "TBA"}
            </span>
            {batch.best_total != null
              ? ` at AED ${formatCurrency(batch.best_total)}.`
              : "."}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({
  label,
  value,
  pill = false,
}: {
  label: string;
  value: string;
  pill?: boolean;
}) {
  return (
    <div className="rounded-[22px] bg-white px-6 py-4 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#93a4c0]">
        {label}
      </p>
      {pill ? (
        <span className="mt-3 inline-flex rounded-full bg-[#6b63e6] px-5 py-2 text-base font-semibold text-white">
          {value}
        </span>
      ) : (
        <p className="mt-2 text-2xl font-bold text-[#35486a]">{value}</p>
      )}
    </div>
  );
}
