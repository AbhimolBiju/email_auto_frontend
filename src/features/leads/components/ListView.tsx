import { Heart, Menu, MoreHorizontal, Settings } from "lucide-react";
import { StageProgressBar } from "./StageBarProgress";
import {
  STAGE_LABELS,
  getStageIndex,
  formatRelativeTime,
} from "../utils/stageUtils";
import type { Lead } from "../types/types";
import { useToggleFavorite } from "../hooks/useLeads";

interface ListViewProps {
  leads: Lead[];
  onRowClick: (id: string) => void;
}

export const ListView: React.FC<ListViewProps> = ({ leads, onRowClick }) => {
  const toggleFav = useToggleFavorite();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead className="bg-[#2D336B] text-white text-[11px] uppercase font-bold tracking-wider">
            <tr>
              <th className="p-4 w-10 text-center">
                <input type="checkbox" className="accent-indigo-500" />
              </th>
              <th className="p-4 w-10 text-center">
                <Settings size={14} />
              </th>
              <th className="p-4">ID</th>
              <th className="p-4">Created</th>
              <th className="p-4">Modified</th>
              <th className="p-4">Name</th>
              <th className="p-4">Product</th>
              <th className="p-4">Responsible</th>
              <th className="p-4">Mobile</th>
              <th className="p-4">Stage</th>
              <th className="p-4 w-28" />
            </tr>
          </thead>
          <tbody className="text-[12px]">
            {leads.map((lead) => {
              const isFav = !!lead.is_favorite;
              return (
                <tr
                  key={lead.id}
                  onClick={() => onRowClick(lead.id)}
                  className="border-t border-slate-100 bg-white hover:bg-slate-50/70 cursor-pointer transition-colors"
                >
                  <td
                    className="p-4 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input type="checkbox" className="accent-indigo-500" />
                  </td>
                  <td className="p-4 text-center">
                    <Menu size={16} className="text-slate-300 mx-auto" />
                  </td>
                  <td className="p-4 font-bold text-slate-700">{lead.id}</td>
                  <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                    {formatRelativeTime(lead.created_at)}
                  </td>
                  <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                    {formatRelativeTime(lead.modified_at)}
                  </td>
                  <td className="p-4 font-bold text-slate-800">{lead.name}</td>
                  <td className="p-4 font-semibold text-[#584FF7] capitalize">
                    {lead.product_type}
                  </td>
                  <td className="p-4 font-semibold text-slate-700">
                    {lead.responsible}
                  </td>
                  <td className="p-4 font-bold text-slate-800">{lead.mobile}</td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1 w-32">
                      <StageProgressBar stageIndex={getStageIndex(lead.stage)} />
                      <span className="text-[10px] text-slate-400 font-bold uppercase truncate">
                        {STAGE_LABELS[lead.stage]}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 pr-6" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-4 justify-end">
                      <button
                        type="button"
                        aria-label={
                          isFav ? "Remove from favorites" : "Add to favorites"
                        }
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
                      <MoreHorizontal
                        size={20}
                        className="text-slate-800 cursor-pointer"
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
