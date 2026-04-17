import { memo, type FC } from "react";
import type { StatData } from "../types/type";
import { TrendingDown, TrendingUp } from "lucide-react";

interface StatCardProps {
  data: StatData;
  showDivider?: boolean;
}

export const StatCard: FC<StatCardProps> = memo(({ data }) => {
  const { title, value, trend, label, icon: Icon } = data;

  return (
    <div className="relative w-[140px] h-[130px] overflow-hidden rounded-[5px] border border-slate-200 bg-white p-2 shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-[#584FF7]" />
      <div className="flex h-full flex-col items-center justify-between gap-1 pt-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#584FF7]">
          <Icon size={16} />
        </div>

        <div className="text-center">
          <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500 leading-tight">
            {title}
          </h3>
          <p className="mt-1 text-[18px] font-bold leading-none text-slate-900">
            {value}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
              trend > 0
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{trend > 0 ? `+${trend}%` : `${trend}%`}</span>
          </div>
          <span className="max-w-[118px] truncate text-[9px] text-slate-400">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
});
export default StatCard;
