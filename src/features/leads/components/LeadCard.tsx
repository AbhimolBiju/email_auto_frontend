import { Heart, MoreHorizontal, User } from "lucide-react";
import type { LeadRecord } from "../types/types";

export const LeadCard: React.FC<{ lead: LeadRecord }> = ({ lead }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col gap-4">
      {/* Top Header Row */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Heart size={18} className="text-[#6366F1] cursor-pointer" />
          <MoreHorizontal size={20} className="text-slate-800 cursor-pointer" />
        </div>
      </div>

      {/* Name Section */}
      <div className="flex flex-col gap-0.5 mt-1">
        <span className="text-slate-400 text-[11px]">First Name:</span>
        <span className="text-slate-800 font-bold text-[16px]">
          {lead.firstName}
        </span>
      </div>

      {/* Details Grid */}
      <div className="flex items-start justify-between border-b border-slate-100 pb-3">
        <div className="flex flex-col gap-1">
          <span className="text-slate-400 text-[11px]">Start Date</span>
          <span className="text-slate-800 font-bold text-[12px]">
            {lead.startDate}
          </span>
        </div>
        <div className="flex flex-col gap-1 px-4">
          <span className="text-slate-400 text-[11px]">Modified</span>
          <span className="text-slate-800 font-bold text-[12px]">
            {lead.modified}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-slate-400 text-[11px]">Phone</span>
          <span className="text-slate-800 font-bold text-[12px]">
            {lead.phone}
          </span>
        </div>
      </div>

      {/* Source Section */}
      <div className="flex flex-col gap-1">
        <span className="text-slate-400 text-[11px]">Lead Source</span>
        <span className="text-[#3B82F6] text-[12px] font-medium leading-tight line-clamp-2">
          {lead.leadSource}
        </span>
        <span className="text-slate-400 text-[11px] mt-0.5">
          {lead.sourceUrl}
        </span>
      </div>

      {/* Footer Section */}
      <div className="mt-2 pt-3 border-t border-slate-100 flex items-end justify-between">
        {/* Responsible Party */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-[#6366F1]">
            <User size={18} />
          </div>
          <div className="bg-[#2D336B] text-white px-3 py-1 rounded-full text-[11px] font-medium">
            {lead.responsible}
          </div>
        </div>

        {/* Stage Progress */}
        <div className="flex flex-col items-end gap-1.5 w-[140px]">
          <div className="h-[6px] w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full ${lead.progress === 100 ? "bg-emerald-400" : lead.progress < 25 ? "bg-rose-400" : "bg-[#4ADE80]"}`}
              style={{ width: `${lead.progress}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            {lead.stage}
          </span>
        </div>
      </div>
    </div>
  );
};
