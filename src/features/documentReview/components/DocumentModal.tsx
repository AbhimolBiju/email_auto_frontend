import {
  Download,
  FileCheck,
  FileText,
  FileX,
  Maximize2,
  Upload,
} from "lucide-react";
import { useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DocumentModalProps } from "../types/types";
import ConfidenceBadge from "./ConfidenceBadge";
import { Button } from "@/components/ui/button";
import { API_BASE } from "@/lib/apiClient";

const HIDDEN_OCR_KEYS = new Set(["raw_text", "engine", "model_id", "source_file"]);

function formatLabel(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "-";
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }
  return JSON.stringify(value);
}

function absoluteFileUrl(value?: string | null): string {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `${API_BASE}${value.startsWith("/") ? value : `/${value}`}`;
}

function isPdf(document: DocumentModalProps["document"], url: string): boolean {
  return (
    document?.fileType?.toLowerCase().includes("pdf") ||
    /\.pdf(?:$|\?)/i.test(url)
  );
}

function isImage(document: DocumentModalProps["document"], url: string): boolean {
  return (
    document?.fileType?.toLowerCase().startsWith("image/") ||
    /\.(png|jpe?g|gif|webp|bmp)(?:$|\?)/i.test(url)
  );
}

export const DocumentModal: React.FC<DocumentModalProps> = ({
  document,
  onClose,
  onReplaceDocument,
  isReplacingDocument = false,
  onApprove,
  onReject,
  isUpdatingStatus = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!document) return null;

  const extractedEntries = Object.entries(document.ocrData ?? document.ocrResponse ?? {}).filter(
    ([key, value]) => !HIDDEN_OCR_KEYS.has(key) && value !== null && value !== "",
  );
  const rawText =
    typeof document.ocrResponse?.raw_text === "string"
      ? document.ocrResponse.raw_text
      : "";
  const fileUrl = absoluteFileUrl(document.fileUrl);
  const canPreviewImage = isImage(document, fileUrl);
  const canPreviewPdf = isPdf(document, fileUrl);
  const canRequestReupload = document.status !== "Verified";
  const canReplaceDocument =
    canRequestReupload && Boolean(onReplaceDocument) && !isReplacingDocument;
  const canReviewDocument =
    document.status === "Pending" || document.status === "Low-confidence";

  const handleReplacementFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !onReplaceDocument) return;
    onReplaceDocument(document, file);
  };

  return (
    <Dialog open={!!document} onOpenChange={(open) => !open && onClose()}>
      {/* Main Container: rounded-xl = 12px 
        Applied to DialogContent and internal elements for consistency
      */}
      <DialogContent className="sm:max-w-[850px] p-0 overflow-hidden gap-0 rounded-xl border-none shadow-2xl">
        {/* Header Section */}
        <DialogHeader className="px-6 py-4 border-b border-slate-100 flex-shrink-0 flex flex-row items-center justify-between space-y-0">
          <DialogTitle className="text-[15px] sm:text-[16px] font-bold text-slate-800">
            Document Details - {document.id}
          </DialogTitle>
        </DialogHeader>

        {/* Main Body Section */}
        <div className="flex flex-col md:flex-row flex-1 overflow-y-auto md:overflow-hidden p-4 sm:p-6 gap-6 md:h-[516px]">
          {/* Left Side: Document Preview Area */}
          <div className="flex-1 flex flex-col gap-4 min-h-[300px] md:min-h-0">
            <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col p-4">
              {canPreviewImage ? (
                <img
                  src={fileUrl}
                  alt={document.name}
                  className="h-full w-full rounded-lg object-contain"
                />
              ) : canPreviewPdf ? (
                <iframe
                  src={fileUrl}
                  title={document.name}
                  className="h-full w-full rounded-lg border-0 bg-white"
                />
              ) : (
                <div className="w-full flex-1 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-300 opacity-60">
                  <FileText className="w-10 h-10 mb-2" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    {fileUrl ? "PREVIEW NOT SUPPORTED" : "PREVIEW UNAVAILABLE"}
                  </span>
                </div>
              )}
            </div>

            {/* Preview Action Buttons */}
            <div className={`grid gap-2 ${canRequestReupload ? "grid-cols-3" : "grid-cols-2"}`}>
              {canRequestReupload ? (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={handleReplacementFileChange}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!canReplaceDocument}
                    className="text-[11px] font-bold text-slate-600 h-9 gap-1.5 rounded-xl"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {isReplacingDocument ? "Uploading..." : "Re-Upload"}
                  </Button>
                </>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileUrl && window.open(fileUrl, "_blank", "noopener,noreferrer")}
                disabled={!fileUrl}
                className="text-[11px] font-bold text-slate-600 h-9 gap-1.5 rounded-xl"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileUrl && window.open(fileUrl, "_blank", "noopener,noreferrer")}
                disabled={!fileUrl}
                className="text-[11px] font-bold text-slate-600 h-9 gap-1.5 rounded-xl"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Full View
              </Button>
            </div>
          </div>

          {/* Right Side: Data Panels */}
          <div className="w-full md:w-[300px] flex flex-col gap-5 md:overflow-y-auto md:pr-2">
            <section>
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Document Information
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-2.5">
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">Lead ID:</span>
                  <span className="text-slate-700 font-bold">
                    {document.leadId}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">Customer:</span>
                  <span className="text-slate-700 font-bold truncate ml-2 text-right">
                    {document.name}
                  </span>
                  </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">Type:</span>
                  <span className="text-slate-700 font-bold truncate ml-2 text-right">
                    {document.type}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">Product:</span>
                  <span className="text-slate-700 font-bold truncate ml-2 text-right">
                    {document.product}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">OCR Confidence:</span>
                  <ConfidenceBadge score={document.confidence} />
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="text-slate-500">OCR Status:</span>
                  <span className="text-slate-700 font-bold truncate ml-2 text-right">
                    {document.ocrStatus || "Pending"}
                  </span>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Extracted Data
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Source
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold">
                    {document.source || "Not available"}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    File Path
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold break-all">
                    {document.path || "Not available"}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Upload Date
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold">
                    {document.date}
                  </p>
                </div>
                {extractedEntries.length === 0 ? (
                  <p className="pt-2 text-[12px] text-slate-400 font-semibold">
                    Extracted values are not available yet.
                  </p>
                ) : (
                  extractedEntries.map(([key, value]) => (
                    <div key={key} className="space-y-0.5 border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        {formatLabel(key)}
                      </span>
                      <p className="text-[12px] text-slate-700 font-bold break-words">
                        {formatValue(value)}
                      </p>
                    </div>
                  ))
                )}
                {rawText ? (
                  <details className="border-t border-slate-100 pt-3">
                    <summary className="cursor-pointer text-[10px] font-bold uppercase text-slate-400">
                      Raw OCR Text
                    </summary>
                    <p className="mt-2 max-h-32 overflow-y-auto whitespace-pre-wrap rounded-lg bg-white p-2 text-[11px] text-slate-500">
                      {rawText}
                    </p>
                  </details>
                ) : null}
              </div>
            </section>

            {/* Sticky/Bottom Footer Actions */}
            <div className="mt-auto pt-4 space-y-3 border-t border-slate-100 md:border-t-0">
              {canRequestReupload ? (
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-fit rounded-lg border-slate-300 px-4 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 gap-2"
                >
                  <Upload className="w-4 h-4" /> Request Re-Upload
                </Button>
              ) : null}

              {canReviewDocument ? (
                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => onApprove?.(document)}
                    disabled={isUpdatingStatus || !onApprove}
                    className="flex-1 py-6 bg-[#584FF7] hover:bg-[#473ecf] text-white rounded-xl text-[13px] font-bold shadow-md gap-1.5 disabled:opacity-50"
                  >
                    <FileCheck className="w-4 h-4" /> Approve
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onReject?.(document)}
                    disabled={isUpdatingStatus || !onReject}
                    className="flex-1 py-6 border-slate-200 text-slate-600 rounded-xl text-[13px] font-bold hover:bg-slate-50 gap-1.5 disabled:opacity-50"
                  >
                    <FileX className="w-4 h-4" /> Reject
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
