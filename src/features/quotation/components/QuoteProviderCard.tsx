import { BadgeCheck, ShieldAlert, Timer } from "lucide-react";
import type { QuoteResultItem } from "../types";
import { formatCurrency, getInitials } from "../utils";

type QuoteProviderCardProps = {
  result: QuoteResultItem;
};

export function QuoteProviderCard({ result }: QuoteProviderCardProps) {
  const highlight = result.recommended || result.is_best_value;
  const statusGood = result.status.toLowerCase() === "success";
  const coverageAmount = result.normalized_response.coverage_amount || "TBA";
  const deductible = result.normalized_response.deductible || "TBA";
  const benefits = Object.entries(result.normalized_response.benefits || {}).slice(
    0,
    4,
  );

  return (
    <article
      className={`relative flex min-h-[460px] flex-col rounded-[28px] border bg-[#f7f8fc] p-5 shadow-sm transition ${
        highlight
          ? "border-[#6b63e6] ring-2 ring-[#6b63e6]/15"
          : "border-[#e7ebf3]"
      }`}
    >
      {result.is_best_value ? (
        <span className="absolute left-4 top-4 rounded-full bg-[#6b63e6] px-3 py-1 text-[11px] font-semibold text-white">
          Best Value
        </span>
      ) : null}
      {result.is_cheapest ? (
        <span className="absolute right-4 top-4 rounded-full bg-[#d7f8ea] px-3 py-1 text-[11px] font-semibold text-[#129b63]">
          Cheapest
        </span>
      ) : null}

      <div className="mx-auto mt-5 flex h-20 w-full max-w-[220px] items-center justify-center rounded-[24px] bg-white px-4 shadow-sm">
        {result.logo ? (
          <img
            src={result.logo}
            alt={result.provider_name}
            className="max-h-12 max-w-full object-contain"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eef0ff] text-lg font-bold text-[#3f4f8e]">
            {getInitials(result.provider_name)}
          </div>
        )}
      </div>

      <div className="mt-5 text-center">
        <h3 className="text-xl font-bold text-[#33476a]">{result.provider_name}</h3>
        <p className="mt-1 text-sm text-[#6f7f9d]">{result.plan_name || "Quote"}</p>
      </div>

      <div className="mt-4 flex justify-center">
        <span
          className={`rounded-full px-4 py-1 text-sm font-semibold ${
            statusGood
              ? "bg-[#34d399] text-white"
              : "bg-[#ffe8e8] text-[#d64545]"
          }`}
        >
          {statusGood ? "Success" : "Failed"}
        </span>
      </div>

      <div className="mt-5 space-y-4 border-t border-[#e6ebf3] pt-5">
        <div>
          <p className="text-center text-xs font-semibold uppercase tracking-wide text-[#94a4c0]">
            Annual Premium
          </p>
          <p className="mt-2 text-center text-[20px] font-bold text-[#4a4fe0]">
            {result.total != null ? `${formatCurrency(result.total)} AED` : "Failed"}
          </p>
          <p className="mt-1 text-center text-sm text-[#627493]">
            Base {formatCurrency(result.premium)} + VAT {formatCurrency(result.vat)}
          </p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#5d6f8e]">
            <BadgeCheck size={16} className="text-[#34d399]" />
            Coverage
          </div>
          <p className="mt-3 text-2xl font-bold text-[#33476a]">{coverageAmount}</p>
          <p className="mt-1 text-sm text-[#627493]">Deductible: {deductible}</p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#5d6f8e]">
            <Timer size={16} className="text-[#6b63e6]" />
            Response Time
          </div>
          <p className="mt-2 text-sm text-[#33476a]">{result.response_time_ms} ms</p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#5d6f8e]">
            <ShieldAlert size={16} className="text-[#6b63e6]" />
            Benefits
          </div>
          <ul className="mt-3 space-y-2 text-sm text-[#44577b]">
            {benefits.length > 0 ? (
              benefits.map(([key, value]) => (
                <li key={key} className="flex items-start gap-2">
                  <span className="mt-[5px] h-2 w-2 rounded-full bg-[#34d399]" />
                  <span>
                    <span className="font-medium">
                      {key.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}
                    </span>
                    {typeof value === "string" && value ? `: ${value}` : ""}
                  </span>
                </li>
              ))
            ) : (
              <li className="text-[#8b99b4]">Benefits will appear here when providers return them.</li>
            )}
          </ul>
        </div>
      </div>
    </article>
  );
}
