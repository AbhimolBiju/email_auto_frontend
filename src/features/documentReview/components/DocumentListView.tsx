import { useMemo, useState } from "react";
import type { DocumentRecord } from "../types/types";
import { MOCK_DATA } from "../constants/mockdata";
import { StatCard } from "./Statcard";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  FileEdit,
  FileText,
  FileX,
  Search,
  Settings2,
} from "lucide-react";
import { ConfidenceBadge } from "./ConfidenceBadge";
import { StatusBadge } from "./StatusBadge";

export const DocumentListView = ({
  onActionClick,
}: {
  onActionClick: (doc: DocumentRecord) => void;
}) => {
  const [activeTab, setActiveTab] = useState("All Documents");
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("7 days");
  const [visibleCount, setVisibleCount] = useState(5);

  const tabs = [
    "All Documents",
    "Pending Review",
    "Low-Confidence",
    "Verified",
    "Rejected",
  ];
  const timeOptions = ["7 days", "30 days", "90 days", "This Year"];

  const filteredData = useMemo(() => {
    return MOCK_DATA.filter((item) => {
      const matchesSearch =
        item.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      if (activeTab === "All Documents") return matchesSearch;

      const statusKey = activeTab.toLowerCase().replace(" review", "");
      return matchesSearch && item.status.replace("-", " ") === statusKey;
    });
  }, [activeTab, searchQuery]);

  const visibleData = useMemo(
    () => filteredData.slice(0, visibleCount),
    [filteredData, visibleCount],
  );
  const handleLoadMore = () => setVisibleCount((prev) => prev + 5);
  const hasMore = visibleCount < filteredData.length;

  return (
    <div className="min-h-screen bg-[#e9eff6] p-4 md:p-6 font-sans text-slate-900">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-6">
          <h1 className="text-lg font-bold text-slate-700">
            Document Review & OCR Validation
          </h1>
          <p className="text-sm text-slate-500">
            Automated document extraction and validation with manual review
            queue
          </p>
        </div>

        <div className="flex gap-[10px] mb-6">
          {timeOptions.map((option) => (
            <button
              key={option}
              onClick={() => {
                setTimeFilter(option);
                setVisibleCount(5);
              }}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all border ${
                timeFilter === option
                  ? "bg-[#6C66D2] text-white border-[#6C66D2] shadow-sm"
                  : "bg-white text-[#6C66D2] border-[#6C66D2] hover:bg-[#6C66D2]/5 shadow-sm"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-[15px] mb-[15px]">
          <StatCard
            title="Total Documents"
            value={MOCK_DATA.length}
            icon={FileText}
            iconColor="text-[#6C66D2]"
          />
          <StatCard
            title="Verified"
            value={MOCK_DATA.filter((d) => d.status === "verified").length}
            icon={CheckCircle2}
            iconColor="text-emerald-500"
          />
          <StatCard
            title="Pending Review"
            value={MOCK_DATA.filter((d) => d.status === "pending").length}
            icon={Clock}
            iconColor="text-orange-400"
          />
          <StatCard
            title="Rejected"
            value={MOCK_DATA.filter((d) => d.status === "rejected").length}
            icon={FileX}
            iconColor="text-red-400"
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 overflow-hidden">
          <h2 className="text-sm font-semibold text-slate-600 mb-6">
            Document Queue
          </h2>

          <div
            style={{
              width: "526px",
              height: "35px",
              gap: "10px",
              paddingTop: "3px",
              paddingRight: "11px",
              paddingBottom: "2px",
              paddingLeft: "3px",
              borderRadius: "6px",
            }}
            className="flex items-center bg-[#6C66D2] mb-6 shadow-sm overflow-hidden"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setVisibleCount(5);
                }}
                className={`h-full flex-1 flex items-center justify-center px-1 text-[11px] font-bold transition-all rounded-[4px] ${
                  activeTab === tab
                    ? "bg-white text-[#6C66D2]"
                    : "bg-transparent text-white hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <span className="text-xs text-slate-500 font-bold self-start pl-1 md:self-center">
              {filteredData.length} results found
            </span>
            <div className="flex-1 flex justify-center">
              <div className="relative w-full max-w-[430px]">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-[22px] h-[22px] text-[#6C66D2] stroke-[2.5]" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(5);
                  }}
                  className="w-full h-[46px] pl-[56px] pr-6 bg-white border border-[#e2e8f0] rounded-full text-[15px] text-[#a0aec0] placeholder-[#a0aec0] focus:outline-none focus:ring-1 focus:ring-[#6C66D2]/20"
                />
              </div>
            </div>
            <button className="text-[#6C66D2] p-2 hover:bg-indigo-50 rounded-md transition-colors">
              <Settings2 className="w-6 h-6" />
            </button>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2E2E71] text-white text-[11px] uppercase tracking-widest font-bold">
                  <th className="p-4 w-12">
                    <input
                      type="checkbox"
                      className="rounded border-none accent-[#6C66D2]"
                    />
                  </th>
                  <th className="p-4">Document-ID</th>
                  <th className="p-4">Lead-ID</th>
                  <th className="p-4">First Name</th>
                  <th className="p-4">Document Type</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Upload Date</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-[12px]">
                {visibleData.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={`border-b border-slate-100 hover:bg-indigo-50/30 transition-colors ${idx % 2 !== 0 ? "bg-[#fcfdfe]" : ""}`}
                  >
                    <td className="p-4">
                      <input
                        type="checkbox"
                        className="rounded border-slate-300 accent-[#6C66D2]"
                      />
                    </td>
                    <td className="p-4 text-slate-600 font-medium">{row.id}</td>
                    <td className="p-4 text-slate-500">{row.leadId}</td>
                    <td className="p-4 text-slate-800 font-bold">
                      {row.firstName}
                    </td>
                    <td className="p-4 text-slate-600">{row.documentType}</td>
                    <td className="p-4 text-slate-600">{row.product}</td>
                    <td className="p-4 text-slate-500">{row.uploadDate}</td>
                    <td className="p-4">
                      <ConfidenceBadge value={row.confidence} />
                    </td>
                    <td className="p-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onActionClick(row)}
                          className="p-1.5 text-slate-400 hover:text-[#6C66D2] hover:bg-white rounded-full shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {(row.status === "pending" ||
                          row.status === "low-confidence") && (
                          <>
                            <button
                              onClick={() => onActionClick(row)}
                              className="p-1.5 text-emerald-500 hover:bg-white rounded-full shadow-sm"
                            >
                              <FileEdit className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-red-400 hover:bg-white rounded-full shadow-sm">
                              <FileX className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {hasMore && (
            <div className="flex justify-center pb-4">
              <button
                onClick={handleLoadMore}
                className="flex items-center gap-2 px-8 py-2.5 bg-white border border-[#6C66D2] text-[#6C66D2] text-xs font-bold rounded-full hover:bg-[#6C66D2] hover:text-white transition-all shadow-sm active:scale-95"
              >
                Load More
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
