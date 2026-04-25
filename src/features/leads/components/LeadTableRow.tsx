import { Menu, User } from "lucide-react";
import type { LeadRecord } from "../types/types";

export const LeadTableRow: React.FC<{ lead: LeadRecord; idx: number }> = ({
  lead,
  idx,
}) => (
  <tr
    className={`border-t border-slate-100 hover:bg-slate-50 transition-colors ${idx % 2 === 0 ? "bg-slate-50/50" : "bg-white"}`}
  >
    <td className="p-4 text-center">
      <input type="checkbox" className="accent-indigo-500 cursor-pointer" />
    </td>
    <td className="p-4 text-center">
      <Menu
        size={16}
        className="text-slate-300 cursor-pointer mx-auto hover:text-indigo-500"
      />
    </td>
    <td className="p-4 font-bold text-slate-700">{lead.id}</td>
    <td className="p-4 text-slate-600">{lead.startDate}</td>
    <td className="p-4 text-slate-600">{lead.modified}</td>
    <td className="p-4 font-bold text-slate-800">{lead.firstName}</td>
    <td className="p-4 max-w-[200px] truncate text-[#3B82F6] font-medium cursor-pointer hover:underline">
      {lead.leadSource}
    </td>
    <td className="p-4">
      <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full w-fit">
        <User size={12} className="text-[#6366F1]" />
        <span className="font-medium text-slate-700 whitespace-nowrap">
          {lead.responsible}
        </span>
      </div>
    </td>
    <td className="p-4 font-bold text-slate-700 whitespace-nowrap">
      {lead.phone}
    </td>
    <td className="p-4">
      <div className="flex flex-col gap-1 w-32">
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#6366F1]"
            style={{ width: `${lead.progress}%` }}
          />
        </div>
        <span className="text-[10px] text-slate-400 font-bold uppercase truncate">
          {lead.stage}
        </span>
      </div>
    </td>
  </tr>
);
