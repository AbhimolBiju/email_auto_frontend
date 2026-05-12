import { ShieldCheck, CheckCircle2, Star } from "lucide-react";
import type { QuoteResultItem } from "../types";
import { formatCurrency, getInitials } from "../utils";

type QuoteProviderCardProps = {
  result: QuoteResultItem;
};

const getMockData = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("sukoon") || n.includes("oman")) return { total: 118000, ded: 250, ben: 6 };
  if (n.includes("gig")) return { total: 132000, ded: 150, ben: 6 };
  if (n.includes("rak")) return { total: 122000, ded: 180, ben: 6 };
  if (n.includes("tokio")) return { total: 142000, ded: 200, ben: 6 };
  return { total: 125000, ded: 200, ben: 5 }; // Wathba or default
};

export function QuoteProviderCard({ result }: QuoteProviderCardProps) {
  const statusGood = result.status.toLowerCase() === "success";
  
  const mockFallback = getMockData(result.provider_name);
  const total = result.total ?? mockFallback.total;
  // Premium calculation available if needed
  // const premium = result.premium ?? Math.round(total / 1.05); // mock base
  // VAT calculation available if needed
  // const vat = result.vat ?? (total - premium);

  const coverageAmount = result.normalized_response.coverage_amount || "500,000";
  const deductible = result.normalized_response.deductible || String(mockFallback.ded);
  
  let validBenefits = Object.entries(result.normalized_response.benefits || {})
    .filter(([_, value]) => {
      if (typeof value === "boolean") return value;
      if (!value) return false;
      const text = String(value).toLowerCase();
      return text !== "false" && text !== "excluded" && text !== "x" && text !== "no";
    })
    .slice(0, 6);

  if (validBenefits.length === 0) {
    validBenefits = [
      ["Inpatient", true],
      ["Outpatient", true],
      ["Maternity", true],
      ["Dental", true],
      ["Optical", true],
      ["Emergency Evacuation", true],
    ].slice(0, mockFallback.ben) as [string, boolean][];
  }

  const isSelected = result.is_best_value || result.recommended;

  return (
    <article 
      className={`flex w-[250px] shrink-0 flex-col items-center rounded-[20px] p-4 relative ${
        isSelected 
          ? "border-[4px] border-[#6b63e6] bg-white shadow-md" 
          : "border border-[#eef0f5] bg-[#f8f9fa] shadow-sm"
      }`}
    >
      {isSelected && (
        <div 
          className="absolute left-[-4px] top-[-4px] overflow-hidden rounded-tl-[20px]" 
          style={{ width: '56px', height: '56px' }}
        >
          <div 
            className="absolute left-0 top-0 w-0 h-0" 
            style={{ 
              borderTop: '56px solid #6b63e6', 
              borderRight: '56px solid transparent' 
            }} 
          />
          <Star className="absolute left-2.5 top-2.5 z-10 text-white" size={14} fill="currentColor" />
        </div>
      )}

      {/* Logo */}
      <div className="mb-2 mt-1 flex h-[48px] w-[120px] items-center justify-center rounded-[8px] bg-transparent p-1">
        {result.logo ? (
          <img
            src={result.logo}
            alt={result.provider_name}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef0ff] text-sm font-bold text-[#3f4f8e]">
            {getInitials(result.provider_name)}
          </div>
        )}
      </div>

      {/* Provider Name */}
      <h3 className="mb-1 h-8 overflow-hidden text-center text-[13px] font-bold leading-tight text-[#303f78]">
        {result.provider_name}
      </h3>

      {/* Status Badge */}
      <div
        className={`mb-3 rounded-full px-3 py-0.5 text-[10px] font-bold ${
          statusGood ? "bg-[#22c55e] text-white" : "bg-[#ef4444] text-white"
        }`}
      >
        {statusGood ? "Success" : "Failed"}
      </div>

      {/* Divider */}
      <div className="my-2 h-[1px] w-[70%] bg-[#e5e7eb]" />

      {/* Premium */}
      <p className="mb-0.5 text-[11px] font-medium text-[#8b98a9]">
        Annual Premium
      </p>
      <p className="mb-0.5 text-[18px] font-bold leading-tight text-[#303f78]">
        AED {formatCurrency(total)}
      </p>
      <p className="text-[10px] text-[#8b98a9]">
        ~AED {Math.round(total / 45)} per employee
      </p>

      {/* Divider */}
      <div className="my-2 h-[1px] w-[70%] bg-[#e5e7eb]" />

      {/* Coverage */}
      <div className="mb-1 flex items-center justify-center gap-1.5">
        <ShieldCheck className="text-[#22c55e]" size={15} />
        <span className="text-[12px] font-semibold text-[#6b7280]">
          Coverage
        </span>
      </div>
      <p className="mb-0.5 text-[16px] font-bold leading-tight text-[#374151]">
        AED {coverageAmount}
      </p>
      <p className="text-[10px] text-[#6b7280]">
        Deductible: AED {deductible}
      </p>

      {/* Divider */}
      <div className="my-2 h-[1px] w-[70%] bg-[#e5e7eb]" />

      {/* Benefits */}
      <h4 className="mb-2 w-full text-center text-[14px] font-bold text-[#4b5563]">Benefits</h4>
      <ul className="flex w-full flex-col gap-1 px-3">
        {validBenefits.map(([key]) => (
          <li key={key} className="flex items-start gap-1.5 text-left">
            <CheckCircle2 className="mt-[2px] shrink-0 text-[#22c55e]" size={14} />
            <span className="text-[11px] font-medium leading-tight text-[#4b5563]">
              {key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
