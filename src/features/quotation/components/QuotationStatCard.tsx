import React from "react";
import type { QuotationStat } from "../types";

interface QuotationStatCardProps {
  stat: QuotationStat;
  showDivider?: boolean;
}

export const QuotationStatCard: React.FC<QuotationStatCardProps> = ({
  stat,
  showDivider,
}) => {
  const { title, value, icon: Icon } = stat;

  return (
    <div className="flex items-center">
      <div
        className="bg-white border border-[#E3EBEF] rounded-lg overflow-hidden flex flex-col items-center justify-center flex-shrink-0"
        style={{
          width: "160px",
          height: "90px",
          boxShadow: "0 2px 10px 0 rgba(0, 0, 0, 0.15)",
        }}
      >
        <div className="h-1 w-full bg-[#584FF7]" />
        <div className="flex flex-col items-center justify-center flex-1 px-2">
          <div className="text-slate-400 mb-2">
            <Icon size={20} />
          </div>
          <h3 className="text-slate-600 text-xs font-semibold mb-1 uppercase tracking-wide text-center">
            {title}
          </h3>
          <p className="text-slate-900 text-2xl font-bold">{value}</p>
        </div>
      </div>
      {showDivider && (
        <div
          className="bg-[#D1D1D6] flex-shrink-0"
          style={{
            width: "1px",
            height: "44px",
            margin: "0 12px",
          }}
        />
      )}
    </div>
  );
};

export default QuotationStatCard;
