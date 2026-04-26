import React from "react";
import { Download, Info, Link as LinkIcon, UserCircle2 } from "lucide-react";
import { API_BASE } from "@/lib/apiClient";
import type { DealDocumentSummary, DealsProgressViewModel } from "../types";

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

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "field is empty";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  return String(value);
}

function isEmptyValue(value: unknown): boolean {
  return value === null || value === undefined || value === "";
}

function fileUrl(value: string | null): string {
  if (!value) return "#";
  if (/^https?:\/\//i.test(value)) return value;
  return `${API_BASE}${value.startsWith("/") ? value : `/${value}`}`;
}

function documentFileName(document: DealDocumentSummary): string {
  if (document.file_name) return document.file_name;
  if (!document.file) return "Document";
  return document.file.split("/").pop() || "Document";
}

const MOTOR_DETAIL_FIELDS: Array<{ key: string; label: string }> = [
  { key: "nationality", label: "Nationality" },
  { key: "emirates_id", label: "Emirates Id" },
  { key: "id_expiry_dt", label: "ID-Expiry Date" },
  { key: "date_of_birth", label: "Date of Birth" },
  { key: "gender", label: "Gender" },
  { key: "emirate", label: "Emirate" },
  { key: "license_no", label: "License No." },
  { key: "license_from_dt", label: "License From Date" },
  { key: "license_to_dt", label: "License To Date" },
  { key: "chassis_number", label: "Chassis No./Vin No" },
  { key: "reg_number", label: "Registration No." },
  { key: "reg_dt", label: "Registration Date" },
  { key: "plate_code", label: "Plate Code" },
  { key: "plate_source", label: "Plate Source" },
  { key: "tcf_number", label: "TCF No." },
  { key: "ncd_years", label: "NCD Years" },
  { key: "traffic_tran_type", label: "Traffic Tran Type" },
  { key: "is_veh_brand_new", label: "Is Vehicle Brand New?" },
  { key: "agency_repair", label: "Agency Repair" },
  { key: "model_year", label: "Model Year" },
  { key: "make_id", label: "Make ID" },
  { key: "model_id", label: "Model ID" },
  { key: "trim_id", label: "Trim ID" },
  { key: "body_type_id", label: "Body Type Id" },
  { key: "engine_capacity_id", label: "Engine Capacity id" },
  { key: "transmission_id", label: "Transmission ID" },
  { key: "is_gcc_spec", label: "IsGccSpec" },
  { key: "mileage", label: "Mileage" },
  { key: "valuation_date", label: "Valuation Date" },
  { key: "insurance_type", label: "Insurance Type" },
  { key: "sub_type", label: "Sub Type" },
];

const DETAIL_FIELD_DENYLIST = new Set([
  "id",
  "lead",
  "documents",
  "stage_label",
  "stage_id",
  "created_at",
  "updated_at",
  "document_lists",
]);

function genericDetailFields(fields: Record<string, unknown>) {
  return Object.entries(fields)
    .filter(([key]) => !DETAIL_FIELD_DENYLIST.has(key))
    .map(([key, value]) => ({
      label: key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
      value,
    }));
}

function documentTypeLabel(value: string): string {
  return (value || "Document")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const DealProgressInfoCard: React.FC<DealProgressInfoCardProps> = ({
  deal,
  onEditDeal,
}) => {
  const productLabel = (deal?.productType || "Motor").toUpperCase();
  const detailItems =
    deal?.productType?.toLowerCase() === "motor" || !deal?.productType
      ? MOTOR_DETAIL_FIELDS.map(({ key, label }) => ({
          label,
          value: deal?.detailFields?.[key],
        }))
      : genericDetailFields(deal?.detailFields ?? {});
  const documents = deal?.documents ?? [];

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
              Deal Information - {productLabel}{" "}
              <Info size={16} className="text-gray-400" />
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

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-5 border-t border-gray-100 pt-4">
              {detailItems.map((item, idx) => {
                const empty = isEmptyValue(item.value);
                return (
                <div key={idx}>
                  <p className="text-gray-400 text-[13px] mb-1">{item.label}</p>
                  <p
                    className={`text-[15px] break-words ${empty ? "text-gray-300 italic font-normal" : "text-[#444444] font-semibold"}`}
                  >
                    {formatValue(item.value)}
                  </p>
                </div>
                );
              })}
            </div>

            <div className="border-t border-gray-100 pt-7">
              <h3 className="mb-5 flex items-center gap-2 text-[15px] font-bold text-[#333333]">
                Document List <Info size={15} className="text-gray-400" />
              </h3>

              {documents.length === 0 ? (
                <p className="text-[14px] italic text-gray-300">
                  field is empty
                </p>
              ) : (
                <div className="divide-y divide-gray-100 border-y border-gray-100">
                  {documents.map((document) => (
                    <div
                      key={document.id}
                      className="grid grid-cols-[140px_1fr] gap-3 py-3 text-[13px]"
                    >
                      <p className="font-bold text-[#333333]">
                        {documentTypeLabel(document.document_type)}:
                      </p>
                      <div className="flex min-w-0 items-center gap-3 text-[#555555]">
                        <LinkIcon className="h-4 w-4 shrink-0 text-gray-400" />
                        <span className="truncate">{documentFileName(document)}</span>
                        {document.file ? (
                          <a
                            href={fileUrl(document.file)}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-auto shrink-0 rounded p-1 text-gray-400 hover:bg-gray-50 hover:text-[#5D5FEF]"
                            aria-label={`Download ${documentFileName(document)}`}
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
