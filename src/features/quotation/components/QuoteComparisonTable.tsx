import { Check, X } from "lucide-react";
import type { QuoteBatchDetail } from "../types";
import { buildComparisonSections, formatCurrency, getInitials } from "../utils";

type QuoteComparisonTableProps = {
  batch: QuoteBatchDetail;
};

function renderValue(value: string | boolean | null | undefined) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto text-[#54b957]" size={28} />
    ) : (
      <X className="mx-auto text-[#ff5a53]" size={28} />
    );
  }

  const text = String(value ?? "TBA").trim();
  if (["true", "yes", "included"].includes(text.toLowerCase())) {
    return <Check className="mx-auto text-[#54b957]" size={28} />;
  }
  if (["false", "no", "excluded", "x"].includes(text.toLowerCase())) {
    return <X className="mx-auto text-[#ff5a53]" size={28} />;
  }
  return <span className="font-medium text-[#303f78]">{text || "TBA"}</span>;
}

export function QuoteComparisonTable({ batch }: QuoteComparisonTableProps) {
  const sections = buildComparisonSections(batch);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[280px_repeat(auto-fit,minmax(180px,1fr))]">
        <div className="rounded-[18px] bg-[#463da0] p-4 text-white shadow-sm md:col-span-1">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-lg font-bold">
              {getInitials(batch.customer_name)}
            </div>
            <div className="grid gap-1 text-sm">
              <div>
                <span className="text-white/70">Customer</span>
                <p className="text-xl font-semibold">{batch.customer_name}</p>
              </div>
            </div>
          </div>
        </div>

        {batch.results.map((result) => (
          <div
            key={result.id}
            className={`rounded-[24px] border bg-[#f7f8fc] p-4 text-center shadow-sm ${
              result.recommended
                ? "border-[#6b63e6] ring-2 ring-[#6b63e6]/15"
                : "border-[#e8edf5]"
            }`}
          >
            <div className="mx-auto flex h-20 w-full max-w-[200px] items-center justify-center rounded-[22px] bg-white shadow-sm">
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
            <h3 className="mt-4 text-[28px] font-bold text-[#35486a]">
              {result.total != null ? `${formatCurrency(result.total)} AED` : "Failed"}
            </h3>
            <p className="mt-1 text-sm text-[#6c7a96]">
              Base {formatCurrency(result.premium)} + VAT {formatCurrency(result.vat)}
            </p>
            <button
              type="button"
              className={`mt-5 h-14 w-full rounded-[18px] text-xl font-semibold text-white ${
                result.recommended ? "bg-[#6b63e6]" : "bg-[#d39d27]"
              }`}
            >
              Buy Now
            </button>
            {result.is_best_value ? (
              <p className="mt-2 text-sm font-semibold text-[#6b63e6]">
                Best Value
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <SectionGrid title="Pricing">
        <ComparisonRow
          label="Total Premium"
          values={batch.results.map((result) =>
            result.total != null ? `${formatCurrency(result.total)} AED` : "Failed",
          )}
        />
        <ComparisonRow
          label="Base Premium"
          values={batch.results.map((result) =>
            result.premium != null ? `${formatCurrency(result.premium)} AED` : "TBA",
          )}
        />
        <ComparisonRow
          label="VAT"
          values={batch.results.map((result) =>
            result.vat != null ? `${formatCurrency(result.vat)} AED` : "TBA",
          )}
        />
      </SectionGrid>

      {sections.map((section) => (
        <SectionGrid key={section.title} title={section.title}>
          {section.rows.map((row) => (
            <ComparisonRow key={row.key} label={row.label} values={row.values} />
          ))}
        </SectionGrid>
      ))}
    </div>
  );
}

function SectionGrid({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="rounded-[14px] bg-[#463da0] px-6 py-3 text-lg font-semibold text-white shadow-sm">
        {title}
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-[280px_repeat(auto-fit,minmax(180px,1fr))]">
        {children}
      </div>
    </section>
  );
}

function ComparisonRow({
  label,
  values,
}: {
  label: string;
  values: Array<string | boolean | null | undefined>;
}) {
  return (
    <>
      <div className="flex items-center rounded-[14px] bg-[#f7f8fc] px-4 py-4 text-lg font-medium text-[#303f78] shadow-sm">
        {label}
      </div>
      {values.map((value, index) => (
        <div
          key={`${label}-${index}`}
          className="flex min-h-[56px] items-center justify-center rounded-[14px] bg-[#f7f8fc] px-4 py-4 text-center text-lg shadow-sm"
        >
          {renderValue(value)}
        </div>
      ))}
    </>
  );
}
