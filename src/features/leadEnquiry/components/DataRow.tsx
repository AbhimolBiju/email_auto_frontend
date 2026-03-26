import { cn } from "@/lib/utils";

interface DataRowProps {
  label: string;
  value: string;
  highlight?: boolean;
  fullWidth?: boolean;
}

const DataRow: React.FC<DataRowProps> = ({
  label,
  value,
  highlight,
  fullWidth,
}) => (
  <div
    className={cn(
      "flex flex-col gap-0.5 py-1.5",
      fullWidth ? "col-span-2" : "col-span-1",
    )}
  >
    <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">
      {label}
    </span>
    <span
      className={cn(
        "text-[13px] font-semibold transition-colors",
        highlight ? "text-[#5D5FEF] underline cursor-pointer" : "text-gray-800",
        value === "field is empty" && "text-gray-300 italic font-normal",
      )}
    >
      {value}
    </span>
  </div>
);

export default DataRow;
