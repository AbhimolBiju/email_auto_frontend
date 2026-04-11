import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Stepper from "@/components/ui/Stepper";
import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import { useLead } from "../hooks/useLeads";
import useLeadWorkflow from "../hooks/useLeadWorkflow";
import LeadInfoCard from "../components/LeadInfoCard";
import ActivityTimeline from "../components/ActivityTimeline";

const globalTabs = ["General", "History", "WAZZUP", "eSignature", "More"];

const LeadDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeGlobalTab, setActiveGlobalTab] = useState("General");

  // ── Fetch lead from json-server ──────────────
  const { data: lead, isLoading, isError } = useLead(id ?? "");

  // ── Workflow — pass lead so step is derived from lead.stage ──
  const { currentSteps, currentActiveStep, handleStepChange } =
    useLeadWorkflow(lead);

  // ── Loading ───────────────────────────────────
  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#F0F2F5]">
        <div className="w-8 h-8 rounded-full border-2 border-[#5D5FEF] border-t-transparent animate-spin" />
      </div>
    );

  // ── Error ─────────────────────────────────────
  if (isError || !lead)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F0F2F5] gap-4">
        <p className="text-red-400 font-semibold text-sm">
          Failed to load lead details.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="text-[#5D5FEF] text-sm font-bold underline"
        >
          Go back
        </button>
      </div>
    );

  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Dashboard", href: "#" },
    { label: "Leads", href: "/leads" },
    { label: lead.name },
  ];

  return (
    <div className="bg-[#F0F2F5] p-6 font-sans">
      <div className="max-w-360 mx-auto space-y-4">
        {/* Breadcrumb */}
        <AppBreadcrumb items={breadcrumbs} />

        {/* Progress bar section */}
        <section className="py-4 mt-2 rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="flex px-6 pt-2 items-center">
            <div
              onClick={() => navigate(-1)}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                <ChevronLeft size={20} className="text-[#5D5FEF]" />
              </div>
              <span className="text-[#5D5FEF] text-sm font-bold">Back</span>
            </div>
            <div className="flex items-center gap-4 ml-2">
              <span className="text-gray-300 text-lg font-light">||</span>
              <h1 className="text-[#4A4A4A] text-[15px] font-normal tracking-tight">
                {lead.delivery_channel}
                <span className="font-semibold text-gray-800">
                  "{lead.product_type} — {lead.name}"
                </span>
              </h1>
            </div>
          </div>

          <Stepper
            steps={currentSteps}
            currentStep={currentActiveStep}
            onStepClick={handleStepChange}
          />
        </section>

        {/* Sub Navigation */}
        <nav className="px-8 flex gap-8 items-center h-12 border-b border-[#CCCCCC]">
          {globalTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveGlobalTab(tab)}
              className={cn(
                "text-[13px] font-bold h-full px-1 border-b-[3px] transition-all",
                activeGlobalTab === tab
                  ? "text-[#5D5FEF] border-[#5D5FEF]"
                  : "text-gray-500 border-transparent hover:text-gray-700",
              )}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8 pt-4">
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <LeadInfoCard
              lead={lead}
              currentStep={currentActiveStep}
              steps={currentSteps}
            />
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-span-7">
            <ActivityTimeline />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetails;
