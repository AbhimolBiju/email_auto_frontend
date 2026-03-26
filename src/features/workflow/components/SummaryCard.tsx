import type { SummaryCardProps } from "../types";

export const SummaryCard = ({ icon: Icon, label, value, colorClass }:SummaryCardProps) => (
  <div 
    style={{ width: '160px', height: '90px' }}
    className="bg-white rounded-[12px] shadow-sm border border-slate-100 flex flex-col items-center justify-center flex-shrink-0 transition-all hover:shadow-md"
  >
    <div className={`p-1.5 rounded-full mb-1 ${colorClass.bg}`}>
      <Icon className={`w-4 h-4 ${colorClass.text}`} />
    </div>
    <span className="text-slate-500 text-[11px] font-medium text-center leading-tight px-2">{label}</span>
    <span className="text-xl font-bold text-slate-800 leading-none mt-1">{value}</span>
  </div>
);