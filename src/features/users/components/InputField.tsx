import { forwardRef } from "react";
import type { InputFieldProps } from "../types/types";

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, ...props }, ref) => (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium text-gray-500">{label}</label>
      <input
        ref={ref}
        className={`w-full px-4 py-2.5 bg-white border rounded-lg outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${error ? "border-red-500" : "border-gray-200 focus:border-indigo-400"}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error.message}
        </span>
      )}
    </div>
  ),
);
InputField.displayName = "InputField";
