import { LABEL_STYLE } from "../constants/constant";
import type { FormFieldProps } from "../types";

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  children,
  className = "",
}) => (
  <div className={`flex flex-col ${className}`}>
    <label className={LABEL_STYLE}>{label}</label>
    {children}
    {error && (
      <span className="text-[10px] text-red-500 mt-1 font-medium">
        {error.message}
      </span>
    )}
  </div>
);
