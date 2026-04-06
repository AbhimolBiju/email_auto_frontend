import type { StatData } from "@/features/workflow/types";
import { AlertCircle, CheckCircle2, Clock, DollarSign } from "lucide-react";


export const SummaryCard: React.FC<{ stat: StatData }> = ({ stat }) => {
  const renderIcon = () => {
    const iconClass = "w-4 h-4 text-[#7472CC]";
    switch(stat.type) {
      case 'revenue': return <DollarSign className={iconClass} />;
      case 'paid': return <CheckCircle2 className={iconClass} />;
      case 'pending': return <Clock className={iconClass} />;
      case 'overdue': return <AlertCircle className={iconClass} />;
      default: return null;
    }
  };

  return (
    <div className="flex-1 bg-white rounded-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] overflow-hidden relative group transition-all hover:shadow-md">
      <div style={{ width: '100%', height: '7px', background: '#584FF7' }} className="absolute top-0 left-0" />
      <div className="h-full flex flex-col items-center justify-center p-2 pt-3">
        <div className="w-8 h-8 rounded-full bg-[#F5F7FF] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
          {renderIcon()}
        </div>
        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">{stat.title}</p>
        <h3 className="text-[14px] font-bold text-[#333333] leading-tight">{stat.value}</h3>
      </div>
    </div>
  );
};