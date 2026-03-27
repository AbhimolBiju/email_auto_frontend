// import { Bell, CheckCircle, ChevronRight, Clock, Eye, FileCheck, FileText, FileX, Heart, Menu, MoreHorizontal, Search, Settings, SlidersHorizontal, User, Users, XCircle } from "lucide-react";
// import { StatusBadge } from "../components/StatusBadge";
// import { MOCK_DATA } from "../constants/data";
// import StatCard from "../components/StatCard";
import { useMemo,  useState } from "react";
import {useLeadData} from "../hooks/useLeadData";
import { History } from 'lucide-react';
// import { Search } from "lucide-react";
// import { FileSearch } from "lucide-react";
import {
  Bell, CheckCircle, CheckCircle2, ChevronRight, ChevronDown,
  ClipboardCheck, Clock, CreditCard, FileSearch, FileText,
  FileUp, Filter, Grid, LayoutGrid, Heart, LinkIcon, List,
   Search, Settings, ShieldAlert,
  SlidersHorizontal,  UserCheck, Users
} from "lucide-react";






// import { Bell, CheckCircle, CheckCircle2, ChevronRight, ClipboardCheck, Clock, CreditCard, FileSearch, FileText, FileUp, Filter, Grid, Heart, LinkIcon, List, Menu, MoreHorizontal, Search, Settings, ShieldAlert, SlidersHorizontal, User, UserCheck, Users, XCircle } from "lucide-react";
import { FilterSelect } from "../components/FilterSelect";
import { SummaryCard } from "../components/SummaryCard";
import { WorkflowStep } from "../components/WorkflowStep";
// import filter from "react-icons/fa/filter";

export function Workflow() {
  const [activeTab, setActiveTab] = useState('7 days');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const summaryData = [
    { icon: ClipboardCheck, label: "Total Tasks", value: 6, colorClass: { bg: "bg-[#f0f2ff]", text: "text-[#6366f1]" } },
    { icon: Clock, label: "Pending with Customer", value: 4, colorClass: { bg: "bg-[#fff7ed]", text: "text-[#f97316]" } },
    { icon: Clock, label: "Pending with Underwriter", value: 2, colorClass: { bg: "bg-[#fff7ed]", text: "text-[#f97316]" } },
    { icon: CheckCircle2, label: "Completed Tasks", value: 6, colorClass: { bg: "bg-[#f0fdf4]", text: "text-[#22c55e]" } },
  ];

 const workflowStages = [
    { id: 1, label: "Leads", icon: Users, count: 2 },
    { id: 2, label: "Documents", icon: FileSearch, count: 6 },
    { id: 3, label: "Quotation", icon: FileText, count: 4 },
    { id: 4, label: "Acceptance", icon: UserCheck, count: 1 },
    { id: 5, label: "Issuance", icon: FileUp, count: 0 },
    { id: 6, label: "Billing", icon: CreditCard, count: 4 },
    { id: 7, label: "Claims", icon: ShieldAlert, count: 8 },
  ];

   const tableData: TableRowData[] = [
    {
      id: "175934",
      startDate: "14 mins ago",
      modified: "6 mins ago",
      firstName: "Saud Ismail",
      leadSource: { title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', url: "www.Insurancehub.ae" },
      responsible: "Quality Manager",
      phone: "+971 52 411 8600",
      stage: { label: "Sales Qualified Leads", progress: 100, color: "bg-emerald-500" }
    },
    ...Array(20).fill({
      id: "175932",
      startDate: "14 mins ago",
      modified: "6 mins ago",
      firstName: "Peter",
      leadSource: { title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', url: "www.Insurancehub.ae" },
      responsible: "Quality Manager",
      phone: "+971 52 411 8648",
      stage: { label: "Assigned", progress: 30, color: "bg-amber-500" }
    })
  ].slice(0, 10);
const tabs = ['7 days', '30 days', '90 days', 'This Year'];

  return (
    

    <div className="min-h-screen bg-[#f3f5f9] p-6 md:p-10 font-sans selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-6">

        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 mb-2">
          <span>Home</span>
          <ChevronRight size={12} className="text-slate-400" />
          <span className="text-slate-800 font-bold">Workflow Tasks</span>
        </div>

        {/* Time Filter Navigation */}
        <div 
          style={{ width: '304px', height: '28px', gap: '8px' }}
          className="flex items-center"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 h-full rounded-lg text-[11px] font-bold transition-all border whitespace-nowrap px-1 ${
                activeTab === tab 
                ? 'bg-[#6366f1] text-white border-[#6366f1] shadow-sm' 
                : 'bg-white text-[#6366f1] border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Summary Row */}
        <div className="flex flex-wrap" style={{ gap: '15px' }}>
          {summaryData.map((item, idx) => (
            <SummaryCard key={idx} {...item} />
          ))}
        </div>

        {/* Main Workflow Container */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mt-8">
          <div className="p-8 pb-12">
            
            {/* HEADING AND FILTERS ON THE SAME LINE 
                Refining distance based on image_23dc35.png
            */}
            <div className="flex flex-row items-end mb-10">
              
              <div className="relative inline-block pb-1 mb-0.5">
                <h2 className="text-[18px] font-bold text-[#6366f1] tracking-tight whitespace-nowrap">Workflow Tasks</h2>
                <div className="absolute bottom-0 left-0 w-16 h-0.5 bg-[#6366f1] rounded-full" />
              </div>

              {/* Filter Section: Precise spacing from heading */}
              <div 
                className="flex flex-wrap items-end" 
                style={{ marginLeft: '68px', gap: '24px' }}
              >
                <FilterSelect 
                  label="Select Department" 
                  options={["Motor", "Medical", "Travel"]} 


                  paddingRight={'10px'}
                  width="160px" 
                />
                <FilterSelect 
                  label="Select Priority" 
                  options={["High", "Medium", "Low"]} 
                  width="109px" 
                  paddingRight="14px"
                />
                <FilterSelect 
                paddingRight={'10px'}
                  label="Select Group" 
                  options={["Production", "Support", "Admin"]} 
                  width="160px" 
                />
              </div>
            </div>

            {/* Workflow Steps Container: Responsive and scrollable */}
            <div className="overflow-x-auto pb-4 -mx-2 px-2 no-scrollbar">
              <div 
                style={{ width: '1210px', height: '70px', gap: '15px' }} 
                className="flex items-center"
              >
                {workflowStages.map((stage) => (
                  <WorkflowStep 
                    key={stage.id}
                    id={stage.id}
                    icon={stage.icon}
                    label={stage.label}
                    count={stage.count}
                    isActive={stage.id === 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

 <div className="flex items-center bg-re justify-between pt-4">
          <div className="text-slate-500 text-[13px] font-bold">10 results found</div>
          <div className="flex items-center gap-4 flex-1 max-w-[600px] justify-center">
            <div className="relative w-full max-w-[400px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6366f1]" size={18} />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-12 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1]/10 shadow-sm"
              />
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-sm font-bold cursor-pointer whitespace-nowrap">
              Leads <ChevronDown size={16} className="text-[#6366f1]" />
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
             <SlidersHorizontal size={20} className="text-[#6366f1] cursor-pointer" />
             <div className="w-px h-6 bg-slate-200 mx-1" />
             <List size={22} className={viewMode === 'list' ? 'text-[#6366f1]' : ''} onClick={() => setViewMode('list')} />
             <LayoutGrid size={22} className={viewMode === 'grid' ? 'text-[#6366f1]' : ''} onClick={() => setViewMode('grid')} />
          </div>
        </div> 

         <div className="overflow-x-auto mt-6 -mx-8 px-8">
              <table className="w-full text-left border-collapse min-w-[1100px]">
                <thead>
                  <tr className="bg-[#2e346b] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="px-4 py-3 text-center w-10">
                      <input type="checkbox" className="rounded border-slate-400 accent-indigo-500" />
                    </th>
                    <th className="px-4 py-3 w-10 text-center"><Settings size={14} className="mx-auto" /></th>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Start Date</th>
                    <th className="px-4 py-3">Modified</th>
                    <th className="px-4 py-3">First Name</th>
                    <th className="px-4 py-3">Lead Source</th>
                    <th className="px-4 py-3">Responsible</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Stage</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600 text-[12px] font-medium">
                  {tableData.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors group">
                      <td className="px-4 py-4 text-center">
                        <input type="checkbox" className="rounded border-slate-300 accent-indigo-500" />
                      </td>
                      <td className="px-4 py-4 text-center">
                        <List size={14} className="text-indigo-400 mx-auto" />
                      </td>
                      <td className="px-4 py-4">{row.id}</td>
                      <td className="px-4 py-4 whitespace-nowrap">{row.startDate}</td>
                      <td className="px-4 py-4 whitespace-nowrap">{row.modified}</td>
                      <td className="px-4 py-4 font-bold text-slate-700">{row.firstName}</td>
                      <td className="px-4 py-4 max-w-[280px]">
                        <div className="text-indigo-500 hover:underline cursor-pointer leading-tight">
                          {row.leadSource.title}
                        </div>
                        <div className="text-slate-400 text-[10px] mt-0.5 tracking-tight font-normal">{row.leadSource.url}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-indigo-50 rounded-full text-indigo-500">
                            <Users size={14} />
                          </div>
                          <span className="text-slate-700">{row.responsible}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-slate-700 font-bold">{row.phone}</div>
                        <div className="text-indigo-500 text-[10px] cursor-pointer hover:underline">more 1</div>
                      </td>
                      <td className="px-4 py-4 min-w-[150px]">
                        <div className="space-y-1.5">
                          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div className={`h-full ${row.stage.color}`} style={{ width: `${row.stage.progress}%` }} />
                          </div>
                          <div className="text-[10px] text-slate-500 font-semibold">{row.stage.label}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3 ml-2 text-slate-400">
                          <Heart size={18} className="cursor-pointer hover:fill-rose-500 hover:text-rose-500 transition-colors" />
                          <LinkIcon size={18} className="cursor-pointer hover:text-indigo-500 transition-colors" />
                          <div className="relative group">
                            <History size={18} className="cursor-pointer hover:text-slate-600 transition-colors" />
                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-xl">
                              Show Workflow
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
      </div>
          {/* Table Search and Toolbar */}

          
        {/* Table Filter/Search Toolbar */}
        
        


            {/* <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="text-sm font-medium text-slate-400">{10} results found</div>
              <div className="flex-1 max-w-xl">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full pl-12 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 text-indigo-500">
                <Filter className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
                <List className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
                <Grid className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
              </div>
            </div> */}

            {/* Task Data Table */}
           
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}


// export default function Workflow() {
//   const [activeRange, setActiveRange] = useState<TimeRange>('7 days');
//   const [viewMode, setViewMode] = useState<ViewMode>('list');
//   const [sidebarState, setSidebarState] = useState<SidebarState>({ open: false, user: "" });

//   const summaryData: SummaryCardProps[] = [
//     { icon: ClipboardCheck, label: "Total Tasks", value: 6, colorClass: { bg: "bg-indigo-50", text: "text-indigo-600" } },
//     { icon: Clock, label: "Pending with Customer", value: 4, colorClass: { bg: "bg-orange-50", text: "text-orange-600" } },
//     { icon: Clock, label: "Pending with Underwriter", value: 2, colorClass: { bg: "bg-orange-50", text: "text-orange-600" } },
//     { icon: CheckCircle2, label: "Completed Tasks", value: 6, colorClass: { bg: "bg-emerald-50", text: "text-emerald-600" } },
//   ];

//   const workflowStages = [
//     { id: 1, label: "Leads", icon: Users, count: 2 },
//     { id: 2, label: "Documents", icon: FileSearch, count: 6 },
//     { id: 3, label: "Quotation", icon: FileText, count: 4 },
//     { id: 4, label: "Acceptance", icon: UserCheck, count: 1 },
//     { id: 5, label: "Issuance", icon: FileUp, count: 0 },
//     { id: 6, label: "Billing", icon: CreditCard, count: 4 },
//     { id: 7, label: "Claims", icon: ShieldAlert, count: 8 },
//   ];

//   const tableData = [
//     {
//       id: "175934",
//       startDate: "14 mins ago",
//       modified: "6 mins ago",
//       firstName: "Saud Ismail",
//       leadSource: { title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', url: "www.Insurancehub.ae" },
//       responsible: "Quality Manager",
//       phone: "+971 52 411 8600",
//       stage: { label: "Sales Qualified Leads", progress: 100, color: "bg-emerald-500" }
//     },
//     ...Array(6).fill({
//       id: "175932",
//       startDate: "14 mins ago",
//       modified: "6 mins ago",
//       firstName: "Peter",
//       leadSource: { title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', url: "www.Insurancehub.ae" },
//       responsible: "Quality Manager",
//       phone: "+971 52 411 8648",
//       stage: { label: "Assigned", progress: 30, color: "bg-amber-500" }
//     })
//   ];

//   const openWorkflow = (name: string) => setSidebarState({ open: true, user: name });

//   return (
//     <div className="min-h-screen bg-[#f8fafc] p-6 md:px-10 font-sans relative overflow-x-hidden">
      
//       <WorkflowSidebar 
//         isOpen={sidebarState.open} 
//         onClose={() => setSidebarState({ ...sidebarState, open: false })} 
//         userName={sidebarState.user}
//       />

//       <div className="max-w-7xl mx-auto space-y-8">
//         {/* Header Breadcrumb & Tabs */}
//         <div className="flex justify-between items-center">
//           <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
//             <span>Home</span>
//             <ChevronRight size={12} />
//             <span className="text-slate-800">Workflow Tasks</span>
//           </div>
          
//           <div className="flex items-center bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
//             {(['7 days', '30 days', '90 days', 'This Year'] as TimeRange[]).map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveRange(tab)}
//                 className={`px-4 py-1.5 rounded-md text-[11px] font-bold transition-all ${
//                   activeRange === tab 
//                   ? 'bg-[#6366f1] text-white shadow-sm' 
//                   : 'text-slate-500 hover:text-slate-800'
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Top Summary Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {summaryData.map((item, idx) => (
//             <SummaryCard key={idx} {...item} />
//           ))}
//         </div>

//         {/* Workflow Horizontal Stages */}
//         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
//           <div className="flex items-center gap-16 mb-8">
//             <div className="relative border-b-2 border-[#6366f1] pb-1">
//               <h2 className="text-[16px] font-bold text-[#6366f1] uppercase tracking-wider">Workflow Tasks</h2>
//             </div>
//             <div className="flex gap-6">
//               <FilterSelect label="Department" options={["Motor", "Medical"]} width="140px" />
//               <FilterSelect label="Priority" options={["High", "Medium", "Low"]} width="120px" />
//               <FilterSelect label="Group" options={["Production", "Support"]} width="140px" />
//             </div>
//           </div>

//           <div className="overflow-x-auto no-scrollbar pb-2">
//             <div className="flex gap-4 min-w-[1200px]">
//               {workflowStages.map((stage) => (
//                 <WorkflowStep 
//                   key={stage.id} 
//                   id={stage.id}
//                   icon={stage.icon}
//                   label={stage.label}
//                   count={stage.count}
//                   isActive={stage.id === 1} 
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Toolbar */}
//         <div className="flex items-center justify-between pt-4">
//           <div className="text-slate-500 text-[13px] font-bold">10 results found</div>
//           <div className="flex items-center gap-4 flex-1 max-w-[600px] justify-center">
//             <div className="relative w-full max-w-[400px]">
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6366f1]" size={18} />
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-full pl-12 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1]/10 shadow-sm"
//               />
//             </div>
//             <div className="flex items-center gap-1 text-slate-500 text-sm font-bold cursor-pointer whitespace-nowrap group">
//               Leads <ChevronDown size={16} className="text-[#6366f1] group-hover:translate-y-0.5 transition-transform" />
//             </div>
//           </div>
//           <div className="flex items-center gap-4 text-slate-400">
//              <SlidersHorizontal size={20} className="text-[#6366f1] cursor-pointer" />
//              <div className="w-px h-6 bg-slate-200 mx-1" />
//              <List size={22} className={viewMode === 'list' ? 'text-[#6366f1]' : ''} onClick={() => setViewMode('list')} />
//              <LayoutGrid size={22} className={viewMode === 'grid' ? 'text-[#6366f1]' : ''} onClick={() => setViewMode('grid')} />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-12">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse min-w-[1000px]">
//               <thead>
//                 <tr className="bg-[#2e346b] text-white text-[11px] font-bold uppercase tracking-widest">
//                   <th className="p-4 w-12 text-center">
//                     <input type="checkbox" className="rounded accent-indigo-500 w-4 h-4" />
//                   </th>
//                   <th className="p-4 w-12"><Settings size={14} /></th>
//                   <th className="p-4">ID</th>
//                   <th className="p-4">Start Date</th>
//                   <th className="p-4">Modified</th>
//                   <th className="p-4">First Name</th>
//                   <th className="p-4">Lead Source</th>
//                   <th className="p-4">Responsible</th>
//                   <th className="p-4">Phone</th>
//                   <th className="p-4">Stage</th>
//                 </tr>
//               </thead>
//               <tbody className="text-slate-600 text-[12px] font-medium">
//                 {tableData.map((row, idx) => (
//                   <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
//                     <td className="p-4 text-center">
//                       <input type="checkbox" className="rounded accent-indigo-500 w-4 h-4" />
//                     </td>
//                     <td className="p-4 text-center text-indigo-400">
//                       <List size={14} className="mx-auto" />
//                     </td>
//                     <td className="p-4 font-bold">{row.id}</td>
//                     <td className="p-4">{row.startDate}</td>
//                     <td className="p-4">{row.modified}</td>
//                     <td className="p-4 font-bold text-slate-700">{row.firstName}</td>
//                     <td className="p-4 max-w-[280px]">
//                       <div className="text-[#3b82f6] font-bold hover:underline cursor-pointer">{row.leadSource.title}</div>
//                       <div className="text-slate-400 text-[10px]">{row.leadSource.url}</div>
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-2">
//                         <div className="p-1.5 bg-indigo-50 rounded-full text-indigo-500"><Users size={14} /></div>
//                         <span className="text-slate-700 font-bold">{row.responsible}</span>
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="text-slate-700 font-bold">{row.phone}</div>
//                       <div className="text-blue-500 text-[10px] cursor-pointer">more 1</div>
//                     </td>
//                     <td className="p-4 min-w-[220px]">
//                       <div className="flex items-center gap-4">
//                         <div className="flex-1">
//                           <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-1">
//                             <div className={`h-full ${row.stage.color}`} style={{ width: `${row.stage.progress}%` }} />
//                           </div>
//                           <div className="text-[10px] text-slate-400 font-bold uppercase">{row.stage.label}</div>
//                         </div>
                        
//                         <div className="flex items-center gap-3 text-slate-400">
//                           <Heart size={18} className="cursor-pointer hover:text-rose-500 transition-colors" />
//                           <LinkIcon size={18} className="cursor-pointer hover:text-indigo-500 transition-colors" />
                          
//                           <div className="relative group">
//                             <History 
//                               size={18} 
//                               className="cursor-pointer text-slate-500 hover:text-[#6366f1] transition-colors" 
//                               onClick={() => openWorkflow(row.firstName)}
//                             />
//                             <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded shadow-xl whitespace-nowrap z-20">
//                               Show Workflow
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </div>
//   );
// }





        