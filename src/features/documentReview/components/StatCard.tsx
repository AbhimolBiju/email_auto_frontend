export const StatCard = ({
  title,
  value,
  icon: Icon,
  iconColor,
}: {
  title: string;
  value: string | number;
  icon: any;
  iconColor: string;
}) => (
  <div
    style={{ width: "160px", height: "90px", borderRadius: "10px" }}
    className="bg-white shadow-sm border border-slate-200 flex flex-col items-center justify-center transition-all hover:shadow-md shrink-0"
  >
    <div className="bg-slate-50 p-1.5 rounded-lg mb-1 border border-slate-100">
      <Icon className={`w-4 h-4 ${iconColor}`} />
    </div>
    <span className="text-slate-500 text-[10px] font-medium mb-0.5">
      {title}
    </span>
    <span className="text-lg font-bold text-slate-800 tracking-tight leading-none">
      {value}
    </span>
  </div>
);
