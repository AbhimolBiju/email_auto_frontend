import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InvoiceIllustration } from "../../policy/components/InvoiceIllustration";
import { Card } from "@/components/ui/card";

export default function CorporateInvoicePage() {
  const navigate = useNavigate();
  const [selectedForm, setSelectedForm] = useState<"Individual" | "Corporate">(
    "Corporate",
  );
//   const [riskLevel, setRiskLevel] = useState<"Low" | "Medium" | "High">("High");

  const handleFormTypeChange = (type: "Individual" | "Corporate") => {
    if (type === selectedForm) return;
    setSelectedForm(type);
    if (type === "Individual") {
      navigate("/invoice-page");
    }
  };

  return (
    <div className="bg-[#f8faff] p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 flex flex-col gap-8">
        <div className="flex items-center justify-center p-4 w-full">
          <InvoiceIllustration />
        </div>

        <div className="w-full">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              Create a New Invoice
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Create New Invoice for the Product purchased
            </p>
            <div className="mt-6 mb-4 flex flex-wrap items-center gap-3 rounded-full border border-slate-200 bg-slate-50 p-1.5 max-w-max">
              {(["Individual", "Corporate"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleFormTypeChange(type)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    selectedForm === type
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="h-0.5 bg-slate-100 w-full" />
          </header>

          <Card className="p-6 border border-slate-200 bg-white">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Corporate
                </h2>
              </div>
              {/* <div className="flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
                {(["Low", "Medium", "High"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setRiskLevel(level)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      riskLevel === level
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-white"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div> */}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  defaultValue="Al Khuda Consultants LLP"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Licence Type
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Commercial</option>
                  <option>Individual</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Trade Licence ID
                </label>
                <input
                  type="text"
                  defaultValue="DUAE-2024-11111560"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="ahmad.mohammed@gmail.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Phone No.
                </label>
                <input
                  type="text"
                  defaultValue="+971 4525-25-2051"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  defaultValue="1245, Street 20, Dubai"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  PO Box
                </label>
                <input
                  type="text"
                  defaultValue="5000004"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Producer
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>GIG</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Contact Person
                </label>
                <input
                  type="text"
                  defaultValue="Sania Shaikh"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Main Customer
                </label>
                <input
                  type="text"
                  defaultValue="Ahmad Mohammed"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Creation Date
                </label>
                <input
                  type="date"
                  defaultValue="2025-03-12"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  First Business Date
                </label>
                <input
                  type="date"
                  defaultValue="2025-03-12"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Insured Name
                </label>
                <input
                  type="text"
                  defaultValue="Ahmad Mohammed"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  ID Expiry Date
                </label>
                <input
                  type="date"
                  defaultValue="2028-02-25"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Resident
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Dubai</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Nationality
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>UAE Citizen</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Date of Incorporation
                </label>
                <input
                  type="date"
                  defaultValue="2020-08-01"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Company Activity
                </label>
                <input
                  type="text"
                  defaultValue="IT Hardware"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Delivery Channel
                </label>
                <input
                  type="text"
                  defaultValue="Lead Source"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  PEP
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>No</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Remarks
                </label>
                <input
                  type="text"
                  defaultValue="From AML trace"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-slate-200 bg-white">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              UBO Details
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  defaultValue="Ahmad Mohammed"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  EID/Passport
                </label>
                <input
                  type="text"
                  defaultValue="P-ARE-ZK8K81404"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  defaultValue="1998-04-14"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Nationality
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>UAE Citizen</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Phone No.
                </label>
                <input
                  type="text"
                  defaultValue="+971 4525-25-2051"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Designation
                </label>
                <input
                  type="text"
                  defaultValue="Sales Manager"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-slate-200 bg-white">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Attachments
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-700">📄</span>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        PRO_DOC1124.pdf
                      </p>
                      <p className="text-xs text-slate-500">Policy documents</p>
                    </div>
                  </div>
                  <button className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-200">
                    Download
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-700">📄</span>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        User_Manual.pdf
                      </p>
                      <p className="text-xs text-slate-500">Policy documents</p>
                    </div>
                  </div>
                  <button className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-200">
                    Download
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">📄</span>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        Schedule.doc
                      </p>
                      <p className="text-xs text-slate-500">Policy Schedule</p>
                    </div>
                  </div>
                  <button className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-200">
                    Download
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Credit Note</span>
                    <span className="text-slate-500">No attachments</span>
                  </div>
                  <p className="text-xs text-slate-500">No attachments</p>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-blue-50 p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">📄</span>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        INVOICE12456054.pdf
                      </p>
                      <p className="text-xs text-slate-500">
                        Debit Note/Invoice
                      </p>
                    </div>
                  </div>
                  <button className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100">
                    Download
                  </button>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Other Documents</span>
                    <span className="text-slate-500">No attachments</span>
                  </div>
                  <p className="text-xs text-slate-500">No attachments</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-slate-200 bg-white">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Transaction
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Payment Type
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Direct payment</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Insurer Name
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Promise Insurance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Invoice Date
                </label>
                <input
                  type="date"
                  defaultValue="2026-02-25"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Policy Start Date
                </label>
                <input
                  type="date"
                  defaultValue="2026-02-25"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Premium Currency
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>AED</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Premium Currency
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>AED</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Branch
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Promise Insurance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Centre
                </label>
                <input
                  type="text"
                  defaultValue="1245, Street 20, Dubai"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-slate-200 bg-white">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Calculation
            </h3>
            <div className="grid grid-cols-10 gap-3 text-[10px] text-slate-500 mb-4">
              <div />
              <div>Net Premium</div>
              <div>Charges</div>
              <div>Total Premium</div>
              <div>Discount %</div>
              <div>Discount Amount</div>
              <div>Commission %</div>
              <div>Fees</div>
              <div>VAT Amount</div>
              <div>Net Due</div>
            </div>
            {[
              { label: "Insurance Company" },
              { label: "Insurance Reference" },
            ].map((row, rIdx) => (
              <div
                key={rIdx}
                className="grid grid-cols-10 gap-3 items-center mb-3"
              >
                <div className="text-xs font-medium text-slate-700 leading-tight">
                  {row.label}
                </div>
                {[
                  "12,329.00",
                  "37.00",
                  "12,366.00",
                  "0.00",
                  "0.00",
                  "0.00",
                  "0.00",
                  "0.00",
                  "0.00",
                ].map((val, idx) => (
                  <input
                    key={idx}
                    defaultValue={val}
                    className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm focus:bg-white focus:outline-none"
                  />
                ))}
              </div>
            ))}
          </Card>

          <Card className="p-6 border border-slate-200 bg-white">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Status Overview
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  User Name
                </label>
                <input
                  type="text"
                  defaultValue="Ahmed Khan"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  defaultValue="2026-02-25"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Status
                </label>
                <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Assigned User
                </label>
                <input
                  type="text"
                  defaultValue="Ahmed Khan"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="inline-flex items-center justify-center rounded-xl bg-[#6366F1] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4F46E5]">
                Save
              </button>
              <button className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Policy
              </button>
              <button className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Lost
              </button>
              <button className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Reject
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
