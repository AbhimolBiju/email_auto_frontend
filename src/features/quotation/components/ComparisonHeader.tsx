import { CONTENT_COLOR, GOLD_COLOR } from "../constants/data";
import type { InsuranceCompany } from "../types";

export const ComparisonHeader = ({
  companies,
}: {
  companies: InsuranceCompany[];
}) => {
  const bestCompany = companies.reduce(
    (current, next) => (next.total < current.total ? next : current),
    companies[0],
  );

  return (
    <div className="space-y-2 mb-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 ">
        {companies.map((company) => (
          <div
            key={company.id}
            className="rounded-[20px] border border-slate-200 bg-[#f8fafc] p-4 text-center shadow-sm"
          >
            <div className="rounded-[20px] bg-white p-2 shadow-sm">
              <img
                src={company.logoUrl}
                alt={company.name}
                className="mx-auto h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-900">
              {company.name}
            </p>
            <p className="text-xs text-slate-500">{company.planName}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[12px] bg-[#3D388D] px-4 py-3 shadow-sm">
        <div className="inline-flex items-center gap-3 text-sm font-semibold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            💰
          </span>
          Pricing
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {companies.map((company) => {
          const isBest = company.id === bestCompany.id;
          return (
            <div
              key={company.id}
              style={{ width: "208.019px", height: "184.906px" }}
              className="group rounded-[20px] border border-slate-200 bg-white p-3 shadow-sm transition hover:border-[#3D388D] hover:bg-[#4d49ee] flex flex-col justify-between"
            >
              <div className="rounded-[16px] bg-[#f7f9fa] p-3 transition group-hover:bg-[#4d49ee]">
                <p className="text-[22px] font-bold text-slate-900 transition group-hover:text-white leading-tight">
                  {company.total} AED
                </p>
                <p className="mt-1 text-xs text-slate-500 transition group-hover:text-white/80">
                  Base {company.grossPrice} + VAT {company.vat}
                </p>
                {isBest && (
                  <div className="mt-2 inline-flex items-center justify-center rounded-full bg-[#e8ddff] px-2 py-0.5 text-[10px] font-semibold text-[#3D388D] transition group-hover:bg-white/15 group-hover:text-white">
                    Best Value
                  </div>
                )}
              </div>

              <button
                style={{ backgroundColor: GOLD_COLOR }}
                className="mt-2 w-full rounded-[14px] px-3 py-2 text-xs font-bold text-white transition hover:opacity-90"
              >
                Buy Now
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
