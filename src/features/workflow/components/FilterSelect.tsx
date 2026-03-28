import { ChevronDown } from "lucide-react";
import type { FilterSelectProps } from "../types";

export const FilterSelect = ({ label, options, width, paddingRight }:FilterSelectProps) => (
  <div className="flex flex-col" style={{ gap: '10px' }}>
    <label className="text-[11px] font-medium text-slate-400 ml-0.5 leading-none">{label}</label>
    <div className="relative">
      <select 
        style={{ 
          width: width, 
          height: '36px',
          paddingTop: '8px',
          paddingRight: paddingRight || '12px',
          paddingBottom: '8px',
          paddingLeft: '10px',
          borderRadius: '4px',
          borderWidth: '1px'
        }}
        className="appearance-none bg-white border border-slate-200 text-[13px] text-slate-600 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer leading-none pr-8"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500 pointer-events-none" />
    </div>
  </div>
);
