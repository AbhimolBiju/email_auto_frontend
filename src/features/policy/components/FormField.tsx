export const FormField = ({ label, children, className }) => (
  <div className={cn("space-y-1.5 flex flex-col", className)}>
    <label className="text-[13px] font-semibold text-slate-600">{label}</label>
    {children}
  </div>
);
