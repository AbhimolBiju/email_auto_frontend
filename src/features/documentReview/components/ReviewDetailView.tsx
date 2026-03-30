import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileEdit,
  HistoryIcon,
  Info,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { DocumentRecord } from "../types/types";

export const ReviewDetailView = ({
  selectedDoc,
  onBack,
}: {
  selectedDoc: DocumentRecord | null;
  onBack: () => void;
}) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* Persistent Top Navigation */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              Review Document{" "}
              <span className="text-slate-300 font-normal">/</span>{" "}
              <span className="text-[#6C66D2]">{selectedDoc?.id}</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-slate-600">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600">
            const HistoryIcon = History as any; // Then use it like this:
            <HistoryIcon className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button
            onClick={onBack}
            className="px-5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg"
          >
            Discard
          </button>
          <button
            onClick={onBack}
            className="px-5 py-2 text-sm font-bold bg-[#6C66D2] text-white rounded-lg shadow-sm hover:bg-[#5a55b3] transition-all"
          >
            Submit Review
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Document Info Sidebar */}
        <aside className="w-72 border-r border-slate-200 bg-white overflow-y-auto p-6 hidden xl:block shrink-0">
          <div className="mb-8">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Document Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-medium text-slate-500 block mb-1">
                  Customer Name
                </label>
                <p className="text-xs font-bold text-slate-800">
                  {selectedDoc?.firstName}
                </p>
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500 block mb-1">
                  Upload Source
                </label>
                <p className="text-xs font-bold text-slate-800">
                  Direct Portal Upload
                </p>
              </div>
              <div>
                <label className="text-[10px] font-medium text-slate-500 block mb-1">
                  Processing Mode
                </label>
                <p className="text-xs font-bold text-indigo-600 flex items-center gap-1">
                  <RotateCw className="w-3 h-3" /> Automated OCR
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Summary
            </h2>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-500 font-bold">
                  OCR Score
                </span>
                <span className="text-xs font-bold text-emerald-500">
                  {selectedDoc?.confidence}%
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full"
                  style={{ width: `${selectedDoc?.confidence}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#6C66D2] mt-0.5" />
              <p className="text-[11px] text-[#6C66D2] leading-relaxed">
                Review extracted fields on the right. Highlighted areas on image
                correspond to data fields.
              </p>
            </div>
          </div>
        </aside>

        {/* Center: Main View Area */}
        <main className="flex-1 flex flex-col bg-[#F1F5F9] overflow-hidden">
          <div className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
            {/* Document Image Panel */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col relative">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] text-white font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  LIVE PREVIEW
                </div>
              </div>

              <div className="flex-1 bg-slate-800 flex items-center justify-center p-4 overflow-auto scrollbar-hide">
                <div className="relative shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop"
                    className="max-w-none w-[600px] h-auto block"
                    alt="Trade License"
                  />
                  <div className="absolute top-[18%] left-[5%] w-[40%] h-[5%] border-2 border-[#6C66D2] bg-[#6C66D2]/10 rounded shadow-[0_0_10px_rgba(108,102,210,0.5)]"></div>
                  <div className="absolute top-[28%] left-[5%] w-[55%] h-[4%] border-2 border-emerald-500 bg-emerald-500/10 rounded"></div>
                </div>
              </div>

              <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-center gap-4">
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-slate-400">100%</span>
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <div className="h-4 w-px bg-slate-200"></div>
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Data Extraction Panel */}
            <div className="lg:col-span-5 flex flex-col gap-6 overflow-hidden">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Extracted Fields
                  </h3>
                  <button className="text-[#6C66D2] text-[10px] font-bold hover:underline">
                    RE-RUN OCR
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                  {[
                    {
                      label: "LICENSE NUMBER",
                      value: "1029485",
                      status: "valid",
                    },
                    {
                      label: "ESTABLISHMENT NAME",
                      value: "SHUAA CAPITAL PSC",
                      status: "valid",
                    },
                    {
                      label: "LEGAL FORM",
                      value: "Public Joint Stock Company",
                      status: "valid",
                    },
                    {
                      label: "EXPIRY DATE",
                      value: "2025-10-15",
                      status: "valid",
                    },
                    {
                      label: "REGISTERED ADDRESS",
                      value: "Level 31, ICD Brookfield Place, DIFC",
                      status: "warning",
                    },
                    {
                      label: "ISSUE DATE",
                      value: "2023-10-16",
                      status: "valid",
                    },
                    {
                      label: "NATIONALITY",
                      value: "United Arab Emirates",
                      status: "valid",
                    },
                  ].map((field, i) => (
                    <div key={i} className="group relative">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                          {field.label}
                        </label>
                        {field.status === "warning" && (
                          <span className="text-[9px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded">
                            Low Confidence
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          defaultValue={field.value}
                          className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#6C66D2]/20 focus:bg-white ${
                            field.status === "warning"
                              ? "border-orange-200 text-slate-800"
                              : "border-slate-100 text-slate-700"
                          }`}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 bg-white shadow-sm border border-slate-200 rounded-md text-slate-400 hover:text-[#6C66D2]">
                            <FileEdit className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100">
                  <button className="w-full py-3 bg-slate-800 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Finalize Selection
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
