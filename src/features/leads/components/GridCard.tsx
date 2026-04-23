import { Heart, MoreHorizontal, User } from "lucide-react";
import { StageProgressBar } from "./StageBarProgress";
import {
  STAGE_LABELS,
  getStageIndex,
  formatRelativeTime,
} from "../utils/stageUtils";
import type { Lead } from "../types/types";
import { useToggleFavorite } from "../hooks/useLeads";

export const LeadGridCard: React.FC<{ lead: Lead }> = ({ lead }) => {
  const toggleFav = useToggleFavorite();
  const isFav = !!lead.is_favorite;

  return (
    <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="bg-[#2D336B] text-white px-3 py-1 rounded-full text-[10px] font-bold">
          ID: {lead.id}
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFav.mutate(lead.id);
            }}
            disabled={toggleFav.isPending}
          >
            <Heart
              size={18}
              className={isFav ? "text-[#584FF7]" : "text-slate-300"}
              fill={isFav ? "currentColor" : "none"}
            />
          </button>
          <MoreHorizontal size={20} className="text-slate-900 cursor-pointer" />
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="text-slate-400 text-[10px] font-semibold">Name</span>
        <span className="text-[#1E293B] font-extrabold text-[15px]">
          {lead.name}
        </span>
      </div>

      <div className="flex items-center justify-between border-y border-slate-100 py-3.5 px-1">
        <div className="flex flex-col gap-1 flex-1">
          <span className="text-slate-400 text-[10px] font-semibold">
            Created
          </span>
          <span className="text-[#1E293B] font-bold text-[11px]">
            {formatRelativeTime(lead.created_at)}
          </span>
        </div>
        <div className="h-6 w-px bg-slate-100 mx-2" />
        <div className="flex flex-col gap-1 flex-1 px-1">
          <span className="text-slate-400 text-[10px] font-semibold">
            Modified
          </span>
          <span className="text-[#1E293B] font-bold text-[11px]">
            {formatRelativeTime(lead.modified_at)}
          </span>
        </div>
        <div className="h-6 w-px bg-slate-100 mx-2" />
        <div className="flex flex-col gap-1 flex-1 text-right">
          <span className="text-slate-400 text-[10px] font-semibold">Phone</span>
          <span className="text-[#1E293B] font-bold text-[11px]">
            {lead.mobile}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="text-slate-400 text-[10px] font-semibold">Product</span>
        <span className="text-[#584FF7] text-[11px] font-bold capitalize">
          {lead.product_type}
        </span>
        <span className="text-slate-400 text-[10px] font-medium mt-0.5 capitalize">
          {lead.delivery_channel}
        </span>
      </div>

      <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center bg-slate-50">
            <User size={16} className="text-[#584FF7]" />
          </div>
          <div className="bg-[#2D336B] text-white px-3 py-1 rounded-full text-[10px] font-bold">
            {lead.responsible}
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 w-30">
          <StageProgressBar stageIndex={getStageIndex(lead.stage)} />
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight text-right w-full truncate">
            {STAGE_LABELS[lead.stage]}
          </span>
        </div>
      </div>
    </div>
  );
};
