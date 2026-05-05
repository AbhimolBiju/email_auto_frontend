import { Loader2 } from "lucide-react";
import type { ButtonProps } from "../types/types";

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  isLoading,
  children,
  ...props
}) => {
  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-indigo-300",
    secondary: "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-500",
  };

  return (
    <button
      className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};
