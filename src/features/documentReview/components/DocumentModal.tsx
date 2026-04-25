import {
  Download,
  FileCheck,
  FileText,
  FileX,
  Maximize2,
  RefreshCcw,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DocumentModalProps } from "../types/types";
import ConfidenceBadge from "./ConfidenceBadge";
import { Button } from "@/components/ui/button";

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

export const DocumentModal: React.FC<DocumentModalProps> = ({
  document,
  onClose,
  onFetchOcr,
  isFetchingOcr = false,
}) => {
  if (!document) return null;

  const extractedEntries = Object.entries(document.ocrResponse ?? {}).filter(
    ([key, value]) => !HIDDEN_OCR_KEYS.has(key) && value !== null && value !== "",
  );
  const rawText =
    typeof document.ocrResponse?.raw_text === "string"
      ? document.ocrResponse.raw_text
      : "";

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
              <div className="w-full flex-1 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-300 opacity-60">
                <FileText className="w-10 h-10 mb-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  PREVIEW UNAVAILABLE
                </span>
              </div>
            </div>

            {/* Preview Action Buttons */}
            <div className="grid grid-cols-2 sm:flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-[11px] font-bold text-slate-600 h-9 gap-1.5 rounded-xl"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-[11px] font-bold text-slate-600 h-9 gap-1.5 rounded-xl"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Full View
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onFetchOcr?.(document)}
                disabled={isFetchingOcr || !onFetchOcr}
                className="col-span-2 sm:flex-1 text-[11px] font-bold text-slate-600 h-9 gap-1.5 whitespace-nowrap rounded-xl"
              >
                <RefreshCcw className={`w-3.5 h-3.5 ${isFetchingOcr ? "animate-spin" : ""}`} />
                {isFetchingOcr ? "Fetching..." : "Fetch OCR"}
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
            <div className="mt-auto pt-4 flex gap-3 border-t border-slate-100 md:border-t-0">
              <Button className="flex-1 py-6 bg-[#584FF7] hover:bg-[#473ecf] text-white rounded-xl text-[13px] font-bold shadow-md gap-1.5">
                <FileCheck className="w-4 h-4" /> Approve
              </Button>
              <Button
                variant="outline"
                className="flex-1 py-6 border-slate-200 text-slate-600 rounded-xl text-[13px] font-bold hover:bg-slate-50 gap-1.5"
              >
                <FileX className="w-4 h-4" /> Reject
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
