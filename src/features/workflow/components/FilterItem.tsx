import { ChevronDown } from "lucide-react";
import type { FilterItemProps } from "../types/types";
import type {
  Key,
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  ReactPortal,
  FC,
} from "react";

export const FilterItem: FC<FilterItemProps> = ({
  label,
  options,
  defaultValue,
}) => (
  <div className="flex flex-col shrink-0 min-w-[140px] xl:min-w-[155px]">
    <label className="text-[11px] text-gray-400 font-medium mb-1.5">
      {label}
    </label>
    <div className="relative">
      <select className="w-full bg-white border border-[#E5E7EB] rounded-md py-1.5 pl-3 pr-8 text-[13px] font-medium text-gray-600 appearance-none focus:outline-none focus:border-indigo-300 transition-colors">
        <option value={defaultValue}>{defaultValue}</option>
        {options.map((opt, index) => (
          <option key={index} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#514EF3] pointer-events-none" />
    </div>
  </div>
);
