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
  Plus,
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
// import { BRAND_COLOR } from "../constants/GlobalConst";

export const LeadDashboard: React.FC = () => {
  const { stats, leads } = useLeadData();
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");
  // Changed initial state to 6 as requested
  const [visibleCount, setVisibleCount] = useState(6);

  // Derived data based on current limit
  const visibleLeads = useMemo(
    () => leads.slice(0, visibleCount),
    [leads, visibleCount],
  );
  const hasMore = visibleCount < leads.length;

  const handleLoadMore = () => {
    // Increments by 6 each time to maintain the requested layout pattern
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Stats */}
        <div className="flex overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex flex-nowrap items-stretch justify-center mx-auto">
            {stats.map((stat, idx) => (
              <StatCard
                key={stat.id}
                data={stat}
                showDivider={idx !== stats.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Filters/Nav */}
        <div className="mb-8">
          <div className="flex items-center gap-6 border-b border-slate-200">
            <span className="font-bold text-sm border-b-2 pb-3 cursor-pointer text-[#584FF7] border-[#584FF7]">
              Leads
            </span>
            <span className="text-slate-400 font-semibold text-sm pb-3 cursor-pointer">
              Tasks
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between mt-6 gap-6">
            <div className="text-slate-400 text-xs font-semibold">
              {leads.length} results found
            </div>

            <div className="flex items-center gap-4 flex-1 justify-center max-w-2xl">
              <div className="relative w-full max-w-md">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search leads..."
                  className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 shadow-sm"
                />
              </div>
              <div className="flex items-center gap-1.5 cursor-pointer">
                <span className="text-slate-400 text-sm font-semibold">
                  Sort by
                </span>
                <ChevronDown size={14} className="text-[#584FF7]" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <SlidersHorizontal
                size={18}
                className="text-[#584FF7] cursor-pointer"
              />
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg ${viewMode === "list" ? "bg-white shadow-sm text-[#584FF7]" : "text-[#94A3B8]"}`}
                >
                  <List size={20} />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-white shadow-sm text-[#584FF7]" : "text-[#94A3B8]"}`}
                >
                  <LayoutGrid size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in">
              {visibleLeads.map((lead) => (
                <LeadGridCard key={lead.id} lead={lead} />
              ))}
            </div>
          ) : (
            <ListView leads={visibleLeads} />
          )}

          {hasMore && (
            <div className="mt-14 mb-14 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="flex items-center justify-center gap-3 w-full max-w-[280px] py-3.5 text-[#584FF7] font-bold rounded-xl border-2 bg-white transition-all hover:bg-indigo-50 border-[#584FF7]"
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#584FF7]">
                  <Plus size={16} className="text-white" strokeWidth={3} />
                </div>
                <span className="text-sm">Load More</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fade-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LeadDashboard;
