import React from "react";
import { Info, UserCircle2 } from "lucide-react";

interface DealProgressInfoCardProps {
  currentStep?: number;
  steps?: Array<{ id: number; label: string; color: string }>;
}

const DealProgressInfoCard: React.FC<DealProgressInfoCardProps> = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-[600px] flex flex-col overflow-hidden">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
        {/* SECTION 1: PERSONAL INFORMATION */}
        <section>
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[18px] font-bold text-[#444444] flex items-center gap-2">
              Personal Information <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="inline-block bg-[#3E3E70] text-white text-[11px] font-bold px-3 py-1 rounded-full mb-6">
            ID: 80234
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-[13px]">Sales Qualified Date</p>
              <p className="text-[#111111] text-[16px] font-bold">20/08/2025</p>
            </div>

            <div>
              <p className="text-gray-400 text-[13px] mb-2">Client</p>
              <div className="bg-[#F3F4FF] rounded-xl p-4 grid grid-cols-2 gap-y-3">
                <div>
                  <p className="text-gray-400 text-[12px]">Contact</p>
                  <p className="text-[#111111] font-bold text-[15px]">
                    Saud Ismail
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-[12px]">Phone</p>
                  <p className="text-[#444444] font-medium text-[15px] underline underline-offset-2">
                    +971 52 411 8600
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-400 text-[12px]">Email</p>
                  <p className="text-[#111111] font-bold text-[15px]">
                    saudismail89@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-[13px]">
                Do you have multiple policies for same contact?
              </p>
              <p className="text-gray-300 italic text-[14px]">field is empty</p>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
            <div className="flex gap-4">
              <button className="text-[13px] text-gray-500 font-medium underline">
                Select field
              </button>
              <button className="text-[13px] text-gray-500 font-medium underline">
                Create Field
              </button>
            </div>
            <button className="text-[13px] text-gray-400 hover:text-red-400 transition-colors">
              Delete Section
            </button>
          </div>
        </section>

        {/* SECTION 2: DEAL INFORMATION */}
        <section>
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[16px] font-bold text-[#444444] flex items-center gap-2 uppercase">
              Deal Information <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-gray-400 text-[13px]">Created on</p>
              <p className="text-[#111111] text-[16px] font-bold">
                Aug 20, 2025 11:02 am
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-[13px] mb-1">
                Responsible Person
              </p>
              <div className="flex items-center gap-2">
                <UserCircle2 size={32} className="text-[#5D5FEF]" />
                <span className="text-[#111111] font-bold text-[16px]">
                  Munzira Muneer
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              {[
                { label: "Source", value: "Insurance Inquiry New" },
                { label: "Modified on", value: "Aug 20, 2025 11:15 am" },
                { label: "Stage", value: "Potential Customer" },
                { label: "DEAL SCORING", value: "field is empty", empty: true },
                {
                  label: "Existing Insurance Expiry",
                  value: "field is empty",
                  empty: true,
                },
                {
                  label: "Existing Insurer",
                  value: "field is empty",
                  empty: true,
                },
                { label: "UTM Parameters", value: "None" },
                {
                  label: "Quote Sharing Date & Time",
                  value: "field is empty",
                  empty: true,
                },
                { label: "Salary Scale", value: "> 4000 AED" },
                {
                  label: "Members Details",
                  value: "field is empty",
                  empty: true,
                },
                { label: "Emirates of visa", value: "Dubai" },
                {
                  label: "Submission Date & Time old",
                  value: "field is empty",
                  empty: true,
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <p className="text-gray-400 text-[13px] mb-1">{item.label}</p>
                  <p
                    className={`text-[15px] ${item.empty ? "text-gray-300 italic font-normal" : "text-[#111111] font-bold"}`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-100">
            <div className="flex gap-4">
              <button className="text-[13px] text-gray-500 font-medium underline">
                Select field
              </button>
              <button className="text-[13px] text-gray-500 font-medium underline">
                Create Field
              </button>
            </div>
            <button className="text-[13px] text-gray-400 hover:text-red-400 transition-colors">
              Delete Section
            </button>
          </div>
        </section>
      </div>

      {/* Internal CSS for the custom scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #DDE2E8;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default DealProgressInfoCard;
