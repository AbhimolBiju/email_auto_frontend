import React from "react";
import type { StatData } from "../types/types";
import { TrendingDown, TrendingUp } from "lucide-react";

const StatCard: React.FC<{ data: StatData; showDivider?: boolean }> =
  React.memo(({ data, showDivider }) => {
    const { title, value, trend, label, icon: Icon } = data;
    const isPositive = trend > 0;

    return (
      <div className="flex items-center flex-shrink-0">
        <div
          style={{ width: "160px", height: "130px" }}
          className="relative bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col items-center justify-between py-4 px-2"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#584FF7] rounded-t-xl" />
          <div className="text-[#584FF7]">
            <Icon size={20} />
          </div>
          <div className="text-center w-full px-1">
            <h3 className="text-[#584FF7] font-medium text-[11px] mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
              {title}
            </h3>
            <p className="text-[#584FF7] font-bold text-lg leading-none">
              {value}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div
              className={`flex items-center gap-1 font-bold text-[10px] ${isPositive ? "text-[#14AE5C]" : "text-[#EC221F]"}`}
            >
              {isPositive ? (
                <TrendingUp size={12} />
              ) : (
                <TrendingDown size={12} />
              )}
              <span>
                {isPositive ? `+${Math.abs(trend)}%` : `-${Math.abs(trend)}%`}
              </span>
            </div>
            <span className="text-[#757575] text-[10px] whitespace-nowrap">
              {label}
            </span>
          </div>
        </div>
        {showDivider && (
          <div
            className="h-16 w-[1.5px] mx-5 flex-shrink-0 rounded-full"
            style={{ backgroundColor: "#D1D1D6" }}
          />
        )}
      </div>
    );
  });
export default StatCard;
