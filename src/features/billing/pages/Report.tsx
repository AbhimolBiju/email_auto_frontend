

import React from 'react';
import { ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import { ReportCard } from '../components/ReportCard';
import { useBillingDashboard } from '../hooks/data';
import type { Timeframe } from '../types';
import { cn } from "@/lib/utils";

export default function BillingReconciliationPage() {
  const { 
    activeTab, 
    setActiveTab, 
    activeTimeframe, 
    setActiveTimeframe, 
    reports 
  } = useBillingDashboard();

  return (
    <div className="min-h-screen bg-[#e9eff6] p-4 sm:p-6 md:p-10 lg:px-20 selection:bg-[#6b6ae0]/20 overflow-x-hidden">
      {/* Breadcrumb Navigation - Scrollable on very small mobile */}
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-slate-400 mb-8 font-black overflow-x-auto whitespace-nowrap no-scrollbar">
        <span className="hover:text-slate-600 cursor-pointer transition-colors shrink-0">Home</span>
        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" strokeWidth={4} />
        <span className="text-[#1e293b] shrink-0">Billing & Reconciliation</span>
      </nav>

      {/* Hero Header Section */}
      <header className="mb-10">
        <h1 className="text-2xl md:text-[28px] font-black text-[#1e293b] tracking-tight leading-none">
          Billing & Reconciliation
        </h1>
        <p className="text-sm md:text-[15px] text-[#64748b] mt-2 font-medium opacity-90">
          Manage invoices and reconcile with insurer statements
        </p>
      </header>

      {/* Global Controls - mb-[10px] for exact distance to cards */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-[10px]">
        {/* Navigation Tabs (Specific Style: #7472CC) - Content remains constant */}
        <div className="flex items-center bg-[#7472CC] p-1.5 rounded-[10px] shadow-sm shrink-0 w-fit">
          {(['Invoices', 'Reconciliation', 'Reports'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                width: tab === 'Reconciliation' ? '134px' : tab === 'Invoices' ? '110px' : '100px',
                height: '30px' 
              }}
              className={cn(
                "flex items-center justify-center text-[13px] font-semibold rounded-[6px] transition-all duration-200",
                activeTab === tab 
                  ? "bg-white text-[#7472CC] shadow-sm" 
                  : "text-white/90 hover:text-white hover:bg-white/10"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Timeframe Selection - Flex wrap handles responsiveness while keeping design constant */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Timeframe selection">
          {['7 days', '30 days', '90 days', 'This Year'].map((time) => (
            <button
              key={time}
              onClick={() => setActiveTimeframe(time as Timeframe)}
              className={cn(
                "px-4 py-1.5 rounded-[8px] text-[13px] font-semibold border transition-all duration-200",
                activeTimeframe === time
                  ? "bg-[#7472CC] text-white border-[#7472CC] shadow-sm"
                  : "bg-white text-[#7472CC] border-slate-200 hover:border-[#7472CC] hover:bg-slate-50"
              )}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="w-full">
        {activeTab === 'Reports' ? (
          /* The "no-scrollbar" and "overflow-x-auto" ensures that on mobile, 
             the row of cards and 133px dividers stay in a single line,
             preserving the exact layout requested.
          */
          <div className="w-full overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex flex-row items-center min-w-max">
              {reports.map((report, index) => (
                <React.Fragment key={report.id}>
                  <ReportCard 
                    title={report.title}
                    metrics={report.metrics}
                  />
                  {index < reports.length - 1 && (
                    <div 
                      className="flex items-center shrink-0" 
                      style={{ padding: '0 15px' }}
                    >
                      {/* Divider line constant 133px height */}
                      <div 
                        style={{ 
                          width: '1px', 
                          height: '133px', 
                          backgroundColor: '#D1D1D6',
                          opacity: 1
                        }} 
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            {activeTab === 'Invoices' ? (
              <>
                <FileText className="w-12 h-12 text-[#7472CC] mb-4 opacity-20" />
                <h2 className="text-lg sm:text-xl font-bold text-[#1e293b]">Invoices Dashboard</h2>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-12 h-12 text-[#7472CC] mb-4 opacity-20" />
                <h2 className="text-lg sm:text-xl font-bold text-[#1e293b]">Reconciliation View</h2>
              </>
            )}
            <p className="text-slate-500 mt-2 max-w-md text-sm sm:text-base">
              Data will be displayed here for the selected timeframe.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}


