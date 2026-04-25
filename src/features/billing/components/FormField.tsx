import { type ReactNode } from "react";
import { type FieldError } from "react-hook-form";

export interface FormFieldProps {
  label: string;
  error?: FieldError;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  error: _error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
