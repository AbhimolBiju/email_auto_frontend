import { Heart, Menu, MoreHorizontal, Settings, User } from "lucide-react";
import type { LeadRecord } from "../types/types";
import { LeadTableRow } from "./LeadTableRow";

export const ListView: React.FC<{ leads: LeadRecord[] }> = ({ leads }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100">
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-[#2D336B] text-white text-[11px] uppercase font-bold tracking-wider">
          <tr>
            <th className="p-4 w-10 text-center">
              <input type="checkbox" className="accent-indigo-500" />
            </th>
            <th className="p-4 w-10 text-center">
              <Settings size={14} />
            </th>
            <th className="p-4">ID</th>
            <th className="p-4">Start Date</th>
            <th className="p-4">Modified</th>
            <th className="p-4">First Name</th>
            <th className="p-4">Lead Source</th>
            <th className="p-4">Responsible</th>
            <th className="p-4">Phone</th>
            <th className="p-4">Stage</th>
            <th className="p-4 w-28"></th>
          </tr>
        </thead>
        <tbody className="text-[12px]">
          {leads.map((lead) => (
            <tr
              key={lead.id}
              className="border-t border-slate-100 bg-white hover:bg-slate-50/50 transition-colors"
            >
              <td className="p-4 text-center">
                <input type="checkbox" className="accent-indigo-500" />
              </td>
              <td className="p-4 text-center">
                <Menu size={16} className="text-slate-300 mx-auto" />
              </td>
              <td className="p-4 font-bold text-slate-700">{lead.id}</td>
              <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                {lead.startDate}
              </td>
              <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
                {lead.modified}
              </td>
              <td className="p-4 font-bold text-slate-800">{lead.firstName}</td>
              <td className="p-4 max-w-[200px] truncate text-[#3B82F6] font-semibold">
                {lead.leadSource}
              </td>
              <td className="p-4">
                {/* Removed background pill shape from responsible column */}
                <div className="flex items-center gap-2 w-fit">
                  <User size={12} className="text-[#6366F1]" />
                  <span className="font-semibold text-slate-700 whitespace-nowrap">
                    {lead.responsible}
                  </span>
                </div>
              </td>
              <td className="p-4 font-bold whitespace-nowrap text-slate-800">
                {lead.phone}
              </td>
              <td className="p-4">
                <div className="flex flex-col gap-1 w-32">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${lead.progress}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase truncate tracking-tight">
                    {lead.stage}
                  </span>
                </div>
              </td>
              <td className="p-4 pr-6">
                <div className="flex items-center gap-4 justify-end">
                  <Heart
                    size={18}
                    className="text-[#6366F1] cursor-pointer hover:fill-[#6366F1] transition-all"
                  />
                  <MoreHorizontal
                    size={20}
                    className="text-slate-800 cursor-pointer hover:text-slate-900"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
