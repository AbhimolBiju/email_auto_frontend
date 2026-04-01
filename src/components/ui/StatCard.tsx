import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  iconColor?: string;
  trend?: number;
  label?: string;
  showDivider?: boolean;
}

export const StatCard: React.FC<StatCardProps> = React.memo(
  ({
    title,
    value,
    icon: Icon,
    iconColor = "text-[#584FF7]",
    trend,
    label = "from last month",
    showDivider = false,
  }) => {
    return (
      <React.Fragment>
        {/* Main Card */}
        <div className="relative bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col items-center justify-between py-4 px-3  w-[140px] h-[120px] sm:w-[160px] sm:h-[130px] flex-shrink-0">
          {/* Purple top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-xl bg-[#584FF7]" />

          {/* Icon */}
          <div className={iconColor}>
            <Icon size={20} />
          </div>

          {/* Title and Value */}
          <div className="text-center w-full px-1">
            <h3 className="font-medium text-[10px] sm:text-[11px] mb-0.5 text-[#584FF7]">
              {title}
            </h3>
            <p className="text-[#584FF7] font-bold text-base sm:text-lg leading-none">
              {value}
            </p>
          </div>

          {/* Trend + Label */}
          {trend !== undefined && (
            <div className="flex flex-col items-center">
              <div
                className={`flex items-center gap-1 font-bold text-[9px] sm:text-[10px] ${
                  trend > 0 ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {trend > 0 ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                <span>{trend > 0 ? `+${trend}%` : `${trend}%`}</span>
              </div>
              <span className="text-slate-400 text-[9px] sm:text-[10px]">
                {label}
              </span>
            </div>
          )}
        </div>

        {/* Divider - with proper gap control */}
        {showDivider && (
          <div className="hidden md:flex items-center justify-center min-w-[30px] max-w-[30px]">
            <div className="h-14 w-[1.5px] rounded-full bg-[#D1D1D6]" />
          </div>
        )}
      </React.Fragment>
    );
  },
);

export default StatCard;
