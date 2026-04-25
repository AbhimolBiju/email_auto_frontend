import React from "react";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => (
  <input
    ref={ref}
    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-900 disabled:bg-slate-50 disabled:text-slate-500 font-sans text-sm font-semibold leading-5 tracking-[0.03em]"
    {...props}
  />
));
Input.displayName = "Input";
