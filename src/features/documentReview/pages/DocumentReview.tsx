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
  RefreshCcw,
} from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import StatCard from "@/components/ui/StatCard";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import { DocumentModal } from "../components/DocumentModal";
import { StatusBadge } from "../components/StatusBadge";
import ConfidenceBadge from "../components/ConfidenceBadge";
import {
  SearchSchema,
  type SearchFormValues,
} from "../validation/SearchSchema";
import type { DocumentData, DocumentStats, DocumentStatus } from "../types/types";

type BackendDocumentStatus = "Verified" | "Pending" | "Low-confidence" | "Rejected";

type DocumentListRow = {
  document_id: string;
  lead_id: string | null;
  first_name: string;
  document_type: string;
  product: string;
  upload_date: string | null;
  confidence_score: number;
  status: BackendDocumentStatus;
};

type DocumentDetailRow = DocumentListRow & {
  id: number;
  name: string;
  file_url: string | null;
  file_type: string | null;
  path: string;
  ocr_status: string;
  ocr_response: Record<string, unknown> | null;
  ocr_data: Record<string, unknown> | null;
  source: string | null;
};

type DocumentListMeta = {
  page: number;
  limit: number;
  total: number;
  pages: number;
};

type DocumentStatusUpdate = {
  document_id: string;
  status: BackendDocumentStatus;
};

const TIMEFRAME_MAP = {
  "7 days": "7days",
  "30 days": "30days",
  "90 days": "90days",
  "This Year": "this_year",
} as const;

const FILTER_TO_STATUS_PARAM: Record<string, string | undefined> = {
  "All Documents": undefined,
  "Pending Review": "pending",
  "Low-Confidence": "low_confidence",
  Verified: "verified",
  Rejected: "rejected",
};

function toDisplayDate(value: string | null) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function mapRowToDocument(row: DocumentListRow): DocumentData {
  const rawId = Number(row.document_id.replace(/\D/g, ""));
  return {
    id: row.document_id,
    rawId,
    leadId: row.lead_id ?? "Not linked",
    name: row.first_name,
    type: row.document_type,
    product: row.product,
    date: toDisplayDate(row.upload_date),
    confidence: row.confidence_score,
    status: row.status as DocumentStatus,
    source: "Shared Document Store",
    ocrStatus: row.status === "Rejected" ? "Failed" : "Success",
  };
}

function mapDetailToDocument(row: DocumentDetailRow): DocumentData {
  const base = mapRowToDocument(row);
  return {
    ...base,
    rawId: row.id,
    fileUrl: row.file_url,
    fileType: row.file_type,
    path: row.path,
    source: row.source ?? base.source,
    ocrStatus: row.ocr_status,
    ocrResponse: row.ocr_response,
    ocrData: row.ocr_data,
  };
}

export default function DocumentReview() {
  const [visibleCount, setVisibleCount] = useState<number>(5);
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);
  const queryClient = useQueryClient();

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
  const deferredSearchQuery = useDeferredValue(searchQuery.trim());

  const statsQuery = useQuery({
    queryKey: ["documents", "stats", currentTimeframe],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiEnvelope<DocumentStats>>(
        "/documents/status/",
        {
          params: { period: TIMEFRAME_MAP[currentTimeframe] },
        },
      );
      if (!data.success) throw new Error(data.message);
      return data.data;
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const documentsQuery = useQuery({
    queryKey: ["documents", "list", currentFilter, deferredSearchQuery],
    queryFn: async () => {
      const { data } = await apiClient.get<
        ApiEnvelope<DocumentListRow[], DocumentListMeta>
      >("/documents/documents/", {
        params: {
          status: FILTER_TO_STATUS_PARAM[currentFilter],
          search: deferredSearchQuery || undefined,
        },
      });
      if (!data.success) throw new Error(data.message);
      return {
        rows: data.data,
        meta: data.meta,
      };
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const selectedDocumentQuery = useQuery({
    queryKey: ["documents", "detail", selectedDoc?.rawId],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiEnvelope<DocumentDetailRow>>(
        `/documents/${selectedDoc?.rawId}/details/`,
      );
      if (!data.success) throw new Error(data.message);
      return mapDetailToDocument(data.data);
    },
    enabled: !!selectedDoc?.rawId,
    staleTime: 0,
    refetchOnMount: "always",
  });

  const fetchOcrMutation = useMutation({
    mutationFn: async (documentId: number) => {
      const { data } = await apiClient.post<ApiEnvelope<{ ocr_status: string }>>(
        `/documents/${documentId}/fetch-ocr/`,
      );
      if (!data.success) throw new Error(data.message);
      return data.data;
    },
    onSuccess: async (_data, documentId) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["documents", "list"] }),
        queryClient.invalidateQueries({ queryKey: ["documents", "stats"] }),
        queryClient.invalidateQueries({ queryKey: ["documents", "detail", documentId] }),
      ]);
    },
  });

  const replaceDocumentMutation = useMutation({
    mutationFn: async ({
      documentId,
      file,
    }: {
      documentId: number;
      file: File;
    }) => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await apiClient.post<ApiEnvelope<DocumentDetailRow>>(
        `/documents/${documentId}/reupload/`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      if (!data.success) throw new Error(data.message);
      return mapDetailToDocument(data.data);
    },
    onSuccess: async (updatedDocument) => {
      setSelectedDoc(updatedDocument);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["documents", "list"] }),
        queryClient.invalidateQueries({ queryKey: ["documents", "stats"] }),
        queryClient.invalidateQueries({
          queryKey: ["documents", "detail", updatedDocument.rawId],
        }),
      ]);
    },
  });

  const updateDocumentStatusMutation = useMutation({
    mutationFn: async ({
      documentId,
      action,
    }: {
      documentId: number;
      action: "verify" | "reject";
    }) => {
      const { data } = await apiClient.patch<ApiEnvelope<DocumentStatusUpdate>>(
        `/documents/${documentId}/${action}/`,
      );
      if (!data.success) throw new Error(data.message);
      return { documentId, status: data.data.status };
    },
    onSuccess: async ({ documentId, status }) => {
      setSelectedDoc((current) =>
        current?.rawId === documentId
          ? { ...current, status: status as DocumentStatus }
          : current,
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["documents", "list"] }),
        queryClient.invalidateQueries({ queryKey: ["documents", "stats"] }),
        queryClient.invalidateQueries({ queryKey: ["documents", "detail", documentId] }),
      ]);
    },
  });

  const handleFetchOcr = (document: DocumentData) => {
    if (!document.rawId || fetchOcrMutation.isPending) return;
    fetchOcrMutation.mutate(document.rawId);
  };

  const handleReplaceDocument = (document: DocumentData, file: File) => {
    if (!document.rawId || replaceDocumentMutation.isPending) return;
    replaceDocumentMutation.mutate({ documentId: document.rawId, file });
  };

  const handleApproveDocument = (document: DocumentData) => {
    if (!document.rawId || updateDocumentStatusMutation.isPending) return;
    updateDocumentStatusMutation.mutate({
      documentId: document.rawId,
      action: "verify",
    });
  };

  const handleRejectDocument = (document: DocumentData) => {
    if (!document.rawId || updateDocumentStatusMutation.isPending) return;
    updateDocumentStatusMutation.mutate({
      documentId: document.rawId,
      action: "reject",
    });
  };

  useEffect(() => {
    setVisibleCount(5);
  }, [currentFilter, deferredSearchQuery, currentTimeframe]);

  const documents = useMemo(
    () => (documentsQuery.data?.rows ?? []).map(mapRowToDocument),
    [documentsQuery.data?.rows],
  );

  const paginatedDocs = useMemo(
    () => documents.slice(0, visibleCount),
    [documents, visibleCount],
  );

  const isInitialLoading = statsQuery.isLoading || documentsQuery.isLoading;
  const hasError = statsQuery.isError || documentsQuery.isError;
  const errorMessage =
    (statsQuery.error as Error | null)?.message ||
    (documentsQuery.error as Error | null)?.message ||
    "Unable to load document review data right now.";

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className=" bg-[#F8FAFC] p-10 font-sans text-slate-900">
      <div className="max-w-[1440px] mx-auto">
        {selectedDoc && (
          <DocumentModal
            document={selectedDocumentQuery.data ?? selectedDoc}
            onClose={() => setSelectedDoc(null)}
            onReplaceDocument={handleReplaceDocument}
            isReplacingDocument={replaceDocumentMutation.isPending}
            onApprove={handleApproveDocument}
            onReject={handleRejectDocument}
            isUpdatingStatus={updateDocumentStatusMutation.isPending}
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
            value={
              statsQuery.data
                ? statsQuery.data.total_documents.toString()
                : isInitialLoading
                  ? "..."
                  : "0"
            }
            icon={FileText}
            iconColor="text-[#584FF7]"
            showDivider={true}
          />
          <StatCard
            title="Verified"
            value={
              statsQuery.data
                ? statsQuery.data.verified_count.toString()
                : isInitialLoading
                  ? "..."
                  : "0"
            }
            icon={CheckCircle2}
            iconColor="text-[#3CCB6B]"
            showDivider={true}
          />
          <StatCard
            title="Pending Review"
            value={
              statsQuery.data
                ? statsQuery.data.pending_review.toString()
                : isInitialLoading
                  ? "..."
                  : "0"
            }
            icon={Clock}
            iconColor="text-[#FFB84D]"
            showDivider={true}
          />
          <StatCard
            title="Rejected"
            value={
              statsQuery.data
                ? statsQuery.data.rejected_count.toString()
                : isInitialLoading
                  ? "..."
                  : "0"
            }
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
                  onClick={() => setValue("filter", tab as SearchFormValues["filter"])}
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
                {documentsQuery.data?.meta?.total ?? documents.length} results found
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

            {hasError ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-6 py-5 text-sm text-rose-700">
                {errorMessage}
              </div>
            ) : (
              <div className="overflow-x-auto overflow-y-hidden border border-slate-100 rounded-xl">
                <table className="w-full min-w-[1120px] text-left border-collapse">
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
                    {isInitialLoading ? (
                      Array.from({ length: 5 }).map((_, idx) => (
                        <tr
                          key={`loading-${idx}`}
                          className={`${idx % 2 !== 0 ? "bg-[#F8FAFC]/40" : "bg-white"}`}
                        >
                          <td colSpan={10} className="px-6 py-5">
                            <div className="h-6 w-full animate-pulse rounded bg-slate-100" />
                          </td>
                        </tr>
                      ))
                    ) : paginatedDocs.length === 0 ? (
                      <tr>
                        <td colSpan={10} className="px-6 py-14 text-center">
                          <div className="flex flex-col items-center gap-3 text-slate-400">
                            <FileText className="h-10 w-10 text-slate-300" />
                            <div>
                              <p className="text-sm font-semibold text-slate-600">
                                No documents found
                              </p>
                              <p className="mt-1 text-xs">
                                Try a different filter or search term.
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      paginatedDocs.map((doc, idx) => (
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
                              <button
                                type="button"
                                onClick={() => handleFetchOcr(doc)}
                                disabled={fetchOcrMutation.isPending}
                                className="text-slate-400 hover:text-[#584FF7] disabled:opacity-50 transition-colors p-1"
                                title="Fetch OCR"
                              >
                                <RefreshCcw
                                  className={`w-5 h-5 ${
                                    fetchOcrMutation.isPending
                                      ? "animate-spin"
                                      : ""
                                  }`}
                                />
                              </button>
                              {(doc.status === "Low-confidence" ||
                                doc.status === "Pending") && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleApproveDocument(doc)}
                                    disabled={updateDocumentStatusMutation.isPending}
                                    className="text-[#3CCB6B] hover:opacity-75 disabled:opacity-40 transition-opacity"
                                    title="Approve document"
                                  >
                                    <FileCheck className="w-5 h-5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRejectDocument(doc)}
                                    disabled={updateDocumentStatusMutation.isPending}
                                    className="text-[#FF5C5C] hover:opacity-75 disabled:opacity-40 transition-opacity"
                                    title="Reject document"
                                  >
                                    <FileX className="w-5 h-5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {!hasError && paginatedDocs.length < documents.length && (
              <div className="flex justify-center mt-6">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="px-5 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-[#584FF7] hover:bg-slate-50 transition-colors"
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
