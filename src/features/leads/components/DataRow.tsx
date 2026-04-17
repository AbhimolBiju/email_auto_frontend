import { cn } from "@/lib/utils";

interface DataRowProps {
  label?: string;
  value: string;
  highlight?: boolean;
  fullWidth?: boolean;
  isLarge?: boolean;
  subValue?: string;
}

const DataRow: React.FC<DataRowProps> = ({
  label,
  value,
  highlight,
  fullWidth,
  isLarge,
  subValue,
}) => (
  <div
    className={cn(
      "flex flex-col gap-0.5 py-1.5",
      fullWidth ? "col-span-2" : "col-span-1",
    )}
  >
    {label && (
      <span className="text-[12px] text-gray-400 font-medium">{label}</span>
    )}
    <div className="flex flex-col">
      <span
        className={cn(
          "font-bold transition-colors leading-tight",
          isLarge ? "text-[18px] text-black" : "text-[15px]",
          highlight
            ? "text-[#3B82F6] underline cursor-pointer"
            : "text-gray-800",
          value === "field is empty" && "text-gray-300 font-normal italic",
        )}
      >
        {value}
      </span>
      {subValue && (
        <span
          className={cn(
            "text-[15px] font-bold text-[#3B82F6] underline cursor-pointer leading-tight mt-1",
          )}
        >
          {subValue}
        </span>
      )}
    </div>
  </div>
);

export default DataRow;
