import React, { useState, useMemo } from "react";
import { ChevronLeft } from "lucide-react";
import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import Stepper from "@/components/ui/Stepper";
import DealProgressInfoCard from "../components/DealProgressInfoCard";
import DealActivityTimeline from "../components/DealActivityTimeline";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  label: string;
  color: string;
}

const DealsProgress: React.FC = () => {
  const [currentActiveStep, setCurrentActiveStep] = useState(1);
  const [activeGlobalTab, setActiveGlobalTab] = useState("General");

  const dealSteps: Step[] = useMemo(
    () => [
      { id: 1, label: "Potential Customer", color: "#AE2600" },
      { id: 2, label: "Awaiting Additional Documents", color: "#C82F04" },
      { id: 3, label: "Quotation", color: "#E53900" },
      { id: 4, label: "Follow up", color: "#F85700" },
      { id: 5, label: "High Value Leads", color: "#F87400" },
      { id: 6, label: "Hot/Responded", color: "#F8A900" },
      { id: 7, label: "Documentation Request", color: "#C9A700" },
      { id: 8, label: "Insurer Submission", color: "#A1B600" },
      { id: 9, label: "Pending with Insurer", color: "#5FB502" },
      { id: 10, label: "Payment Collection", color: "#049F5E" },
      { id: 11, label: "Payment Pending", color: "#09B7B4" },
      { id: 12, label: "Payment Done", color: "#0160C5" },
      { id: 13, label: "Policy Issuance", color: "#58069C" },
      { id: 14, label: "Billing", color: "#58069C" },
      { id: 15, label: "Lost Cases & Future Prospects", color: "#58069C" },
    ],
    [],
  );

  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Home", href: "#" },
    { label: "Dashboard", href: "#" },
    { label: "Deals", href: "#" },
    {
      label: `Website Enquiry "Quick Enquiry Form - Health Insurance"`,
    },
  ];

  const globalTabs = [
    "General",
    "History",
    "Chatapp",
    "Chatapp Dialog",
    "WAZZUP",
    "Automation",
    "eSignature",
    "More",
  ];

  return (
    <div className="bg-[#F0F2F5] p-6 font-sans ">
      <div className="max-w-[1600px] mx-auto space-y-4">
        {/* Breadcrumb */}
        <AppBreadcrumb items={breadcrumbs} />

        {/* Progress bar section */}
        <section className="py-4 mt-2 rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="flex pl-10 pt-2 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                <ChevronLeft size={20} className="text-[#5D5FEF]" />
              </div>
              <span className="text-[#5D5FEF] text-sm font-bold">Back</span>
            </div>

            <div className="flex items-center gap-4 ml-2">
              <span className="text-gray-300 text-lg font-light">||</span>
              <h1 className="text-[#4A4A4A] text-[15px] font-normal tracking-tight">
                Website Enquiry{" "}
                <span className="font-semibold text-gray-800">
                  "Quick Enquiry Form - Health Insurance"
                </span>
              </h1>
            </div>
          </div>
          <Stepper
            steps={dealSteps}
            currentStep={currentActiveStep}
            onStepClick={setCurrentActiveStep}
          />
        </section>

        {/* Sub Navigation */}
        <nav className="px-8 flex gap-8 items-center h-12 border-b border-[#CCCCCC] bg-white rounded-t-2xl">
          {globalTabs.map((item) => (
            <button
              key={item}
              onClick={() => setActiveGlobalTab(item)}
              className={cn(
                "text-[13px] font-bold h-full px-1 border-b-[3px] transition-all",
                activeGlobalTab === item
                  ? "text-[#5D5FEF] border-[#5D5FEF]"
                  : "text-gray-500 border-transparent hover:text-gray-700",
              )}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8 pt-4">
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <DealProgressInfoCard
              currentStep={currentActiveStep}
              steps={dealSteps}
            />
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-span-7">
            <DealActivityTimeline />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealsProgress;
