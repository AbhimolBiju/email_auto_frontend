import {
  Download,
  FileCheck,
  FileText,
  FileX,
  Maximize2,
  RefreshCcw,
  X,
} from "lucide-react";
import { ConfidenceBadge } from "./ConfidenceBadge";
import type { DocumentModalProps } from "../types/types";

export const DocumentModal: React.FC<DocumentModalProps> = ({
  document,
  onClose,
}) => {
  if (!document) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px]">
      <div
        className="absolute bg-white rounded-[24px] shadow-2xl overflow-hidden flex flex-col"
        style={{
          width: "763px",
          height: "516px",
          top: "236px",
          left: "338px",
          transform: "rotate(0deg)",
          opacity: 1,
        }}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-slate-800">
            Document Details - {document.id}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex flex-1 p-6 gap-6 overflow-hidden">
          {/* Left Side: Document Preview */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col p-4">
              {/* Mock Document Preview Content */}
              <div className="w-full flex-1 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-300 opacity-60">
                <FileText className="w-10 h-10 mb-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase">
                  PREVIEW UNAVAILABLE
                </span>
              </div>
            </div>

            {/* Preview Footer Actions */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                <Download className="w-3.5 h-3.5" /> Download
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" /> Full View
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap px-1">
                <RefreshCcw className="w-3.5 h-3.5" /> Re-Upload
              </button>
            </div>
          </div>

          {/* Right Side: Data Panels */}
          <div className="w-[280px] flex flex-col gap-5 overflow-y-auto pr-1">
            {/* Document Info */}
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
                  <span className="text-slate-500">OCR Confidence:</span>
                  <ConfidenceBadge score={document.confidence} />
                </div>
              </div>
            </section>

            {/* Extracted Data */}
            <section>
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Extracted Data
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Licence Number
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold">
                    TL-123456
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Company Name
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold">
                    Tech Solutions LLC
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Expiry Date
                  </span>
                  <p className="text-[12px] text-slate-700 font-bold">
                    2025-06-15
                  </p>
                </div>
              </div>
            </section>

            {/* Footer Actions */}
            <div className="mt-auto pt-4 flex gap-2">
              <button className="flex-1 py-2.5 bg-[#6B63E4] text-white rounded-lg text-[13px] font-bold shadow-sm hover:bg-[#584FF7] transition-all flex items-center justify-center gap-1.5">
                <FileCheck className="w-4 h-4" /> Approve
              </button>
              <button className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-[13px] font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5">
                <FileX className="w-4 h-4" /> Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
