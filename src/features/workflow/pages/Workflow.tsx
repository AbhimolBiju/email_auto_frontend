﻿// import { Bell, CheckCircle, ChevronRight, Clock, Eye, FileCheck, FileText, FileX, Heart, Menu, MoreHorizontal, Search, Settings, SlidersHorizontal, User, Users, XCircle } from "lucide-react";
// import { StatusBadge } from "../components/StatusBadge";
// import { MOCK_DATA } from "../constants/data";
// import StatCard from "../components/StatCard";
import { useState } from "react";
import { History } from 'lucide-react';
// import { Search } from "lucide-react";
// import { FileSearch } from "lucide-react";
import {
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ClipboardCheck,
  MoreHorizontal,
  Clock,
  CreditCard,
  FileSearch,
  FileText,
  FileUp,
  LayoutGrid,
  Heart,
  LinkIcon,
  List,
  Search,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  UserCheck,
  Users,
} from "lucide-react";
// import { Ioclose } from "react-icons/ios";
// import React, { useState } from "react";

import { WorkflowSidebar } from "../components/WorkFlowSidebar";
// import { CardSeparator } from "../components/SummaryCard";

// import { Bell, CheckCircle, CheckCircle2, ChevronRight, ClipboardCheck, Clock, CreditCard, FileSearch, FileText, FileUp, Filter, Grid, Heart, LinkIcon, List, Menu, MoreHorizontal, Search, Settings, ShieldAlert, SlidersHorizontal, User, UserCheck, Users, XCircle } from "lucide-react";
import { FilterSelect } from "../components/FilterSelect";
import { SummaryCard } from "../components/SummaryCard";
import { WorkflowStep } from "../components/WorkflowStep";
// import React from "react";
 
type TableRowData = {
  id: string;
  startDate: string;
  modified: string;
  firstName: string;
  leadSource: { title: string; url: string };
  responsible: string;
  phone: string;
  stage: { label: string; progress: number; color: string };
};
export function Workflow() {
  const [activeTab, setActiveTab] = useState("7 days");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [visibleRows, setVisibleRows] = useState(10);
  const [visibleGridCards, setVisibleGridCards] = useState(6);
  const [sidebarState, setSidebarState] = useState({
    isOpen: false,
    leadName: "",
  });

  const summaryData = [
    {
      icon: ClipboardCheck,
      label: "Total Tasks",
      value: 6,
      colorClass: { bg: "bg-[#f0f2ff]", text: "text-[#6366f1]" },
    },
    {
      icon: Clock,
      label: "Pending with Customer",
      value: 4,
      colorClass: { bg: "bg-[#fff7ed]", text: "text-[#f97316]" },
    },
    {
      icon: Clock,
      label: "Pending with Underwriter",
      value: 2,
      colorClass: { bg: "bg-[#fff7ed]", text: "text-[#f97316]" },
    },
    {
      icon: CheckCircle2,
      label: "Completed Tasks",
      value: 6,
      colorClass: { bg: "bg-[#f0fdf4]", text: "text-[#22c55e]" },
    },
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
      leadSource: {
        title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"',
        url: "www.Insurancehub.ae",
      },
      responsible: "Quality Manager",
      phone: "+971 52 411 8600",
      stage: {
        label: "Sales Qualified Leads",
        progress: 100,
        color: "bg-emerald-500",
      },
    },
    ...Array(20).fill({
      id: "175932",
      startDate: "14 mins ago",
      modified: "6 mins ago",
      firstName: "Peter",
      leadSource: {
        title: 'Website Enquiry "Quick Enquiry Form - Health Insurance"',
        url: "www.Insurancehub.ae",
      },
      responsible: "Quality Manager",
      phone: "+971 52 411 8648",
      stage: { label: "Assigned", progress: 30, color: "bg-amber-500" },
    }),
  ].slice(0, 10);
  const tabs = ["7 days", "30 days", "90 days", "This Year"];

  const openSidebar = (firstName: string) => {
    setSidebarState({ isOpen: true, leadName: firstName });
  };

  const closeSidebar = () => {
    setSidebarState((prev) => ({ ...prev, isOpen: false }));
  };

  function setActiveHistoryId(arg0: any): void {
    throw new Error("Function not implemented.");
  }

  return (
     














    <div className="bg-[#f1f2f6] p-6 md:p-10 font-sans selection:bg-indigo-100" style={{
      marginRight: sidebarState.isOpen ? '220px' : '0px',
      transition: 'margin-right 0.5s ease-in-out'
    }}>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 mb-2">
          <span>Home</span>
          <ChevronRight size={12} className="text-slate-400" />
          <span className="text-slate-800 font-bold">Workflow Tasks</span>
        </div>

        {/* Time Filter Navigation */}
        <div
          style={{ width: "304px", height: "28px", gap: "8px" }}
          className="flex items-center"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 h-full rounded-lg text-[11px] font-bold transition-all border whitespace-nowrap px-1 ${
                activeTab === tab
                  ? "bg-[#6366f1] text-white border-[#6366f1] shadow-sm"
                  : "bg-white text-[#6366f1] border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Summary Row */}
        <div className="flex flex-wrap" style={{ gap: "15px" }}>
          {summaryData.map((item, idx) => (
            <SummaryCard key={idx} {...item} />
          ))}
        </div>

      {/* <div className="min-h-screen bg-slate-50 p-10">
      <div className="flex items-center">
        {summaryData.map((item, index) => (
          <React.Fragment key={index}>
            <SummaryCard 
              label={item.label}
              value={item.value}
              icon={item.icon}
              colorClass={item.colorClass}
            />
            {/* Show separator if it's not the last card */}
            {/* {index < summaryData.length - 1 && <CardSeparator />}
          </React.Fragment>
        ))}
      </div>
    </div> */} 

     




        {/* Main Workflow Container */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mt-8">
          <div className="p-8 pb-12">
            {/* HEADING AND FILTERS ON THE SAME LINE 
                Refining distance based on image_23dc35.png
            */}
            <div className="flex flex-row items-end mb-10">
              <div className="relative inline-block pb-1 mb-0.5">
                <h2 className="text-[18px] font-bold text-[#6366f1] tracking-tight whitespace-nowrap">
                  Workflow Tasks
                </h2>
                <div className="absolute bottom-0 left-0 w-16 h-0.5 bg-[#6366f1] rounded-full" />
              </div>

              {/* Filter Section: Precise spacing from heading */}
              <div
                className="flex flex-wrap items-end"
                style={{ marginLeft: "68px", gap: "24px" }}
              >
                <FilterSelect
                  label="Select Department"
                  options={["All","Motor", "Medical", "Travel"]}
                  paddingRight={"10px"}
                  width="160px"
                />
                <FilterSelect
                  label="Select Priority"
                  options={["All","High", "Medium", "Low"]}
                  width="109px"
                  paddingRight="14px"
                />
                <FilterSelect
                  paddingRight={"10px"}
                  label="Select Group"
                  options={["Production", "Support", "Admin"]}
                  width="160px"
                />
              </div>
            </div>

            {/* Workflow Steps Container: Responsive and scrollable */}
            <div className="overflow-x-auto pb-4 -mx-2 px-2 no-scrollbar">
              <div
                style={{ width: "1210px", height: "70px", gap: "15px" }}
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

        {/* Search Bar and View Toggle Section */}
          <div className="flex items-center bg-re justify-between pt-4">
          <div className="text-slate-500 text-[13px] font-bold">
            10 results found
          </div>
          <div className="flex items-center gap-4 flex-1 max-w-[600px] justify-center">
            <div className="relative w-full max-w-[400px]">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6366f1]"
                size={18}
              />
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
            <SlidersHorizontal
              size={20}
              className="text-[#6366f1] cursor-pointer"
            />
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <List
              size={22}
              className={viewMode === "list" ? "text-[#6366f1]" : ""}
              onClick={() => setViewMode("list")}
            />
            <LayoutGrid
              size={22}
              className={viewMode === "grid" ? "text-[#6366f1]" : ""}
              onClick={() => setViewMode("grid")}
            />
          </div>
        </div>

















        {/* <div className="flex items-center justify-between pt-6 pb-4 bg-white rounded-xl border border-slate-100 px-8 py-6 mb-6">
          <div className="text-slate-500 text-[13px] font-bold">10 results found</div>
          <div className="flex items-center gap-4 flex-1 max-w-[600px] justify-center">
            <div className="relative w-full max-w-[400px]">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6366f1]"
                size={18}
              />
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
            <SlidersHorizontal
              size={20}
              className="text-[#6366f1] cursor-pointer"
            />
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <List
              size={22}
              className={viewMode === "list" ? "text-[#6366f1]" : ""}
              onClick={() => setViewMode("list")}
            />
            <LayoutGrid
              size={22}
              className={viewMode === "grid" ? "text-[#6366f1]" : ""}
              onClick={() => setViewMode("grid")}
            />
          </div>
        </div>
 */}

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mt-6">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tableData.slice(0, visibleGridCards).map((row, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Header with ID and Actions */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="inline-flex items-center gap-2 bg-indigo-900 text-white px-2.5 py-1 rounded-md text-[11px] font-bold">
                        <span>ID: {row.id}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Heart
                          size={18}
                          className="cursor-pointer hover:text-rose-500 transition-colors"
                        />
                        <button className="p-0 hover:text-slate-600 transition-colors">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* First Name */}
                    <div className="mb-3">
                      <h3 className="text-[15px] font-bold text-slate-800">
                        {row.firstName}
                      </h3>
                    </div>

                    {/* Dates and Phone */}
                    <div className="space-y-2 mb-4 text-[12px] text-slate-600">
                      <div className="flex justify-between">
                        <span className="font-semibold">Start Date</span>
                        <span>{row.startDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Modified</span>
                        <span>{row.modified}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Phone</span>
                        <span className="text-indigo-600 font-semibold">
                          {row.phone}
                        </span>
                      </div>
                    </div>

                    {/* Lead Source */}
                    <div className="mb-4 pb-4 border-b border-slate-200">
                      <div className="text-[11px] font-semibold text-slate-500 mb-1">
                        Lead Source
                      </div>
                      <div className="text-[#007AFF] hover:underline cursor-pointer text-[12px] font-semibold leading-snug">
                        {row.leadSource.title}
                      </div>
                      <div className="text-slate-400 text-[10px] mt-1">
                        {row.leadSource.url}
                      </div>
                    </div>

                    {/* Responsible */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-indigo-50 rounded-full text-indigo-500 flex-shrink-0">
                          <Users size={12} />
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-500 font-semibold">
                            Responsible
                          </div>
                          <div className="text-[12px] font-semibold text-slate-700">
                            {row.responsible}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stage Progress */}
                    <div>
                      <div className="text-[10px] font-semibold text-slate-500 mb-2">
                        Stage
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-1">
                        <div
                          className={`h-full ${row.stage.color}`}
                          style={{ width: `${row.stage.progress}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">
                        {row.stage.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button for Grid */}
              {visibleGridCards < tableData.length && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setVisibleGridCards((v) => v + 6)}
                    className="flex items-center gap-3 px-12 py-4 border-2 border-slate-100 rounded-2xl text-[15px] font-extrabold text-[#5c67f2] bg-white hover:bg-[#5c67f2] hover:text-white transition-all duration-300"
                  >
                    <span>Load More</span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MainTable - Only for List View */}
        {viewMode === "list" && 
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1100px]">
              <thead>
                <tr className="bg-[#2e346b] text-white text-[11px] font-bold uppercase tracking-wider">
                  <th className="px-6 py-4 text-center w-12">
                    <input
                      type="checkbox"
                      className="rounded border-slate-400 accent-indigo-500 w-4 h-4"
                    />
                  </th>
                  <th className="px-4 py-4 w-12 text-center">
                    <Settings size={14} className="mx-auto" />
                  </th>
                  <th className="px-4 py-4">ID</th>
                  <th className="px-4 py-4">Start Date</th>
                  <th className="px-4 py-4">Modified</th>
                  <th className="px-4 py-4">First Name</th>
                  <th className="px-4 py-4">Lead Source</th>
                  <th className="px-4 py-4">Responsible</th>
                  <th className="px-4 py-4">Phone</th>
                  <th className="px-4 py-4">Stage</th>
                  <th className="px-4 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-slate-600 text-[12px] font-medium divide-y divide-slate-100">
                {tableData.slice(0, visibleRows).map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="px-6 py-5 text-center">
                      <input
                        type="checkbox"
                        className="rounded border-slate-300 accent-indigo-500 w-4 h-4"
                      />
                    </td>
                    <td className="px-4 py-5 text-center">
                      <List size={14} className="text-indigo-400 mx-auto" />
                    </td>
                    <td className="px-4 py-5 font-mono">{row.id}</td>
                    <td className="px-4 py-5 whitespace-nowrap">
                      {row.startDate}
                    </td>
                    <td className="px-4 py-5 whitespace-nowrap">
                      {row.modified}
                    </td>
                    <td className="px-4 py-5 font-bold text-slate-700">
                      {row.firstName}
                    </td>
                    <td className="px-4 py-5 max-w-[280px]">
                      <div className="text-indigo-600 hover:underline cursor-pointer leading-tight font-semibold">
                        {row.leadSource.title}
                      </div>
                      <div className="text-slate-400 text-[10px] mt-0.5 tracking-tight font-normal">
                        {row.leadSource.url}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-indigo-50 rounded-full text-indigo-500">
                          <Users size={14} />
                        </div>
                        <span className="text-slate-700 font-semibold">
                          {row.responsible}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <div className="text-slate-700 font-bold">
                        {row.phone}
                      </div>
                      <div className="text-indigo-500 text-[10px] cursor-pointer hover:underline">
                        more 1
                      </div>
                    </td>
                    <td className="px-4 py-5 min-w-[150px]">
                      <div className="space-y-1.5">
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div
                            className={`h-full ${row.stage.color}`}
                            style={{ width: `${row.stage.progress}%` }}
                          />
                        </div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                          {row.stage.label}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center gap-4 text-slate-300">
                        <Heart
                          size={18}
                          className="cursor-pointer hover:text-rose-500 transition-colors"
                        />
                        <LinkIcon
                          size={18}
                          className="cursor-pointer hover:text-indigo-600 transition-colors"
                        />

                        {/* History Icon with Pop-up Message */}
                        <div className="relative group/tooltip">
                          { <button
                            onClick={() => openSidebar(row.firstName)}
                            className="p-1 text-slate-300 hover:text-indigo-600 transition-colors"
                          >
                            <History size={18} />
                          </button> }



                             {/* --- CRITICAL INTERACTION POINT --- */}
                   

                          {/* Modern Pop-up Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:block z-[50]">
                            <div className="bg-slate-800 text-white text-[10px] px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl font-bold tracking-tight animate-in fade-in slide-in-from-bottom-1 duration-200">
                              Show Workflow
                              {/* Small triangle arrow for tooltip */}
                              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-800"></div>
                            </div>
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

          {/* Load More Button for List View */}
          {visibleRows < tableData.length && (
            <div className="flex justify-center pb-4">
              <button
                onClick={() => setVisibleRows((v) => v + 5)}
                className="flex items-center gap-3 px-12 py-4 border-2 border-slate-100 rounded-2xl text-[15px] font-extrabold text-[#5c67f2] bg-white hover:bg-[#5c67f2] hover:text-white transition-all duration-300"
              >
                <span>Load More</span>
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
        }

      {/* Connected Sidebar */}
      <WorkflowSidebar
        isOpen={sidebarState.isOpen}
        onClose={closeSidebar}
        leadName={sidebarState.leadName}
      />

      {/* <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style> */}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px) translateX(-50%); }
          to { opacity: 1; transform: translateY(0) translateX(-50%); }
        }
        .group-hover\/tooltip\:block {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>


      
      </div>
    </div>
  );
}
