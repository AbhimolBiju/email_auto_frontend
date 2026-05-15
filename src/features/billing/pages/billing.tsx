import {
  ChevronRight,
  Download,
  Plus,
  Search,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import { ReconciliationSubTabs } from "../components/ReconciliationSubTabs";
import { ReportsView } from "../components/ReportView";
import { SummaryCard } from "../components/SummaryCard";
import { useBillingData } from "../hooks/useBillingdata";
import { useRef } from "react";
import { Link } from "react-router-dom";

const BillingPage: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    recSubTab,
    setRecSubTab,
    activeTimeframe,
    setActiveTimeframe,
    searchQuery,
    setSearchQuery,
    stats,
    invoices,
    reconciliationData,
  } = useBillingData();

  // Reference for the hidden file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isReconciliation = activeTab === "Reconciliation";
  const isReports = activeTab === "Reports";

  // Handler for file selection
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("File selected:", file.name);
      // Logic for processing file would go here
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-[#E9EEF5] p-8 font-sans text-slate-700 antialiased">
      {/* Hidden Native File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".csv,.xlsx,.xls,.xml,.txt"
      />

      {/* Breadcrumbs */}
      <nav className="flex items-center text-[12px] text-slate-500 mb-6">
        <span className="hover:text-[#7472CC] cursor-pointer">Home</span>
        <ChevronRight className="w-3.5 h-3.5 mx-1" />
        <span className="text-slate-800 font-medium">
          Billing & Reconciliation
        </span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-[#333333] mb-1">
          Billing & Reconciliation
        </h1>
        <p className="text-slate-500 text-[13px]">
          Manage invoices and reconcile with insurer statements
        </p>
      </header>

      {/* Main Tab Switcher */}
      <div className="flex flex-wrap items-center gap-6 mb-4">
        <div className="flex items-center bg-[#7472CC] p-1.5 rounded-[10px] shadow-sm">
          {(["Invoices", "Reconciliation", "Reports"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                width:
                  tab === "Reconciliation"
                    ? "134px"
                    : tab === "Invoices"
                      ? "110px"
                      : "100px",
                height: "30px",
              }}
              className={`flex items-center justify-center text-[13px] font-semibold rounded-[6px] transition-all duration-200 ${
                activeTab === tab
                  ? "bg-white text-[#7472CC] shadow-sm"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              {tab === "Reports" ? "Report" : tab}
            </button>
          ))}
        </div>

        {/* Timeframe selector */}
        <div className="flex gap-2">
          {["7 days", "30 days", "90 days", "This Year"].map((time) => (
            <button
              key={time}
              onClick={() => setActiveTimeframe(time)}
              className={`px-4 py-1.5 rounded-[8px] text-[12px] font-semibold border transition-all duration-200 ${
                activeTimeframe === time
                  ? "bg-[#7472CC] text-white border-[#7472CC] shadow-sm"
                  : "bg-white text-[#7472CC] border-slate-200 hover:bg-slate-50"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      {!isReports && (
        <div
          className="flex mb-4"
          style={{ width: "810px", height: "90px", gap: "15px" }}
        >
          {stats.map((stat, idx) => (
            <SummaryCard key={idx} stat={stat} />
          ))}
        </div>
      )}

      {/* Main Content Area */}
      {isReports ? (
        <div className="mt-8">
          <ReportsView />
        </div>
      ) : (
        <div className="bg-white rounded-[16px] shadow-[0_2px_15px_rgba(0,0,0,0.03)] overflow-hidden border border-slate-100">
          <div className="p-8">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-xl font-bold text-[#333333] mb-4">
                  {isReconciliation ? "Reconciliation Queue" : "Invoices"}
                </h2>
                {isReconciliation && (
                  <ReconciliationSubTabs
                    active={recSubTab}
                    onChange={setRecSubTab}
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="text-[13px] text-slate-400 font-medium">
                  5 results found
                </div>

                <div
                  className="relative flex items-center bg-slate-50 border border-slate-200 rounded-full overflow-hidden"
                  style={{
                    width: "353px",
                    height: "34px",
                    paddingLeft: "16px",
                    paddingRight: "16px",
                  }}
                >
                  <Search className="w-4 h-4 text-[#7472CC] mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="w-full bg-transparent text-[13px] focus:outline-none placeholder:text-slate-400"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button className="p-2 text-[#7472CC] bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                  {isReconciliation ? (
                    <button
                      onClick={triggerFileInput}
                      className="flex items-center gap-2 bg-white text-slate-700 border border-slate-300 px-4 py-2 rounded-lg text-[13px] font-bold hover:bg-slate-50 shadow-sm transition-all"
                    >
                      <Upload className="w-4 h-4" />
                      Import Insurer Statement
                    </button>
                  ) : (
                    <Link
                      to="/invoice-page"
                      className="flex items-center gap-2 bg-[#7472CC] text-white px-4 py-2 rounded-lg text-[13px] font-bold hover:bg-[#5E5AB0] shadow-sm transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      Create Invoice
                    </Link>
                  )}
                </div>
              </div>

              {/* Table */}
              <div className="overflow-hidden rounded-xl border border-slate-100">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#2E2C6B] text-white">
                      {!isReconciliation && (
                        <th className="p-4 w-10">
                          <input type="checkbox" className="rounded" />
                        </th>
                      )}
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        {isReconciliation ? "Rec-ID" : "Invoice-ID"}
                      </th>
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        Policy Number
                      </th>
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        {isReconciliation ? "Billed Amount" : "Premium"}
                      </th>
                      {isReconciliation && (
                        <>
                          <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                            Insurer Amount
                          </th>
                          <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                            Difference
                          </th>
                        </>
                      )}
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        Status
                      </th>
                      <th className="p-4 font-semibold text-[11px] uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(isReconciliation ? reconciliationData : invoices).map(
                      (row: any, idx: number) => (
                        <tr
                          key={row.id}
                          className={idx % 2 !== 0 ? "bg-slate-50/50" : ""}
                        >
                          {!isReconciliation && (
                            <td className="p-4">
                              <input type="checkbox" className="rounded" />
                            </td>
                          )}
                          <td className="p-4 text-[13px] font-semibold">
                            {isReconciliation ? (
                              row.id
                            ) : (
                              <Link
                                to="/invoice-page"
                                className="text-slate-900 hover:text-[#7472CC] transition-colors"
                              >
                                {row.id}
                              </Link>
                            )}
                          </td>
                          <td className="p-4 text-[13px] text-slate-600">
                            {row.policyNumber}
                          </td>
                          <td className="p-4 text-[13px] text-slate-600">
                            {isReconciliation ? (
                              row.customerName
                            ) : (
                              <Link
                                to="/invoice-page"
                                className="text-slate-600 hover:text-[#7472CC] transition-colors"
                              >
                                {row.customerName}
                              </Link>
                            )}
                          </td>
                          <td className="p-4 text-[13px] font-bold text-[#2E2C6B]">
                            {isReconciliation ? row.billedAmount : row.premium}
                          </td>
                          {isReconciliation && (
                            <>
                              <td className="p-4 text-[13px] text-slate-600">
                                {row.insurerAmount}
                              </td>
                              <td
                                className={`p-4 text-[13px] font-bold ${row.diffType === "Match" ? "text-emerald-500" : "text-rose-400"}`}
                              >
                                {row.difference}
                              </td>
                            </>
                          )}
                          <td className="p-4 text-[13px] text-slate-500">
                            {row.dueDate}
                          </td>
                          <td className="p-4">
                            <StatusBadge status={row.status} />
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Download className="w-4 h-4 text-slate-300 cursor-pointer hover:text-[#7472CC]" />
                              {isReconciliation && row.status !== "Matched" && (
                                <button className="px-2 py-1 text-[10px] font-bold border border-slate-200 rounded hover:bg-slate-50">
                                  Resolve
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingPage;
