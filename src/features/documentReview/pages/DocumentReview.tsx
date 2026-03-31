import {
  CheckCircle2,
  Clock,
  Eye,
  FileCheck,
  FileText,
  FileX,
  Search,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  SearchSchema,
  type SearchFormValues,
} from "../validation/SearchSchema";
import { INITIAL_DOCUMENTS } from "../constants/mockdata";
import { DocumentModal } from "../components/DocumentModal";
import { StatusBadge } from "../components/StatusBadge";
import { ConfidenceBadge } from "../components/ConfidenceBadge";
import type { DocumentData } from "../types/types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import StatCard from "@/components/ui/StatCard";

export default function DocumentReview() {
  const [visibleCount, setVisibleCount] = useState<number>(5);
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);

  const form = useForm<SearchFormValues>({
    resolver: zodResolver(SearchSchema),
    defaultValues: {
      query: "",
      filter: "All Documents",
      timeframe: "7 days",
    },
  });

  const { watch, setValue } = form;
  const currentFilter = watch("filter");
  const currentTimeframe = watch("timeframe");
  const searchQuery = watch("query") || "";

  const filteredDocs = useMemo(() => {
    return INITIAL_DOCUMENTS.filter((doc) => {
      const matchesSearch =
        (doc.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (doc.id || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        currentFilter === "All Documents" || doc.status === currentFilter;
      return matchesSearch && matchesFilter;
    });
  }, [currentFilter, searchQuery]);

  const paginatedDocs = useMemo(
    () => filteredDocs.slice(0, visibleCount),
    [filteredDocs, visibleCount],
  );

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className=" bg-[#F8FAFC] p-10 font-sans text-slate-900">
      <div className="max-w-[1440px] mx-auto">
        {selectedDoc && (
          <DocumentModal
            document={selectedDoc}
            onClose={() => setSelectedDoc(null)}
          />
        )}

        <header className="mb-8">
          <h1 className="text-[22px] font-bold text-slate-800">
            Document Review & OCR Validation
          </h1>
          <p className="text-slate-400 text-[14px] mt-1">
            Automated document extraction and validation with manual review
            queue
          </p>
        </header>

        <div className="flex gap-2 mb-10">
          {(["7 days", "30 days", "90 days", "This Year"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setValue("timeframe", t)}
              className={`px-5 py-2 rounded-lg text-xs font-bold border transition-all ${
                currentTimeframe === t
                  ? "bg-[#6B63E4] text-white border-[#6B63E4]"
                  : "bg-white text-[#6B63E4] border-[#6B63E4] hover:bg-slate-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex overflow-x-auto pb-8 scrollbar-hide">
          <StatCard
            title="Total Documents"
            value={INITIAL_DOCUMENTS.length.toString()}
            icon={FileText}
            iconColor="text-[#584FF7]"
            showDivider={true}
          />
          <StatCard
            title="Verified"
            value="6"
            icon={CheckCircle2}
            iconColor="text-[#3CCB6B]"
            showDivider={true}
          />
          <StatCard
            title="Pending Review"
            value="4"
            icon={Clock}
            iconColor="text-[#FFB84D]"
            showDivider={true}
          />
          <StatCard
            title="Rejected"
            value="2"
            icon={XCircle}
            iconColor="text-[#FF5C5C]"
            showDivider={false}
          />
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-10">
            <h2 className="text-[15px] font-bold mb-6 text-slate-500 uppercase tracking-tight">
              Document Queue
            </h2>

            <div className="flex items-center bg-[#6B63E4] rounded-lg p-[4px] gap-[2px] mb-10 w-fit">
              {[
                "All Documents",
                "Pending Review",
                "Low-Confidence",
                "Verified",
                "Rejected",
              ].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setValue("filter", tab as any);
                    setVisibleCount(5);
                  }}
                  className={`py-2 px-8 flex items-center justify-center text-[12px] font-bold transition-all min-w-[130px] ${
                    currentFilter === tab
                      ? "bg-white text-[#4A4A8E] rounded-[4px]"
                      : "text-white hover:text-white/80"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mb-8 gap-4">
              <span className="text-[14px] text-slate-400 font-bold whitespace-nowrap">
                {filteredDocs.length} results found
              </span>

              <div className="relative flex items-center bg-white border border-slate-200 transition-all focus-within:border-[#584FF7] w-[480px] h-[42px] rounded-full px-5 gap-3 shadow-sm">
                <Search className="w-5 h-5 text-[#584FF7] shrink-0" />
                <input
                  {...form.register("query")}
                  placeholder="Search"
                  className="w-full bg-transparent text-[14px] focus:outline-none placeholder:text-slate-300 font-medium"
                />
              </div>

              <button
                type="button"
                className="text-[#584FF7] hover:bg-slate-50 p-2 transition-colors"
              >
                <SlidersHorizontal className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-hidden border border-slate-100 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2D2D5F] text-white text-[12px] font-bold tracking-wider">
                    <th className="py-5 px-6 w-12 text-center">
                      <div className="flex justify-center">
                        <input
                          type="checkbox"
                          className="rounded-sm border-none bg-white/20 text-[#584FF7] w-4 h-4 cursor-pointer"
                        />
                      </div>
                    </th>
                    <th className="py-5 px-4">Document-id</th>
                    <th className="py-5 px-4">Lead-id</th>
                    <th className="py-5 px-4">First name</th>
                    <th className="py-5 px-4">Document type</th>
                    <th className="py-5 px-4">Product</th>
                    <th className="py-5 px-4">Upload date</th>
                    <th className="py-5 px-4 text-center">Confidence</th>
                    <th className="py-5 px-4">Status</th>
                    <th className="py-5 px-6 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-[13px] divide-y divide-slate-100">
                  {paginatedDocs.map((doc, idx) => (
                    <tr
                      key={doc.id}
                      className={`${idx % 2 !== 0 ? "bg-[#F8FAFC]/40" : "bg-white"} hover:bg-slate-50 transition-colors`}
                    >
                      <td className="py-5 px-6 text-center">
                        <div className="flex justify-center">
                          <input
                            type="checkbox"
                            className="rounded-sm border-slate-300 text-[#584FF7] w-4 h-4 cursor-pointer"
                          />
                        </div>
                      </td>
                      <td className="py-5 px-4 text-slate-500 font-medium">
                        {doc.id}
                      </td>
                      <td className="py-5 px-4 text-slate-400 font-medium">
                        {doc.leadId}
                      </td>
                      <td className="py-5 px-4 text-[#1E293B] font-bold">
                        {doc.name}
                      </td>
                      <td className="py-5 px-4 text-slate-600 font-medium">
                        {doc.type}
                      </td>
                      <td className="py-5 px-4 text-slate-600 font-medium">
                        {doc.product}
                      </td>
                      <td className="py-5 px-4 text-slate-400 font-medium">
                        {doc.date}
                      </td>
                      <td className="py-5 px-4 text-center">
                        <ConfidenceBadge score={doc.confidence} />
                      </td>
                      <td className="py-5 px-4">
                        <StatusBadge status={doc.status} />
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center justify-center gap-5">
                          <button
                            onClick={() => setSelectedDoc(doc)}
                            className="text-slate-400 hover:text-[#584FF7] transition-colors p-1"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          {(doc.status === "Low-confidence" ||
                            doc.status === "Pending") && (
                            <>
                              <button className="text-[#3CCB6B] hover:opacity-75 transition-opacity">
                                <FileCheck className="w-5 h-5" />
                              </button>
                              <button className="text-[#FF5C5C] hover:opacity-75 transition-opacity">
                                <FileX className="w-5 h-5" />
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

            {visibleCount < filteredDocs.length && (
              <div className="mt-14 mb-14 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="flex  items-center justify-center px-10 transition-all cursor-pointer hover:bg-[#f1f1ff] py-3.5 text-[#6C66D2] font-bold rounded-xl border-2 bg-[#F9F9FF] border-[#ECECEF]"
                >
                  <span className="text-sm">Load More</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
