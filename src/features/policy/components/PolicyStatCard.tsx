import React from "react";
import type { PolicyStat } from "../types";

interface PolicyStatCardProps {
  stat: PolicyStat;
  showDivider?: boolean;
}

export const PolicyStatCard: React.FC<PolicyStatCardProps> = ({
  stat,
  showDivider,
}) => {
  const { title, value, icon: Icon } = stat;

  return (
    <div className="flex items-center">
      <div className="bg-white border border-[#E3EBEF] rounded-2xl overflow-hidden flex flex-col items-center justify-center flex-shrink-0 min-w-[170px] h-[112px] shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <div className="h-1 w-full bg-[#584FF7]" />
        <div className="flex flex-col items-center justify-center flex-1 px-4 py-3">
          <div className="w-9 h-9 rounded-full bg-[#F5F7FF] flex items-center justify-center mb-2 text-[#584FF7]">
            <Icon size={18} />
          </div>
          <h3 className="text-slate-500 text-[11px] font-semibold mb-1 uppercase tracking-[0.18em] text-center">
            {title}
          </h3>
          <p className="text-slate-900 text-xl font-bold">{value}</p>
        </div>
      </div>
      {showDivider && (
        <div
          className="bg-[#D1D1D6] flex-shrink-0"
          style={{ width: "1px", height: "46px", margin: "0 14px" }}
        />
      )}
    </div>
  );
};

export default PolicyStatCard;
