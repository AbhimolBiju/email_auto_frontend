import React from "react";
import type { StatData } from "../types/types";
import { TrendingDown, TrendingUp } from "lucide-react";

const StatCard: React.FC<{ data: StatData }> = React.memo(({ data }) => {
  const { title, value, trend, label, icon: Icon } = data;
  const isPositive = trend > 0;

  return (
    <div
      style={{ width: "180px", height: "130px" }}
      className="flex-shrink-0 relative overflow-hidden bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col items-center justify-between py-3 px-2 transition-all hover:border-indigo-300 group"
    >
      {/* Top Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-600" />

      {/* Icon Section - Slightly smaller for the 130px height constraint */}
      <div className="text-indigo-600">
        <Icon size={18} strokeWidth={2.5} />
      </div>

      {/* Header Info */}
      <div className="text-center w-full">
        <h3 className="text-indigo-500 font-medium text-[12px] leading-tight whitespace-nowrap overflow-hidden text-ellipsis px-1">
          {title}
        </h3>
        <p className="text-indigo-700 font-bold text-lg leading-tight tracking-tight mt-0.5">
          {value}
        </p>
      </div>

      {/* Trend Indicator */}
      <div className="flex flex-col items-center leading-none">
        <div
          className={`flex items-center gap-1 font-bold text-[11px] ${isPositive ? "text-emerald-500" : "text-rose-500"}`}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>
            {isPositive ? `+${Math.abs(trend)}%` : `-${Math.abs(trend)}%`}
          </span>
        </div>
        <span className="text-slate-400 text-[9px] mt-0.5 font-medium">
          {label}
        </span>
      </div>
    </div>
  );
});
export default StatCard;
