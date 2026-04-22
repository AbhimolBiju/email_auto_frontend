import { useState, type FC } from "react";
import { INITIAL_TABLE_DATA, STATS, STEPS } from "../constants/Constants";
import { StatCard } from "../components/StatCard";
import React from "react";
import { FilterItem } from "../components/FilterItem";
import { WorkflowStepCard } from "../components/WorkflowStepCard";
import {
  Heart,
  LayoutGrid,
  LayoutList,
  Link2,
  Menu,
  MoreHorizontal,
  Search,
  Settings,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";

import { History } from "lucide-react";
import type { TableRowData } from "../types/types";
import { WorkflowSidebar } from "../components/WorkFlowSidebar";
export default function Workflow() {
  const [activeTab, setActiveTab] = useState("7 days");
  const [tableData, setTableData] = useState(INITIAL_TABLE_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [selectedClientName, setSelectedClientName] = useState("");

  const toggleWorkflow = (id: string, name?: string) => {
    if (isWorkflowOpen && selectedClientId === id) {
      // Close workflow
      setIsWorkflowOpen(false);
      setSelectedClientId(null);
      setSelectedClientName("");
    } else {
      // Open workflow
      setSelectedClientId(id);
      setSelectedClientName(name || ""); // Use name if provided, else empty
      setIsWorkflowOpen(true);
    }
  };

  const closeWorkflow = () => {
    setIsWorkflowOpen(false);
    setSelectedClientId(null);
  };

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const names = [
        "Mariam Khan",
        "Rashed Saeed",
        "Chloe Bennett",
        "Sanjay Gupta",
        "Hassan Al-Husseini",
      ];
      const sources = [
        "Inbound Call - Car Insurance",
        'Web Portal "Health-Plus"',
        "Affiliate Link - Travel",
      ];
      const roles = ["Sales Agent", "Quality Manager", "Underwriter"];
      const stages = ["Qualified", "Assigned", "Sales Qualified Leads"];

      const newRows = Array.from({ length: 5 }).map((_, i) => ({
        id: (Math.floor(Math.random() * 900000) + 100000).toString(),
        date: "2 days ago",
        modified: "12 mins ago",
        name: names[i] || "New Client",
        source: sources[i % 3] || "Direct Traffic",
        responsible: roles[i % 3],
        phone: `+971 5${Math.floor(Math.random() * 9)} ${Math.floor(Math.random() * 899) + 100} ${Math.floor(Math.random() * 8999) + 1000}`,
        stage: stages[i % 3],
        progress: Math.random() > 0.5 ? 100 : 20,
      }));

      setTableData([...tableData, ...newRows]);
      setIsLoading(false);
    }, 700);
  };

  return (
    <div className=" bg-[#F4F7FE] font-sans text-slate-900 flex overflow-hidden">
      <div
        className={`flex-1 p-6 overflow-y-auto transition-all duration-300 ease-in-out ${isWorkflowOpen ? "pr-[244px]" : "pr-6"}`}
      >
        <div className="max-w-[1550px] mx-auto space-y-6">
          <div className="flex gap-2">
            {["7 days", "30 days", "90 days", "This Year"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-1.5 rounded-lg text-[13px] font-medium transition-all border
                  ${
                    activeTab === tab
                      ? "bg-[#6B6ACC] text-white border-[#6B6ACC] shadow-md"
                      : "bg-white text-[#6B6ACC] border-[#DCDCF2] hover:bg-indigo-50 shadow-sm"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6 overflow-x-auto pb-2 no-scrollbar">
            {STATS.map((stat, index) => (
              <React.Fragment key={stat.id}>
                <StatCard {...stat} />
                {index < STATS.length - 1 && (
                  <div className="shrink-0 h-10 w-px bg-gray-200" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] p-6 xl:p-8 space-y-8 overflow-hidden border border-gray-100">
            <div className="flex items-end gap-6 xl:gap-10">
              <div className="relative pb-2 shrink-0">
                <h2 className="text-[17px] font-bold text-[#514EF3] whitespace-nowrap leading-none uppercase tracking-wide">
                  Workflow Tasks
                </h2>
                <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#514EF3] rounded-full" />
              </div>

              <div className="flex items-end gap-3 xl:gap-5 flex-1 overflow-x-auto no-scrollbar pb-0.5">
                <FilterItem
                  label="Select Department"
                  defaultValue="Motor"
                  options={["Health", "Life"]}
                />
                <FilterItem
                  label="Select Priority"
                  defaultValue="High"
                  options={["Medium", "Low"]}
                />
                <FilterItem
                  label="Select Group"
                  defaultValue="Production"
                  options={["Sales", "Support"]}
                />
              </div>
            </div>

            {/* RESPONSIVENESS FIX: Container now allows horizontal scrolling instead of squishing cards */}
            <div className="flex items-center gap-3 xl:gap-4 w-full overflow-x-auto pb-2">
              {STEPS.map((step) => (
                <WorkflowStepCard key={step.id} {...step} />
              ))}
            </div>

            <div className="flex items-center justify-between gap-6 pt-2">
              <div className="text-[13px] font-bold text-gray-400 whitespace-nowrap">
                {tableData.length} results found
              </div>

              <div
                style={{ width: "353px", height: "34px", borderWidth: "1px" }}
                className="flex items-center bg-white border border-gray-200 rounded-full relative px-3 gap-2 shadow-sm focus-within:border-indigo-300 transition-all"
              >
                <Search className="w-4 h-4 text-[#6B6ACC] shrink-0" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full bg-transparent text-[13px] focus:outline-none placeholder-gray-400 font-medium"
                />
              </div>

              <div className="flex items-center shrink-0">
                <button className="text-[#514EF3] p-2 hover:bg-indigo-50 rounded-md transition-colors">
                  <SlidersHorizontal className="w-5 h-5" />
                </button>
                <div className="w-[1.5px] h-6 bg-[#E5E7EB] mx-1" />
                <button className="text-[#514EF3] p-2 hover:bg-indigo-50 rounded-md transition-colors">
                  <LayoutList className="w-5 h-5" />
                </button>
                <div className="w-[1.5px] h-6 bg-[#E5E7EB] mx-1" />
                <button className="text-[#514EF3] p-2 hover:bg-indigo-50 rounded-md transition-colors">
                  <LayoutGrid className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto w-full">
                <table className="w-full min-w-[1100px] text-left border-collapse">
                  <thead className="bg-[#2D336B] text-white">
                    <tr
                      style={{ height: "40px" }}
                      className="rounded-[4px] overflow-hidden"
                    >
                      <th
                        className="px-[12px] py-0 w-12 text-center align-middle"
                        style={{
                          borderTopLeftRadius: "4px",
                          borderBottomLeftRadius: "4px",
                        }}
                      >
                        <input type="checkbox" className="accent-[#514EF3]" />
                      </th>
                      <th className="px-[12px] py-0 w-12 text-center align-middle">
                        <Settings className="w-4 h-4 mx-auto opacity-40" />
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Id
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Start date
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Modified
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        First name
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Lead source
                      </th>
                      <th className="px-[12px] py-0 text-center align-middle text-[11px] font-bold uppercase tracking-wider">
                        Responsible
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-[12px] py-0 align-middle text-[11px] font-bold uppercase tracking-wider">
                        Stage
                      </th>
                      <th
                        className="px-[12px] py-0 align-middle"
                        style={{
                          borderTopRightRadius: "4px",
                          borderBottomRightRadius: "4px",
                        }}
                      ></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {tableData.map((row, idx) => {
                      const isWorkflowActive =
                        isWorkflowOpen && selectedClientId === row.id;
                      return (
                        <tr
                          key={row.id + idx}
                          className={`group transition-colors duration-150 ${isWorkflowActive ? "bg-[#F9FAFF]" : "hover:bg-[#F9FAFF]"}`}
                        >
                          <td className="px-[12px] py-4 text-center">
                            <input
                              type="checkbox"
                              className="accent-[#514EF3]"
                            />
                          </td>
                          <td className="px-[12px] py-4 text-center">
                            <Menu className="w-5 h-5 text-indigo-300 opacity-20 group-hover:opacity-100 cursor-pointer mx-auto transition-opacity" />
                          </td>
                          <td className="px-[12px] py-4 text-[13px] font-normal text-gray-400 tracking-tight">
                            {row.id}
                          </td>
                          <td className="px-[12px] py-4 text-[13px] text-gray-500 font-normal whitespace-nowrap">
                            {row.date}
                          </td>
                          <td className="px-[12px] py-4 text-[13px] text-gray-500 font-normal whitespace-nowrap">
                            {row.modified}
                          </td>
                          <td className="px-[12px] py-4 text-[14px] font-normal text-gray-800 tracking-tight">
                            {row.name}
                          </td>
                          <td className="px-[12px] py-4">
                            <div className="flex flex-col overflow-hidden max-w-[200px]">
                              <div className="flex items-start text-[13px] leading-snug">
                                <span className="text-[#3F8CFF] font-medium cursor-pointer hover:underline truncate">
                                  {row.source}
                                </span>
                              </div>
                              <span className="text-[12px] text-gray-400 font-normal leading-tight mt-0.5">
                                www.Insurancehub.ae
                              </span>
                            </div>
                          </td>
                          <td className="px-[12px] py-4">
                            <div className="flex items-center gap-3 bg-[#F2F3FF] px-4 py-1.5 rounded-full border border-indigo-50 shadow-sm mx-auto w-fit">
                              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-indigo-100 shadow-sm shrink-0">
                                <UserCheck className="w-3.5 h-3.5 text-[#514EF3]" />
                              </div>
                              <span className="text-[12px] text-gray-700 font-normal whitespace-nowrap tracking-tight">
                                {row.responsible}
                              </span>
                            </div>
                          </td>
                          <td className="px-[12px] py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="text-[14px] text-gray-800 font-normal tracking-tight">
                                {row.phone}
                              </span>
                              <span className="text-[11px] text-[#514EF3] font-bold cursor-pointer hover:underline">
                                more 1
                              </span>
                            </div>
                          </td>
                          <td className="px-[12px] py-4">
                            <div className="flex flex-col gap-2 min-w-[140px]">
                              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                                <div
                                  className={`h-full rounded-full transition-all duration-700 ${row.progress === 100 ? "bg-[#27AE60]" : "bg-[#F2994A]"}`}
                                  style={{ width: `${row.progress}%` }}
                                />
                              </div>
                              <span className="text-[10px] font-normal text-gray-300 uppercase tracking-widest leading-none text-center">
                                {row.stage}
                              </span>
                            </div>
                          </td>
                          <td className="px-[12px] py-4">
                            <div className="flex items-center justify-end gap-4">
                              <Heart
                                className={`w-5 h-5 transition-colors cursor-pointer ${"text-[#7E7D95] hover:text-blue-500"}`}
                              />
                              <Link2 className="w-5 h-5 text-[#7E7D95] hover:text-[#514EF3] transition-colors cursor-pointer" />
                              <div className="relative">
                                {isWorkflowActive ? (
                                  <MoreHorizontal
                                    onClick={() => toggleWorkflow(row.id)}
                                    className="w-5 h-5 text-[#7E7D95] cursor-pointer"
                                  />
                                ) : (
                                  <History
                                    onClick={() => toggleWorkflow(row.id)}
                                    className="w-5 h-5 text-[#7E7D95] hover:text-[#514EF3] transition-colors cursor-pointer"
                                  />
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-center pt-2 pb-2">
              <button
                onClick={handleLoadMore}
                disabled={isLoading}
                className={`px-16 py-3 bg-white text-[#514EF3] text-[14px] font-bold uppercase tracking-widest rounded-xl border-2 border-indigo-50 hover:bg-indigo-50 transition-all shadow-md active:shadow-sm flex items-center gap-2
                  ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#514EF3] border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Load More"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <WorkflowSidebar
        isOpen={isWorkflowOpen}
        onClose={closeWorkflow}
        customerName={selectedClientName}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .th-static-small {
          font-weight: 500;
          font-size: 11px;
          line-height: 1.2;
          letter-spacing: 0.05em;
        }

        .custom-check-header, .custom-check-row { 
          width: 17px; height: 17px; 
          appearance: none; -webkit-appearance: none;
          border-radius: 4px; border: 2px solid rgba(255,255,255,0.4); 
          background: transparent; cursor: pointer; position: relative;
          transition: all 0.2s;
        }
        
        .custom-check-row { border-color: #E5E7EB; background: white; }
        
        .custom-check-header:checked, .custom-check-row:checked { 
          background-color: #514EF3; border-color: #514EF3;
        }
        
        .custom-check-header:checked::after, .custom-check-row:checked::after {
          content: '✓'; color: white; font-size: 11px; 
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          font-weight: 900;
        }
      `,
        }}
      />
    </div>
  );
}
