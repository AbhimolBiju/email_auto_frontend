import { cn } from "@/lib/utils";
import React from "react";

// components/ui/Input.tsx
import { forwardRef } from "react";
import { type FieldError } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: FieldError;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <div className="relative">
        <input
          ref={ref}
          className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all
            ${error ? "border-red-500 focus:ring-red-500" : "border-slate-200"}
            ${className || ""}`}
          {...props}
        />
        {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";
