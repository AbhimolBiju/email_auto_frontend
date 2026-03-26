import React, { useMemo } from "react";
import { useLeadData } from "../hooks/useLeadData";
import StatCard from "../components/StatCard";
import {
  ChevronDown,
  Heart,
  LayoutGrid,
  List,
  Menu,
  MoreHorizontal,
  Search,
  Settings,
  SlidersHorizontal,
  Users,
} from "lucide-react";

export const LeadDashboard: React.FC = () => {
  const { stats, leads } = useLeadData();

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] p-4 md:p-6 lg:p-8 font-sans"
      dir="ltr"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Statistics Grid - Better Spacing */}
        <div className="flex flex-nowrap overflow-x-auto gap-4 pb-8 scrollbar-hide">
          {stats.map((stat) => (
            <StatCard key={stat.id} data={stat} />
          ))}
        </div>

        {/* Toolbar & Filter Section - Precisely Aligned */}
        <div className="bg-white rounded-t-xl border-x border-t border-slate-200 p-1">
          <div className="flex flex-col px-4 pt-4 pb-2">
            {/* Active Tab */}
            <div className="flex">
              <div className="relative pb-3">
                <span className="text-indigo-600 font-semibold text-sm px-1 cursor-pointer">
                  Leads
                </span>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
              </div>
            </div>

            {/* Main Action Bar */}
            <div className="flex items-center justify-between mt-4 pb-2">
              <div className="text-slate-500 text-[13px] font-medium">
                {leads.length} results found
              </div>

              <div className="flex items-center gap-6">
                {/* Search - Matches Screenshot shape */}
                <div className="relative">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-80 pl-11 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                  />
                </div>

                {/* Sort dropdown */}
                <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
                  <span className="text-slate-500 text-sm">Sort by</span>
                  <ChevronDown size={14} className="text-indigo-600" />
                </div>

                {/* View Controls Group */}
                <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
                  <SlidersHorizontal
                    size={18}
                    className="text-indigo-500 cursor-pointer hover:text-indigo-700"
                    // title="Filters"
                  />
                  <div className="h-4 w-px bg-slate-200" />
                  <List
                    size={20}
                    className="text-indigo-400 cursor-pointer hover:text-indigo-600"
                  />
                  <LayoutGrid
                    size={20}
                    className="text-indigo-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table Section - Clean Alignment */}
        <div className="bg-white border-x border-b border-slate-200 rounded-b-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead className="bg-[#2D336B] text-white text-[11px] uppercase tracking-wider font-bold">
                <tr>
                  <th className="py-4 px-5 w-12 text-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-400 accent-indigo-500"
                    />
                  </th>
                  <th className="py-4 px-2 w-10 text-center">
                    <Settings size={14} className="opacity-80 mx-auto" />
                  </th>
                  <th className="py-4 px-4">ID</th>
                  <th className="py-4 px-4">Start Date</th>
                  <th className="py-4 px-4">Modified</th>
                  <th className="py-4 px-4">First Name</th>
                  <th className="py-4 px-4">Lead Source</th>
                  <th className="py-4 px-4 text-center">Responsible</th>
                  <th className="py-4 px-4">Phone</th>
                  <th className="py-4 px-4">Stage</th>
                  <th className="py-4 px-6 w-24"></th>
                </tr>
              </thead>
              <tbody className="text-slate-600 text-[12px]">
                {leads.map((lead, idx) => (
                  <tr
                    key={lead.id}
                    className={`border-t border-slate-100 transition-colors group ${idx % 2 === 0 ? "bg-[#F9FAFF]" : "bg-white"} hover:bg-indigo-50/30`}
                  >
                    <td className="py-4 px-5 text-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 accent-indigo-500"
                      />
                    </td>
                    <td className="py-4 px-2 text-center">
                      <Menu
                        size={16}
                        className="text-indigo-400/60 cursor-pointer mx-auto group-hover:text-indigo-600"
                      />
                    </td>
                    <td className="py-4 px-4 font-semibold text-slate-800 tracking-tight">
                      {lead.id}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap text-slate-500">
                      {lead.startDate}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap text-slate-500">
                      {lead.modified}
                    </td>
                    <td className="py-4 px-4 font-bold text-slate-700">
                      {lead.firstName}
                    </td>
                    <td className="py-4 px-4 max-w-[300px]">
                      <div className="text-blue-600 font-medium cursor-pointer hover:underline truncate">
                        {lead.leadSource}
                      </div>
                      <div className="text-slate-400 text-[10px] mt-0.5">
                        {lead.sourceUrl}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5 justify-center">
                        <div className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 border border-indigo-100 shrink-0">
                          <Users size={14} />
                        </div>
                        <span className="whitespace-nowrap font-medium">
                          {lead.responsible}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-slate-800 font-bold whitespace-nowrap">
                        {lead.phone}
                      </div>
                      <div className="text-blue-500 text-[11px] font-medium cursor-pointer hover:underline mt-0.5">
                        more 1
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-1.5 w-36">
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                          <div
                            className={`h-full transition-all duration-700 ease-out ${
                              lead.progress === 100
                                ? "bg-emerald-400"
                                : lead.progress < 20
                                  ? "bg-rose-400"
                                  : "bg-indigo-500"
                            }`}
                            style={{ width: `${lead.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight whitespace-nowrap">
                          {lead.stage}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                        <Heart
                          size={16}
                          className="text-indigo-500 cursor-pointer hover:fill-indigo-500"
                        />
                        <MoreHorizontal
                          size={20}
                          className="text-slate-400 cursor-pointer hover:text-slate-600"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom spacer for scroll */}
        <div className="h-12" />
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          height: 6px;
          width: 6px;
        }
        .scrollbar-hide::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-hide::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 10px;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: thin;
        }
      `}</style>
    </div>
  );
};
export default LeadDashboard;
