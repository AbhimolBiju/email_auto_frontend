import type { ReactNode } from "react";

export const Badge = ({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "success" | "info";
}) => {
  const variants = {
    default: "bg-slate-100 text-slate-600",
    success: "bg-emerald-500 text-white",
    info: "bg-indigo-500 text-white",
  };
  return (
    <span
      className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${variants[variant]}`}
    >
      {children}
    </span>
  );
};
