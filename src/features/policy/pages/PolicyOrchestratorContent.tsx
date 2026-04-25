import { useContext, useEffect } from "react";
import { StateContext } from "../statemanagement/state";
import React from "react";
import type { PolicyDetails } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { policySchema, type PolicyFormData } from "../validation/schema";
import {
  ArrowRightCircle,
  CalendarIcon,
  ChevronLeft,
  FileSearch,
  FileText,
  Upload,
} from "lucide-react";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { WorkflowItem } from "../components/WorkflowItem";
import { Badge } from "../components/Badge";
import { Link } from "react-router-dom";

export const PolicyOrchestratorContent = () => {
  const { isEditing } = useContext(StateContext);
  const [data, setData] = React.useState<PolicyDetails | null>(null);

  useEffect(() => {
    // Mock initial fetch
    setData({
      customerName: "Ahmad Mohammed",
      productType: "Motor - Individual",
      insurerName: "Promise Insurance",
      premiumCurrency: "AED",
      premiumAmount: "3,800",
      policyNumber: "MOT-2026-12345",
      issueDate: "2026-02-25",
      issuanceMethod: "API",
      status: "Active",
    });
  }, []);

  const {
    register,
    reset,
    formState: { errors },
  } = useForm<PolicyFormData>({
    resolver: zodResolver(policySchema),
  });

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  if (!data) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-xl font-bold text-slate-800">
          Policy Issuance Orchestrator
        </h1>
        <p className="text-sm text-slate-500">
          Issue policies, generate payment links, and deliver documents
        </p>
      </header>

      <main className="max-w-6xl mx-auto space-y-6">
        <Link to="/policy">
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 mb-4 inline-flex items-center gap-2 cursor-pointer hover:bg-slate-50 transition-colors">
            <div className="w-6 h-6 rounded-full border border-indigo-200 flex items-center justify-center text-indigo-600">
              <ChevronLeft className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-indigo-600">Back</span>
          </div>
        </Link>

        <Card className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-700">
              View / Edit Policy Information
            </h2>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Customer
                </label>
                <Input {...register("customerName")} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Product Type
                </label>
                <Input {...register("productType")} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Insurer Name
                </label>
                <Input {...register("insurerName")} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Premium Currency
                </label>
                <div className="relative">
                  <select
                    disabled={!isEditing}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg appearance-none outline-none text-sm font-semibold leading-5 tracking-[0.03em] disabled:bg-slate-50"
                  >
                    <option>AED</option>
                  </select>
                  <ChevronLeft className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 -rotate-90 text-slate-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Premium Amount
                </label>
                <Input {...register("premiumAmount")} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Policy Number
                </label>
                <Input {...register("policyNumber")} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Issue Date
                </label>
                <div className="relative">
                  <Input
                    type="date"
                    {...register("issueDate")}
                    disabled={!isEditing}
                  />
                  {!isEditing && (
                    <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Issuance Method
                </label>
                <div className="flex items-center h-[42px]">
                  <Badge variant="info">{data.issuanceMethod}</Badge>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Status
                </label>
                <div className="flex items-center h-[42px]">
                  <Badge variant="success">{data.status}</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <span className="text-base font-bold text-slate-700">
                Request Additional Documents?
              </span>
              <button className="bg-indigo-500 text-white px-6 py-2.5 rounded-md hover:bg-indigo-600 font-medium flex items-center gap-2">
                <FileSearch className="w-4 h-4" />
                Request Now
              </button>
            </div>

            <div className="flex flex-wrap gap-4 pt-8 border-t border-slate-100">
              <button className="border border-slate-300 py-3.5 px-6 rounded-lg flex items-center gap-2 font-medium text-slate-700 hover:bg-slate-50">
                <Upload className="w-4 h-4 text-slate-500" />
                Document Upload
              </button>
              <button className="border border-slate-300 py-3.5 px-6 rounded-lg flex items-center gap-2 font-medium text-slate-700 hover:bg-slate-50">
                <FileText className="w-4 h-4 text-slate-500" />
                View Quotation
              </button>
              <button className="border border-slate-300 py-3.5 px-6 rounded-lg flex items-center gap-2 font-medium text-slate-700 hover:bg-slate-50">
                <ArrowRightCircle className="w-4 h-4 text-slate-500" />
                Policy Issuance
              </button>
            </div>
          </form>
        </Card>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-700 ml-1">
            Issuance Workflow
          </h2>
          <Card className="p-8 max-w-2xl">
            <WorkflowItem label="Documents Compiled" isCompleted={true} />
            <WorkflowItem label="API Call to Insurer" isCompleted={true} />
            <WorkflowItem label="Policy Issued" isCompleted={true} />
            <WorkflowItem label="Payment Confirmed" isCompleted={true} />
            <WorkflowItem label="Documents Delivered" isCompleted={true} />
          </Card>
        </section>
      </main>
    </div>
  );
};
