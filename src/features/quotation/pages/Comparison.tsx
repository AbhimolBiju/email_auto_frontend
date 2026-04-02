import React, { useState } from "react";
import { X, CheckCircle2, Star, User } from "lucide-react";
import { Link } from "react-router-dom";

interface Quote {
  id: string;
  insurer: string;
  logoPlaceholder: React.ReactNode;
  premium: string;
  perEmployee: string;
  coverage: string;
  deductible: string;
  benefits: string[];
  highlighted?: boolean;
}

interface QuoteInfo {
  id: string;
  customer: string;
  product: string;
  created: string;
  status: string;
}

interface ComparisonProps {
  quoteId?: string;
  customer?: string;
  product?: string;
  created?: string;
  status?: string;
  onClose?: () => void;
}

const Comparison: React.FC<ComparisonProps> = ({
  quoteId = "QT-001",
  customer = "Saud Ismail",
  product = "Group Medical - 45 employees",
  created = "2024-11-22 11:00",
  status = "Sent",
  onClose = () => {},
}) => {
  const [selectedId, setSelectedId] = useState<string>("3");

  const quoteInfo: QuoteInfo = {
    id: quoteId,
    customer,
    product,
    created,
    status,
  };

  const quotes: Quote[] = [
    {
      id: "1",
      insurer: "Al Wathba National Insurance Company",
      logoPlaceholder: (
        <svg viewBox="0 0 100 100" className="w-12 h-12">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="#2d3a8c"
            strokeWidth={2}
          />
          <path d="M50 30 A20 20 0 0 1 50 70" fill="#2d3a8c" opacity="0.8" />
        </svg>
      ),
      premium: "125,000",
      perEmployee: "2778",
      coverage: "500,000",
      deductible: "200",
      benefits: ["Inpatient", "Outpatient", "Maternity", "Dental", "Optical"],
    },
    {
      id: "2",
      insurer: "Gig Insurance (Gulf) BSC(C)",
      logoPlaceholder: (
        <div className="flex items-center font-bold text-lg">
          <span className="text-blue-900">GIG</span>
          <div className="w-3 h-3 bg-orange-500 rounded-full ml-1" />
        </div>
      ),
      premium: "132,000",
      perEmployee: "2933",
      coverage: "500,000",
      deductible: "150",
      benefits: [
        "Inpatient",
        "Outpatient",
        "Maternity",
        "Dental",
        "Optical",
        "Emergency",
      ],
    },
    {
      id: "3",
      insurer: "Sukoon (Oman Insurance)",
      highlighted: true,
      logoPlaceholder: (
        <div className="flex items-center text-sm font-bold text-purple-900">
          <span className="text-orange-500 mr-0.5">S</span>UKOON
        </div>
      ),
      premium: "118,000",
      perEmployee: "2622",
      coverage: "500,000",
      deductible: "250",
      benefits: [
        "Inpatient",
        "Outpatient",
        "Maternity",
        "Dental",
        "Optical",
        "Emergency",
      ],
    },
    {
      id: "4",
      insurer: "RAK INSURANCE",
      logoPlaceholder: (
        <div className="flex items-center font-bold text-red-600 italic text-sm">
          RAK INSURANCE
        </div>
      ),
      premium: "122,000",
      perEmployee: "2933",
      coverage: "500,000",
      deductible: "150",
      benefits: ["Inpatient", "Outpatient", "Maternity", "Dental", "Emergency"],
    },
    {
      id: "5",
      insurer: "Tokio Marine & Nichido Insurance",
      logoPlaceholder: (
        <div className="flex flex-col items-center">
          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-[6px] text-center px-1">
            TOKIO
          </div>
          <span className="text-[7px] mt-1 font-bold">TOKIO MARINE</span>
        </div>
      ),
      premium: "142,000",
      perEmployee: "2933",
      coverage: "500,000",
      deductible: "200",
      benefits: [
        "Inpatient",
        "Outpatient",
        "Maternity",
        "Optical",
        "Emergency",
      ],
    },
  ];

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 font-sans z-50"
      style={{ background: "rgba(0, 0, 0, 0.5)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] shadow-2xl overflow-hidden relative flex flex-col"
        style={{
          width: "900px",
          maxWidth: "95vw",
          maxHeight: "90vh",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-500 hover:bg-gray-600 rounded-full text-white transition-colors z-20"
        >
          <X size={18} strokeWidth={3} />
        </button>

        <div className="p-8 flex-1 overflow-y-auto flex flex-col">
          {/* Main Title */}
          <h1 className="text-lg font-semibold text-slate-700 text-center mb-4">
            Quote Comparison - {quoteInfo.id}
          </h1>

          {/* Info Banner */}
          <div className="bg-[#F6F8FA] border border-slate-100 rounded-xl shadow-sm mb-6 flex items-center justify-center py-3 px-6 gap-x-8 mx-auto w-fit flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center overflow-hidden">
                <User className="text-orange-600" size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-medium uppercase">
                  Customer
                </p>
                <p className="text-sm font-bold text-slate-700 leading-tight">
                  {quoteInfo.customer}
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-100 hidden md:block"></div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">
                Product
              </p>
              <p className="text-sm font-bold text-slate-700 leading-tight">
                {quoteInfo.product}
              </p>
            </div>

            <div className="h-8 w-px bg-slate-100 hidden md:block"></div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">
                Created
              </p>
              <p className="text-sm font-bold text-slate-700 leading-tight">
                {quoteInfo.created}
              </p>
            </div>

            <div className="h-8 w-px bg-slate-100 hidden md:block"></div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">
                Status
              </p>
              <span className="inline-block px-4 py-0.5 bg-[#6b66e3] text-white text-[10px] font-bold rounded-full">
                {quoteInfo.status}
              </span>
            </div>
          </div>

          {/* Cards Container */}
          <div className="flex gap-3 overflow-x-hidden pb-4 justify-center items-start flex-nowrap flex-1">
            {quotes.map((quote) => (
              <div
                key={quote.id}
                onClick={() => setSelectedId(quote.id)}
                className={`flex-shrink-0 relative transition-all duration-300 cursor-pointer overflow-hidden rounded-[16px] ${
                  selectedId === quote.id
                    ? "ring-4 ring-[#6b66e3] scale-[1.02] z-10"
                    : ""
                }`}
                style={{
                  width: "160px",
                  height: "420px",
                  background: "#F6F8FA",
                  border: "0.882px solid #F1F1F2",
                  flex: "0 0 160px",
                }}
              >
                {/* Highlight/Star Corner */}
                {quote.id === "3" && (
                  <div className="absolute top-0 left-0 w-10 h-10 bg-[#6b66e3] flex items-start justify-start p-1.5 rounded-br-[100%] z-20">
                    <Star size={12} className="text-white fill-current" />
                  </div>
                )}

                <div className="p-3 flex flex-col items-center h-full">
                  {/* Logo Container - White Island */}
                  <div className="w-full h-[72px] flex items-center justify-center bg-white rounded-xl shadow-sm mb-3">
                    {quote.logoPlaceholder}
                  </div>

                  {/* Insurer Name */}
                  <h3 className="text-[10px] font-bold text-[#2d3a8c] text-center h-8 flex items-center leading-tight mb-1">
                    {quote.insurer}
                  </h3>

                  {/* Success Tag */}
                  <div className="mb-3">
                    <span className="bg-[#34d399] text-white text-[9px] font-bold px-3 py-0.5 rounded-full">
                      Success
                    </span>
                  </div>

                  {/* Premium Section */}
                  <div className="w-full text-center py-2 border-t border-slate-200/50">
                    <p className="text-[9px] text-slate-400 font-semibold mb-0.5 uppercase">
                      Annual Premium
                    </p>
                    <p className="text-[14px] font-black text-[#4f46e5]">
                      AED {quote.premium}
                    </p>
                    <p className="text-[9px] text-slate-500 font-medium">
                      ~AED {quote.perEmployee} per employee
                    </p>
                  </div>

                  {/* Coverage Section */}
                  <div className="w-full text-center py-3 border-t border-slate-200/50">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <CheckCircle2 size={12} className="text-[#34d399]" />
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                        Coverage
                      </p>
                    </div>
                    <p className="text-[14px] font-bold text-slate-700">
                      AED {quote.coverage}
                    </p>
                    <p className="text-[9px] text-slate-500 font-medium">
                      Deductible: AED {quote.deductible}
                    </p>
                  </div>

                  {/* Benefits Section */}
                  <div className="w-full pt-3 border-t border-slate-200/50 flex-1">
                    <p className="text-[11px] text-slate-700 font-bold mb-2 text-center">
                      Benefits
                    </p>
                    <div className="space-y-1.5 px-1">
                      {quote.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <CheckCircle2
                            size={11}
                            className="text-[#34d399] flex-shrink-0"
                          />
                          <span className="text-[9.5px] text-slate-600 font-medium truncate">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Footer */}
          <div className="mt-3 text-center">
            <p className="text-[11px] text-slate-500 mb-4 max-w-2xl mx-auto">
              You are viewing the Policy accepted by the Customer. Click the
              button given below to share the policy by email.
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              <button className="px-6 py-2 bg-[#6b66e3] text-white font-bold rounded-lg shadow-lg shadow-[#6b66e3]/20 hover:bg-[#5b56d3] transition-all text-[12px]">
                Proceed to Issuance
              </button>
              <Link to="/tasks">
                <button className="px-6 py-2 bg-white border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 transition-all text-[12px]">
                  View Detailed Quotes
                </button>
              </Link>
            </div>
          </div>

          {/* Next Steps */}
          <div className="mt-2 bg-white border border-slate-100 rounded-xl py-3 px-6 text-center mx-auto w-fit">
            <p className="text-[9px] font-bold text-[#2d3a8c] leading-tight">
              Next Steps:{" "}
              <span className="font-medium text-slate-500">
                Once customer confirms quote, system will automatically request:
                MER, BOR, KYC, MAF with digital signature, and COC (if Abu Dhabi
                policy)
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
