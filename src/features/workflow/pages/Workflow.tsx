// import { Bell, CheckCircle, ChevronRight, Clock, Eye, FileCheck, FileText, FileX, Heart, Menu, MoreHorizontal, Search, Settings, SlidersHorizontal, User, Users, XCircle } from "lucide-react";
// import { StatusBadge } from "../components/StatusBadge";
// import { MOCK_DATA } from "../constants/data";
// import StatCard from "../components/StatCard";
import { useMemo,  useState } from "react";
import {useLeadData} from "../hooks/useLeadData";




import { Bell, CheckCircle, CheckCircle2, ChevronRight, ClipboardCheck, Clock, CreditCard, FileSearch, FileText, FileUp, Heart, Menu, MoreHorizontal, Search, Settings, ShieldAlert, SlidersHorizontal, User, UserCheck, Users, XCircle } from "lucide-react";
import { FilterSelect } from "../components/FilterSelect";
import { SummaryCard } from "../components/SummaryCard";
import { WorkflowStep } from "../components/WorkflowStep";
// import filter from "react-icons/fa/filter";

export function Workflow() {
  const [activeTab, setActiveTab] = useState('7 days');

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

const tabs = ['7 days', '30 days', '90 days', 'This Year'];

  return (
    <div className="min-h-screen bg-[#f3f5f9] p-6 md:p-10 font-sans selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-6">
        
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

      </div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}