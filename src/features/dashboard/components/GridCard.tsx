import { Heart, MoreHorizontal, User } from "lucide-react";
import type { LeadRecord } from "../types/types";
// import { BRAND_COLOR } from "../constants/GlobalConst";

export const LeadGridCard: React.FC<{ lead: LeadRecord }> = ({ lead }) => (
  <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-4">
    {/* Header: ID and Actions */}
    <div className="flex justify-between items-center">
      <div className="bg-[#2D336B] text-white px-3 py-1 rounded-full text-[10px] font-bold">
        ID: {lead.id}
      </div>
      <div className="flex items-center gap-2.5">
        <Heart size={18} className="text-[#584FF7] cursor-pointer" />
        <MoreHorizontal size={20} className="text-slate-900 cursor-pointer" />
      </div>
    </div>

    {/* Name Section */}
    <div className="flex flex-col gap-0.5">
      <span className="text-slate-400 text-[10px] font-semibold">
        First Name:
      </span>
      <span className="text-[#1E293B] font-extrabold text-[15px]">
        {lead.firstName}
      </span>
    </div>

    {/* Metadata Section: Dates & Phone */}
    <div className="flex items-center justify-between border-y border-slate-100 py-3.5 px-1">
      <div className="flex flex-col gap-1 flex-1">
        <span className="text-slate-400 text-[10px] font-semibold">
          Start Date
        </span>
        <span className="text-[#1E293B] font-bold text-[11px]">
          {lead.startDate}
        </span>
      </div>
      <div className="h-6 w-px bg-slate-100 mx-2" />
      <div className="flex flex-col gap-1 flex-1 px-1">
        <span className="text-slate-400 text-[10px] font-semibold">
          Modified
        </span>
        <span className="text-[#1E293B] font-bold text-[11px]">
          {lead.modified}
        </span>
      </div>
      <div className="h-6 w-px bg-slate-100 mx-2" />
      <div className="flex flex-col gap-1 flex-1 text-right">
        <span className="text-slate-400 text-[10px] font-semibold">Phone</span>
        <span className="text-[#1E293B] font-bold text-[11px]">
          {lead.phone}
        </span>
      </div>
    </div>

    {/* Source Section */}
    <div className="flex flex-col gap-0.5">
      <span className="text-slate-400 text-[10px] font-semibold">
        Lead Source
      </span>
      <span className="text-[#584FF7] text-[11px] font-bold leading-tight line-clamp-2">
        {lead.leadSource}
      </span>
      <span className="text-slate-400 text-[10px] font-medium mt-0.5">
        {lead.sourceUrl}
      </span>
    </div>

    {/* Footer Section: Responsible & Progress */}
    <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center bg-slate-50">
          <User size={16} className="text-[#584FF7]" />
        </div>
        <div className="bg-[#2D336B] text-white px-3 py-1 rounded-full text-[10px] font-bold">
          {lead.responsible}
        </div>
      </div>

      <div className="flex flex-col items-end gap-1.5 w-[120px]">
        <div className="h-[5px] w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[#584FF7]"
            style={{ width: `${lead.progress}%` }}
          />
        </div>
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight text-right w-full truncate">
          {lead.stage}
        </span>
      </div>
    </div>
  </div>
);
