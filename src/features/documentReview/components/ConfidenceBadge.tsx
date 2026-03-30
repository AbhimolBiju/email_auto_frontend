export const ConfidenceBadge = ({ value }: { value: number }) => {
  let colorClass = "bg-[#22c55e]";
  if (value < 75) colorClass = "bg-[#ef4444]";
  else if (value < 90) colorClass = "bg-[#f59e0b]";

  return (
    <span
      className={`${colorClass} text-white px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center justify-center min-w-[50px] shadow-sm`}
    >
      {value}%
    </span>
  );
};
