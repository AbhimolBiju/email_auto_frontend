export const Input = ({ className, ...props }) => (
  <input
    className={cn(
      "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all",
      className,
    )}
    {...props}
  />
);
