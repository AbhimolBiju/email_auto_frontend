import type { ConfidenceBadgeProps } from "../types/types";

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ score }) => {
  let bgColor = "bg-[#3CCB6B]";
  if (score < 70) bgColor = "bg-[#FF5C5C]";
  else if (score < 90) bgColor = "bg-[#FFB84D]";

  return (
    <div
      className={`${bgColor} text-white px-3 py-0.5 rounded-full inline-flex items-center justify-center`}
    >
      <span className="text-[11px] font-bold tracking-tight">{score}%</span>
    </div>
  );
};
