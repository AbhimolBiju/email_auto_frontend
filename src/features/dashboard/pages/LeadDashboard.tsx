import React, { useMemo, useState } from "react";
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
  User,
  Users,
} from "lucide-react";
import { LeadCard } from "../components/LeadCard";
import { GridView } from "../components/GridView";
import { ListView } from "../components/ListView";
import { LeadGridCard } from "../components/GridCard";

const LeadDashboard: React.FC = () => {
  const { stats, leads } = useLeadData();
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-6 lg:p-8 font-sans">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Stats Section */}
        <div className="flex overflow-x-auto pb-8 scrollbar-hide items-center">
          <div className="flex flex-nowrap items-center">
            {stats.map((stat, idx) => (
              <StatCard
                key={stat.id}
                data={stat}
                showDivider={idx !== stats.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Dashboard Navigation */}
        <div className="flex flex-col mb-6">
          <div className="flex items-center gap-4 border-b border-slate-200 pb-2">
            <span className="text-[#6366F1] font-bold text-sm border-b-2 border-[#6366F1] pb-2 cursor-pointer">
              Leads
            </span>
          </div>

          {/* Main Toolbar */}
          <div className="flex items-center justify-between mt-6 gap-2">
            <div className="text-slate-400 text-[13px] font-medium min-w-[120px]">
              {leads.length} results found
            </div>

            <div className="flex items-center gap-4 flex-1 justify-center max-w-2xl">
              <div className="relative group w-[320px]">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#6366F1] transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full pl-12 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/10 focus:border-[#6366F1] shadow-sm transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors group">
                <span className="text-slate-400 text-sm group-hover:text-slate-600">
                  Sort by
                </span>
                <ChevronDown size={14} className="text-[#6366F1]" />
              </div>
            </div>

            <div className="flex items-center gap-4 min-w-[160px] justify-end">
              <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
                <SlidersHorizontal
                  size={18}
                  className="text-[#6366F1] cursor-pointer hover:scale-110 transition-transform"
                />
                <div className="h-4 w-px bg-slate-200" />

                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded transition-all ${viewMode === "list" ? "text-[#6366F1] bg-[#6366F1]/10" : "text-slate-300 hover:text-slate-400"}`}
                >
                  <List size={22} />
                </button>

                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded transition-all ${viewMode === "grid" ? "text-[#6366F1] bg-[#6366F1]/10" : "text-slate-300 hover:text-slate-400"}`}
                >
                  <LayoutGrid size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic View Content */}
        <div className="mt-2">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
              {leads.map((lead) => (
                <LeadGridCard key={lead.id} lead={lead} />
              ))}
            </div>
          ) : (
            <ListView leads={leads} />
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { height: 0; width: 0; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fade-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LeadDashboard;
