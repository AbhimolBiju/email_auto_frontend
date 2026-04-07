import React from "react";
import type { PolicyRecord } from "../types";
import { Eye, Download } from "lucide-react";
import ActionMenuIcon from "@/assets/icons/ActionMenuIcon";

interface PolicyTableProps {
  data: PolicyRecord[];
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Active":
      return { bg: "bg-emerald-500", text: "text-white" };
    case "Payment Pending":
      return { bg: "bg-amber-400", text: "text-slate-800" };
    case "Processing":
      return { bg: "bg-sky-500", text: "text-white" };
    case "Issued":
      return { bg: "bg-violet-500", text: "text-white" };
    default:
      return { bg: "bg-slate-200", text: "text-slate-800" };
  }
};

const getPaymentStyles = (payment: string) => {
  switch (payment) {
    case "Paid":
      return { bg: "bg-emerald-500", text: "text-white" };
    case "Pending":
      return { bg: "bg-amber-400", text: "text-slate-800" };
    default:
      return { bg: "bg-slate-200", text: "text-slate-800" };
  }
};

export const PolicyTable: React.FC<PolicyTableProps> = ({ data }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-[20px] border border-slate-200 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#2F318F] text-white border-b border-slate-200 whitespace-nowrap">
            <th className="px-4 py-4 text-left font-semibold text-[11px] uppercase tracking-[0.14em] w-12">
              <input
                type="checkbox"
                className="rounded border-white bg-white"
              />
            </th>
            <th className="px-4 py-4 text-left font-semibold text-[11px] uppercase tracking-[0.14em]">
              Policy-ID
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Customer
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Product Type
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Insurer
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Premium
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Issue Date
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Payment
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Status
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Method
            </th>
            <th className="px-4 py-3 text-left font-semibold text-xs">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className="border-b border-slate-100 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <td className="px-4 py-3">
                <input type="checkbox" className="rounded" />
              </td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-xs">
                {row.policyId}
              </td>
              <td className="px-4 py-3 text-slate-700 font-medium text-xs">
                {row.customer}
              </td>
              <td className="px-4 py-3 text-slate-600 text-xs">
                {row.productType}
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-[#58A8D3] px-3 py-1 text-[11px] font-semibold text-[#f9f9f9]">
                  {row.insurer}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-xs">
                {row.premium}
              </td>
              <td className="px-4 py-3 text-slate-600 text-xs">
                {row.issueDate}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${getPaymentStyles(row.paymentStatus).bg} ${getPaymentStyles(row.paymentStatus).text}`}
                >
                  {row.paymentStatus}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${getStatusStyles(row.status).bg} ${getStatusStyles(row.status).text}`}
                >
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-600 text-xs">{row.method}</td>
              <td className="px-4 py-3">
                <button className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                  <ActionMenuIcon size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PolicyTable;
