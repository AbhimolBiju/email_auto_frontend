import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useLeads, useLeadStats } from "../hooks/useLeads";
import { ListView } from "../components/ListView";
import { LeadGridCard } from "../components/GridCard";
import StatCard from "../components/StatCard";
import { useLeadFilters } from "../hooks/useLeadFilters";

const LeadsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stats = useLeadStats();
  const { data: leads = [], isLoading, isError, error } = useLeads();
  const { searchQuery, viewMode, setSearch, setView } = useLeadFilters();

  const [visibleCount, setVisibleCount] = useState(6);
  const [flash, setFlash] = useState<string>("");

  useEffect(() => {
    const state = location.state as
      | { flash?: { type?: string; message?: string } }
      | null
      | undefined;
    const msg = state?.flash?.message;
    if (msg) {
      setFlash(msg);
      // Clear history state so refresh doesn't show again
      window.history.replaceState({}, document.title);
      const t = window.setTimeout(() => setFlash(""), 2500);
      return () => window.clearTimeout(t);
    }
    return;
  }, [location.state]);

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return leads;
    const q = searchQuery.toLowerCase();
    return leads.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        (l.mobile ?? "").includes(q) ||
        (l.responsible ?? "").toLowerCase().includes(q) ||
        (l.stage ?? "").toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q),
    );
  }, [leads, searchQuery]);

  const visibleLeads = useMemo(
    () => leads.slice(0, visibleCount),
    [leads, visibleCount],
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-[#584FF7] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isError) {
    const detail =
      error instanceof Error
        ? error.message
        : "Request failed (see Network tab).";
    return (
      <div className="flex flex-col items-center justify-center h-64 px-6 text-center">
        <p className="text-red-500 font-semibold text-sm">
          Failed to load leads
        </p>
        <p className="mt-2 text-xs text-slate-500 max-w-md">
          The app now calls your <strong>Django</strong> API, not json-server.
          Confirm{" "}
          <code className="rounded bg-slate-100 px-1">
            python manage.py runserver
          </code>{" "}
          is running, you are <strong>logged in</strong>, and
          <code className="rounded bg-slate-100 px-1">
            VITE_API_URL
          </code> in <code className="rounded bg-slate-100 px-1">.env</code>{" "}
          matches the API (e.g.{" "}
          <code className="rounded bg-slate-100 px-1">
            http://127.0.0.1:8000
          </code>
          ).
        </p>
        <p className="mt-2 text-xs text-slate-400 font-mono">{detail}</p>
      </div>
    );
  }

  const hasMore = visibleCount < leads.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="bg-[#F8FAFC] p-4 sm:p-8">
      <div className="max-w-350 mx-auto">
        {flash ? (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
            {flash}
          </div>
        ) : null}
        <div className="flex overflow-x-auto pb-8 scrollbar-hide justify-between">
          {stats.map((stat, idx) => (
            <StatCard
              key={stat.id}
              data={stat}
              showDivider={idx !== stats.length - 1}
            />
          ))}
        </div>

        {/* Toolbar */}
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-6 border-b border-slate-200">
              <span className="font-bold text-sm border-b-2 pb-3 cursor-pointer text-[#584FF7] border-[#584FF7]">
                Leads
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between mt-6 gap-6">
              {/* Results Count */}
              <div className="text-slate-400 text-xs font-semibold whitespace-nowrap">
                {filtered.length} results found
              </div>

              <div className="flex items-center gap-4 flex-1 max-w-4xl justify-end">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                    size={18}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, mobile, stage..."
                    className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#584FF7]/20"
                  />
                </div>

                <div className="flex items-center gap-2 cursor-pointer whitespace-nowrap group">
                  <span className="text-slate-400 text-sm font-semibold group-hover:text-slate-600">
                    Sort by
                  </span>
                  <ChevronDown size={14} className="text-[#584FF7]" />
                </div>

                <Link to={"/create-lead"}>
                  <button className="bg-[#6B66DA] cursor-pointer text-white px-8 py-2.5 rounded-[10px] text-[14px] font-semibold shadow-sm hover:bg-[#5a55c2] active:scale-95 transition-all whitespace-nowrap">
                    Create Lead
                  </button>
                </Link>
              </div>

              <div className="flex items-center gap-4">
                <SlidersHorizontal
                  size={18}
                  className="text-[#584FF7] cursor-pointer"
                />
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setView("table")}
                    className={`p-2 rounded-lg transition-colors ${viewMode === "table" ? "bg-white text-[#584FF7] shadow-sm" : "text-[#94A3B8]"}`}
                  >
                    <List size={20} />
                  </button>
                  <button
                    onClick={() => setView("kanban")}
                    className={`p-2 rounded-lg transition-colors ${viewMode === "kanban" ? "bg-white text-[#584FF7] shadow-sm" : "text-[#94A3B8]"}`}
                  >
                    <LayoutGrid size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid / Table */}
        {!isLoading &&
          !isError &&
          (viewMode === "kanban" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => navigate(`/leads/${lead.id}`)}
                  className="cursor-pointer"
                >
                  <LeadGridCard lead={lead} />
                </div>
              ))}
            </div>
          ) : (
            <ListView
              leads={visibleLeads}
              onRowClick={(id) => navigate(`/leads/${id}`)}
            />
          ))}

        {hasMore && (
          <div className="mt-14 mb-14 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="flex  items-center justify-center px-10 transition-all cursor-pointer hover:bg-[#f1f1ff] py-3.5 text-[#6C66D2] font-bold rounded-xl border-2 bg-[#F9F9FF] border-[#ECECEF]"
            >
              <span className="text-sm">Load More</span>
            </button>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-2">
            <Search size={32} className="opacity-30" />
            <p className="text-sm font-semibold">No leads match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsPage;
