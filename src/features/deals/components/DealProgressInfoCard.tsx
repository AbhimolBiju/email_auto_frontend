import React from "react";
import { Info, UserCircle2 } from "lucide-react";
import type { DealsProgressViewModel } from "../types";

interface DealProgressInfoCardProps {
  currentStep?: number;
  steps?: Array<{ id: number; label: string; color: string }>;
  deal?: DealsProgressViewModel;
  onEditDeal?: () => void;
}

function formatDate(value: string): string {
  if (!value) return "field is empty";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatDateTime(value: string): string {
  if (!value) return "field is empty";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

const DealProgressInfoCard: React.FC<DealProgressInfoCardProps> = ({
  currentStep,
  steps,
  deal,
  onEditDeal,
}) => {
  const activeStepLabel =
    steps?.find((step) => step.id === currentStep)?.label ??
    deal?.stageLabel ??
    "Potential Customer";

  return (
    <div className="rounded-2xl shadow-sm border border-gray-100 h-[600px] flex flex-col overflow-hidden">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-12">
        {/* SECTION 1: PERSONAL INFORMATION */}
        <section className="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[18px] font-bold text-[#444444] flex items-center gap-2">
              Personal Information <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="inline-block bg-[#3E3E70] text-white text-[11px] font-bold px-3 py-1 rounded-full mb-6">
            ID: {deal?.dealId ?? "-"}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-[13px]">Sales Qualified Date</p>
              <p className="text-[#111111] text-[16px] font-bold">
                {formatDate(deal?.createdAt ?? "")}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-[13px] mb-2">Client</p>
              <div className="bg-[#F3F4FF] rounded-xl p-4 grid grid-cols-2 gap-y-3">
                <div>
                  <p className="text-gray-400 text-[12px]">Contact</p>
                  <p className="text-[#111111] font-bold text-[15px]">
                    {deal?.leadName || "field is empty"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-[12px]">Phone</p>
                  <p className="text-[#444444] font-medium text-[15px] underline underline-offset-2">
                    {deal?.phone || "field is empty"}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-400 text-[12px]">Email</p>
                  <p className="text-[#111111] font-bold text-[15px]">
                    {deal?.email || "field is empty"}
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
        <section className="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[16px] font-bold text-[#444444] flex items-center gap-2 uppercase">
              Deal Information <Info size={16} className="text-gray-400" />
            </h2>
            <button
              type="button"
              onClick={onEditDeal}
              disabled={!onEditDeal}
              className="text-[13px] text-gray-400 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              Edit
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-gray-400 text-[13px]">Created on</p>
              <p className="text-[#111111] text-[16px] font-bold">
                {formatDateTime(deal?.createdAt ?? "")}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-[13px] mb-1">
                Responsible Person
              </p>
              <div className="flex items-center gap-2">
                <UserCircle2 size={32} className="text-[#5D5FEF]" />
                <span className="text-[#111111] font-bold text-[16px]">
                  {deal?.responsibleName || "field is empty"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              {[
                { label: "Source", value: deal?.source || "field is empty" },
                {
                  label: "Modified on",
                  value: formatDateTime(deal?.updatedAt ?? ""),
                },
                { label: "Stage", value: activeStepLabel },
                {
                  label: "Product Type",
                  value: deal?.productType || "field is empty",
                },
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
                {
                  label: "Delivery Channel",
                  value: deal?.deliveryChannel || "field is empty",
                  empty: !deal?.deliveryChannel,
                },
                {
                  label: "Quote Sharing Date & Time",
                  value: "field is empty",
                  empty: true,
                },
                {
                  label: "Status",
                  value: deal?.status || "field is empty",
                  empty: !deal?.status,
                },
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

        {/* SECTION 3: POLICY ISSUANCE INFORMATION */}
        <section className="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[16px] font-bold text-[#444444] flex items-center gap-2 uppercase">
              Policy Issuance Information{" "}
              <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {[
              { label: "Payment Done Date", value: "Aug 27, 2025" },
              {
                label: "Insured Full Name",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Sponsor/Company Name",
                value: "field is empty",
                empty: true,
              },
              { label: "Policy Number", value: "field is empty", empty: true },
              {
                label: "Policy Start Date",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Policy Expiry Date",
                value: "field is empty",
                empty: true,
              },
              { label: "E-Card", value: "field is empty", empty: true },
              { label: "Tax Invoice", value: "field is empty", empty: true },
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

          <div className="flex items-center justify-between gap-4 mt-6 pt-4 border-t border-gray-100">
            <div>
              <p className="text-gray-400 text-[13px]">Net Premium</p>
              <p className="text-[#111111] text-[16px] font-bold">0</p>
            </div>
            <button className="rounded-xl bg-[#5D5FEF] px-4 py-2 text-white text-[13px] font-semibold hover:bg-[#4a4ae5] transition-colors">
              Receive Payment
            </button>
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

        {/* SECTION 4: GENERAL INFORMATION */}
        <section className="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[16px] font-bold text-[#444444] flex items-center gap-2 uppercase">
              General Information <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {[
              { label: "Type of Health Insurance", value: "Aug 27, 2025" },
              { label: "Gender", value: "field is empty", empty: true },
              {
                label: "Currently Insured ?",
                value: "field is empty",
                empty: true,
              },
              { label: "Salary Band", value: "field is empty", empty: true },
              { label: "Emirates old", value: "field is empty", empty: true },
              { label: "Emirates old", value: "field is empty", empty: true },
              {
                label: "Preferred Hospitals/Clinics",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Specific Benefits",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Basic Plan Type",
                value: "field is empty",
                empty: true,
              },
              { label: "Co-Payment", value: "field is empty", empty: true },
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

        {/* SECTION 5: UNDERWRITING REQUIREMENTS AND DOCUMENTS */}
        <section className="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
            <h2 className="text-[16px] font-bold text-[#444444] flex items-center gap-2 uppercase">
              Underwriting Requirements and Documents{" "}
              <Info size={16} className="text-gray-400" />
            </h2>
            <button className="text-[13px] text-gray-400 hover:underline">
              Edit
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {[
              {
                label: "Sponsor Documents",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Dependents Documents Set 2",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Additional Documents",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Medical Application Form",
                value: "field is empty",
                empty: true,
              },
              {
                label: "COC (if applicable)",
                value: "field is empty",
                empty: true,
              },
              { label: "BOR", value: "field is empty", empty: true },
              { label: "No. of Members", value: "field is empty", empty: true },
              {
                label: "Visa Copy/Entry Visa",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Comparison Quote",
                value: "field is empty",
                empty: true,
              },
              {
                label: "Cash Back Offered",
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
