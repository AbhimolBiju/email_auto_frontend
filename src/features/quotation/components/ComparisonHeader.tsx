import { CONTENT_COLOR, GOLD_COLOR } from "../constants/data";
import type { InsuranceCompany } from "../types";

export const ComparisonHeader = ({
  companies,
}: {
  companies: InsuranceCompany[];
}) => {
  const companyLabelStyle = {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    fontSize: "10px",
    lineHeight: "14px",
    letterSpacing: "0.03em",
    textAlign: "center" as const,
    color: CONTENT_COLOR,
  };

  const labelContainerStyle =
    "h-[30px] bg-[#f7f9fa] rounded-lg border border-slate-100 flex items-center";
  const cellTextStyle = "text-[12px] font-bold text-center w-full";

  return (
    <div className="flex gap-2 mb-3 flex-shrink-0">
      <div className="w-[180px] flex flex-col gap-1.5 flex-shrink-0">
        <div className="h-[120px] bg-[#f7f9fa] rounded-lg border border-slate-100 flex items-center justify-center p-3 text-center">
          <span style={{ color: CONTENT_COLOR }} className="text-sm font-bold">
            Insurance Company
          </span>
        </div>
        <div className={labelContainerStyle + " pl-3"}>
          <span className="text-[10px] text-slate-500 font-semibold">
            Plan Name
          </span>
        </div>
        <div className={labelContainerStyle + " pl-3"}>
          <span className="text-[10px] text-slate-500 font-semibold">
            Gross Price
          </span>
        </div>
        <div className={labelContainerStyle + " pl-3"}>
          <span className="text-[10px] text-slate-500 font-semibold">
            Vat Amount
          </span>
        </div>
        <div className="h-[40px] bg-[#f7f9fa] rounded-lg border border-slate-100 flex items-center pl-3">
          <span
            style={{ color: CONTENT_COLOR }}
            className="text-[10px] font-black"
          >
            Total Price (with vat)
          </span>
        </div>
      </div>

      {companies.map((company) => (
        <div
          key={company.id}
          className="flex-1 min-w-[150px] flex flex-col gap-1.5"
        >
          <div className="h-[120px] bg-[#f7f9fa] rounded-lg border border-slate-100 flex flex-col items-center justify-between py-3 px-2">
            <div className="flex-1 flex items-center justify-center w-full">
              <img
                src={company.logoUrl}
                alt={company.name}
                className="max-w-[90%] max-h-[50px] object-contain"
              />
            </div>
            <p
              style={companyLabelStyle}
              className="uppercase mt-1 truncate w-full px-1"
            >
              {company.name}
            </p>
          </div>
          <div className={labelContainerStyle + " justify-center px-1"}>
            <span
              style={{ color: CONTENT_COLOR }}
              className={cellTextStyle + " truncate"}
            >
              {company.planName}
            </span>
          </div>
          <div className={labelContainerStyle + " justify-center"}>
            <span style={{ color: CONTENT_COLOR }} className={cellTextStyle}>
              {company.grossPrice}
            </span>
          </div>
          <div className={labelContainerStyle + " justify-center"}>
            <span
              style={{ color: CONTENT_COLOR }}
              className="text-[12px] font-medium"
            >
              {company.vat}
            </span>
          </div>
          <div className="h-[40px]">
            <button
              style={{ backgroundColor: GOLD_COLOR }}
              className="w-full h-full hover:opacity-90 rounded-lg transition-all shadow-sm active:scale-[0.98] text-white text-[12px] font-bold"
            >
              Buy Now @ {company.total}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
