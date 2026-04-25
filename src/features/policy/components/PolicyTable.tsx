import React from "react";
import type { PolicyRecord } from "../types";
import { Eye, Download } from "lucide-react";
import ActionMenuIcon from "@/assets/icons/ActionMenuIcon";
import { Link } from "react-router-dom";
import Policy from "@/assets/Policy Issuance.svg";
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
                <button className="inline-flex h-10 w-10 items-center justify-center rounded-full  text-slate-600 hover:bg-slate-200 transition-colors">
                  <Link to="/policy-info">
                    <button className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200 transition-colors">
                      <img src={Policy} alt="" />
                    </button>
                  </Link>
                  <svg
                    width="16"
                    height="18"
                    viewBox="0 0 15 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 15.5455V2.45455C6.71594e-07 1.80356 0.258789 1.17942 0.719105 0.719105C1.17942 0.258789 1.80356 0 2.45455 0H9V0.000799006C9.36646 0.000379522 9.72971 0.0714624 10.0683 0.211737C10.4067 0.352001 10.714 0.557985 10.9727 0.817383L13.9067 3.75133L14.0018 3.85041C14.2178 4.08752 14.3915 4.36051 14.5147 4.6574C14.6554 4.99639 14.7277 5.36026 14.7273 5.72727V15.5455C14.7273 16.1964 14.4685 16.8206 14.0082 17.2809C13.5479 17.7412 12.9237 18 12.2727 18H2.45455C1.80356 18 1.17942 17.7412 0.719105 17.2809C0.25879 16.8206 0 16.1964 0 15.5455ZM1.63636 15.5455C1.63636 15.7624 1.72263 15.9705 1.87607 16.1239C2.0295 16.2774 2.23755 16.3636 2.45455 16.3636H12.2727C12.4897 16.3636 12.6978 16.2774 12.8512 16.1239C13.0046 15.9705 13.0909 15.7624 13.0909 15.5455V5.72567C13.0911 5.57463 13.0617 5.42496 13.0038 5.28542C12.9458 5.14567 12.8602 5.01816 12.7529 4.91149L9.81499 1.97354C9.70838 1.86656 9.58137 1.78128 9.44185 1.72346C9.30236 1.66566 9.15259 1.63615 9.0016 1.63636H2.45455C2.23755 1.63636 2.0295 1.72263 1.87607 1.87607C1.72263 2.0295 1.63636 2.23755 1.63636 2.45455V15.5455Z"
                      fill="currentColor"
                    />
                    <path
                      d="M5.98564 8.52637C6.43751 8.52637 6.80382 8.89268 6.80382 9.34455C6.80382 9.79642 6.43751 10.1627 5.98564 10.1627H3.66028C3.20841 10.1627 2.8421 9.79642 2.8421 9.34455C2.8421 8.89268 3.20841 8.52637 3.66028 8.52637L5.98564 8.52637Z"
                      fill="currentColor"
                    />
                    <path
                      d="M5.98564 11.3684C6.43751 11.3684 6.80382 11.7347 6.80382 12.1866C6.80382 12.6385 6.43751 13.0048 5.98564 13.0048H3.66028C3.20841 13.0048 2.8421 12.6385 2.8421 12.1866C2.8421 11.7347 3.20841 11.3684 3.66028 11.3684L5.98564 11.3684Z"
                      fill="currentColor"
                    />
                    <path
                      d="M11.6698 8.52637C12.1217 8.52637 12.488 8.89268 12.488 9.34455C12.488 9.79642 12.1217 10.1627 11.6698 10.1627H9.34446C8.89259 10.1627 8.52628 9.79642 8.52628 9.34455C8.52628 8.89268 8.89259 8.52637 9.34446 8.52637L11.6698 8.52637Z"
                      fill="currentColor"
                    />
                    <path
                      d="M11.6698 11.3684C12.1217 11.3684 12.488 11.7347 12.488 12.1866C12.488 12.6385 12.1217 13.0048 11.6698 13.0048H9.34446C8.89259 13.0048 8.52628 12.6385 8.52628 12.1866C8.52628 11.7347 8.89259 11.3684 9.34446 11.3684L11.6698 11.3684Z"
                      fill="currentColor"
                    />
                    <path
                      d="M8.18204 4.90909V0.818182C8.18204 0.366312 8.54835 0 9.00022 0C9.45209 0 9.8184 0.366312 9.8184 0.818182V4.90909H13.9093C14.3612 4.90909 14.7275 5.2754 14.7275 5.72727C14.7275 6.17914 14.3612 6.54545 13.9093 6.54545H9.8184C9.38441 6.54545 8.96832 6.37293 8.66144 6.06605C8.35456 5.75917 8.18204 5.34308 8.18204 4.90909Z"
                      fill="currentColor"
                    />
                  </svg>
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
