import { forwardRef } from "react";
import type { SelectFieldProps } from "../types/types";
import { ChevronDown } from "lucide-react";

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, options, error, ...props }, ref) => (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label className="text-sm font-medium text-gray-500">{label}</label>
      <div className="relative">
        <select
          ref={ref}
          className={`w-full px-4 py-2.5 bg-white border rounded-lg outline-none appearance-none transition-all focus:ring-2 focus:ring-indigo-100 ${error ? "border-red-500" : "border-gray-200 focus:border-indigo-400"}`}
          {...props}
        >
          <option value="">Select...</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error.message}
        </span>
      )}
    </div>
  ),
);
SelectField.displayName = "SelectField";
