import {
  Search,
  Download,
  Plus,
  SlidersHorizontal,
  ChevronRight,
} from 'lucide-react';
import { CardSeparator, SummaryCard, StatusBadge } from '../components/summeryCard';
import { useBillingData } from '../hooks/data';

const BillingPage = () => {
  const {
    activeTab,
    setActiveTab,
    activeTimeframe,
    setActiveTimeframe,
    searchQuery,
    setSearchQuery,
    stats,
    invoices,
  } = useBillingData();

  return (
    <div className="min-h-screen bg-[#E9EEF5] p-8 font-sans text-slate-700 antialiased">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-[13px] text-slate-500 mb-6" aria-label="Breadcrumb">
        <span className="hover:text-[#7472CC] cursor-pointer transition-colors">Home</span>
        <ChevronRight className="w-4 h-4 mx-1" />
        <span className="text-slate-800 font-medium">Billing & Reconciliation</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-[#333333] mb-1 tracking-tight">Billing & Reconciliation</h1>
        <p className="text-slate-500 text-[14px]">Manage invoices and reconcile with insurer statements</p>
      </header>

      {/* Navigation & Controls */}
      <div className="flex flex-wrap items-center gap-6 mb-2.5">
        <div className="flex items-center bg-[#7472CC] p-1.5 rounded-[10px] shadow-sm">
          {(['Invoices', 'Reconciliation', 'Reports'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ width: tab === 'Reconciliation' ? '134px' : tab === 'Invoices' ? '110px' : '100px', height: '30px' }}
              className={`flex items-center justify-center text-[13px] font-semibold rounded-[6px] transition-all duration-200 ${
                activeTab === tab ? 'bg-white text-[#7472CC] shadow-sm' : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex gap-2" role="group" aria-label="Timeframe selection">
          {['7 days', '30 days', '90 days', 'This Year'].map((time) => (
            <button
              key={time}
              onClick={() => setActiveTimeframe(time)}
              className={`px-4 py-1.5 rounded-[8px] text-[13px] font-semibold border transition-all duration-200 ${
                activeTimeframe === time
                  ? 'bg-[#7472CC] text-white border-[#7472CC] shadow-sm'
                  : 'bg-white text-[#7472CC] border-slate-200 hover:border-[#7472CC] hover:bg-slate-50'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards Section */}
      <div
        className="flex mb-2.5 items-center"
        style={{ width: '810px', height: '90px', gap: '0px' }}
      >
        {stats.map((stat, idx) => (
          <div key={`${stat.type}-${idx}`} className="contents">
            <SummaryCard stat={stat} />
            {idx < stats.length - 1 && <CardSeparator />}
          </div>
        ))}
      </div>

      {/* Main Table Content */}
      <div className="bg-white rounded-[16px] shadow-[0_2px_15px_rgba(0,0,0,0.03)] overflow-hidden border border-slate-100">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#333333]">Invoices</h2>
            <div className="text-[14px] text-slate-400 font-medium">{invoices.length} results found</div>
          </div>

          {/* <div className="flex flex-col md:flex-row md:items-center justify-end gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7472CC]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID or customer..."
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[14px] focus:outline-none focus:ring-2 focus:ring-[#7472CC]/20 focus:bg-white transition-all shadow-inner"
              />
            </div>
            <button className="p-2.5 text-[#7472CC] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-[#7472CC] text-white px-6 py-2.5 rounded-xl text-[14px] font-bold hover:bg-[#6361B5] transition-all hover:shadow-lg active:scale-95">
              <Plus className="w-4 h-4 stroke-[3px]" />
              Create Invoice
            </button>
          </div> */}
              {/* <div className="flex flex-col md:flex-row md:items-center justify-end gap-4 mb-8"> */}

            {/* SEARCH BAR - UPDATED TO EXACT SPECIFICATIONS */}
            {/* <div 
            //   className="relative flex items-center bg-slate-50 border border-slate-200 rounded-full overflow-hidden"
              style={{ 
                width: '353px', 
                height: '34px',
                opacity: 1,
                gap: '8px',
                paddingTop: '12px', // Space/300 approx
                paddingBottom: '12px', // Space/300 approx
                paddingLeft: '16px', // Space/400 approx
                paddingRight: '16px' // Space/400 approx
              }}
            >
              <Search className="w-4 h-4 text-[#7472CC] shrink-0" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search" 
                className="w-full h-full bg-transparent text-[14px] focus:outline-none placeholder:text-slate-400"
              />
            </div> */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            {/* Empty space/placeholder to balance the right-side buttons if needed, 
                but using justify-between and centering the search bar in the middle */}
            
            <div className="hidden md:block flex-1"></div>

            {/* SEARCH BAR - CENTERED & EXACT SPECIFICATIONS */}
            <div 
              className="relative flex items-center bg-slate-50 border border-slate-200 rounded-full overflow-hidden shrink-0 mx-auto"
              style={{ 
                width: '353px', 
                height: '34px',
                opacity: 1,
                gap: '8px',
                paddingTop: '12px', 
                paddingBottom: '12px', 
                paddingLeft: '16px', 
                paddingRight: '16px' 
              }}
            >
              <Search className="w-4 h-4 text-[#7472CC] shrink-0" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search" 
                className="w-full h-full bg-transparent text-[14px] focus:outline-none placeholder:text-slate-400"
              />
            </div>

            <button className="p-2.5 text-[#7472CC] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-[#7472CC] text-white px-6 py-2.5 rounded-xl text-[14px] font-bold hover:bg-[#6361B5] transition-all hover:shadow-lg active:scale-95">
              <Plus className="w-4 h-4 stroke-[3px]" />
              Create Invoice
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2E2C6B] text-white">
                  <th className="p-5 w-12">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-transparent cursor-pointer" />
                  </th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Invoice-ID</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Policy Number</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Customer</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Premium</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Issue Date</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Due Date</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider">Status</th>
                  <th className="p-5 font-semibold text-[12px] uppercase tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv, idx) => (
                  <tr key={inv.id} className={`hover:bg-slate-50/80 transition-colors ${idx % 2 !== 0 ? 'bg-slate-50/30' : ''}`}>
                    <td className="p-5">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 cursor-pointer" />
                    </td>
                    <td className="p-5 text-[14px] font-semibold text-slate-800">{inv.id}</td>
                    <td className="p-5 text-[14px] text-slate-600 font-medium">{inv.policyNumber}</td>
                    <td className="p-5 text-[14px] text-slate-600">{inv.customerName}</td>
                    <td className="p-5 text-[14px] font-bold text-[#2E2C6B]">{inv.premium}</td>
                    <td className="p-5 text-[14px] text-slate-500">{inv.issueDate}</td>
                    <td className="p-5 text-[14px] text-slate-500">{inv.dueDate}</td>
                    <td className="p-5">
                      <StatusBadge status={inv.status} />
                    </td>
                    <td className="p-5">
                      <div className="flex items-center justify-center gap-3">
                        <button className="flex items-center gap-2 text-slate-400 hover:text-[#7472CC] transition-colors p-1" title="Download Invoice">
                          <Download className="w-5 h-5" />
                        </button>
                        {inv.status !== 'Paid' && (
                          <button className="text-[12px] font-bold text-[#7472CC] hover:underline whitespace-nowrap">
                            Send Reminder
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {invoices.length === 0 && (
              <div className="p-20 text-center text-slate-400 font-medium">
                No invoices found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;