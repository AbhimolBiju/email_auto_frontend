import type { StatsCardProps } from "../types/types";

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  iconColor,
  topBorderColor = "bg-[#584FF7]",
}) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm relative overflow-hidden flex flex-col items-center justify-center shrink-0 w-46.25 h-31.25">
    <div className={`absolute top-0 left-0 right-0 h-1.5 ${topBorderColor}`} />
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-[#F5F7FF] flex items-center justify-center mb-1">
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <span className="text-[#64748b] text-[13px] font-medium mb-0.5">
        {title}
      </span>
      <span className="text-[#334155] text-2xl font-extrabold leading-none">
        {value}
      </span>
    </div>
  </div>
);
