import React, { useState } from "react";
import type { QuoteRequest } from "../types";
import { Eye, Send } from "lucide-react";
import Comparison from "../pages/Comparison";

interface QuotationTableProps {
  data: QuoteRequest[];
}

const getStatusColor = (status: string): { bg: string; text: string } => {
  switch (status) {
    case "Approved":
      return { bg: "#34C759", text: "#FFFFFF" };
    case "Pending":
      return { bg: "#F1F1F2", text: "#2E2E71" };
    case "Sent":
      return { bg: "#6C66D2", text: "#FFFFFF" };
    default:
      return { bg: "#F1F1F2", text: "#2E2E71" };
  }
};

export const QuotationTable: React.FC<QuotationTableProps> = ({ data }) => {
  const [showComparison, setShowComparison] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<(typeof data)[0] | null>(
    null,
  );

  const handleViewClick = (quote: (typeof data)[0]) => {
    setSelectedQuote(quote);
    setShowComparison(true);
  };
  return (
    <>
      <div className="overflow-x-auto bg-white rounded-lg border border-slate-200 shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#3E3B66] text-white border-b border-slate-200 whitespace-nowrap">
              <th className="px-4 py-3 text-left font-semibold text-xs w-12">
                <input type="checkbox" className="rounded" />
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Quote-ID
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Lead-ID
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                First Name
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Product Type
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Insurers
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Best Premium
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Status
              </th>
              <th className="px-4 py-3 text-left font-semibold text-xs">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.id}
                className="border-b border-slate-100 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded" />
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 text-xs">
                  {row.quoteId}
                </td>
                <td className="px-4 py-3 text-slate-600 font-medium text-xs">
                  {row.leadId}
                </td>
                <td className="px-4 py-3 text-slate-700 font-medium text-xs">
                  {row.firstName}
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">
                  {row.productType}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {row.insurers.map((insurer, idx) => (
                      <div
                        key={idx}
                        className="bg-[#58A8D3] text-[#F6F8FA] rounded-[12px] flex items-center justify-center whitespace-nowrap"
                        style={{
                          minWidth: "52px",
                          height: "24px",
                          fontSize: "12px",
                          fontWeight: 500,
                          letterSpacing: "0.36px",
                          padding: "4px 8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {insurer.name}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900 text-xs whitespace-nowrap">
                  {row.bestPremium}
                </td>
                <td className="px-4 py-3">
                  {(() => {
                    const colors = getStatusColor(row.status);
                    return (
                      <div
                        className="flex items-center justify-center rounded-full font-semibold text-xs inline-flex"
                        style={{
                          display: "flex",
                          width: "65.168px",
                          height: "17px",
                          padding: "0 3px",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "10px",
                          transform: "rotate(-0.122deg)",
                          backgroundColor: colors.bg,
                          color: colors.text,
                        }}
                      >
                        {row.status}
                      </div>
                    );
                  })()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <button
                      onClick={() => handleViewClick(row)}
                      className="flex items-center gap-1 text-slate-600 hover:text-slate-900 transition-colors font-medium text-xs"
                    >
                      <Eye size={14} />
                      <span>View</span>
                    </button>
                    {row.status === "Pending" && (
                      <button className="flex items-center gap-1 text-slate-600 hover:text-slate-900 transition-colors font-medium text-xs">
                        <Send size={14} />
                        <span>Send</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Comparison Modal */}
      {showComparison && selectedQuote && (
        <Comparison
          quoteId={selectedQuote.quoteId}
          customer={selectedQuote.firstName}
          product={selectedQuote.productType}
          created="2024-11-22 11:00"
          status={selectedQuote.status}
          onClose={() => setShowComparison(false)}
        />
      )}
    </>
  );
};

export default QuotationTable;
