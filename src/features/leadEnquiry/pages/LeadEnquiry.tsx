import Stepper from "@/components/ui/Stepper";
import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import useLeadWorkflow from "../hooks/useLeadWorkflow";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import LeadInfoCard from "../components/LeadInfoCard";
import ActivityTimeline from "../components/ActivityTimeline";

const LeadEnquiry: React.FC = () => {
  const { activePage, currentSteps, currentActiveStep, handleStepChange } =
    useLeadWorkflow();

  const [activeGlobalTab, setActiveGlobalTab] = useState("General");

  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Dashboard", href: "#" },
    { label: "Lead Source", href: "#" },
    { label: "Lead Source", href: "#" },
    {
      label: `Website Enquiry “Quick Enquiry Forem - ${activePage === "health" ? "Health Insurance" : "Life Insurance Premium"}”`,
    },
  ];

  const globalTabs = ["General", "History", "WAZZUP", "eSignature", "More"];

  return (
    <div className="bg-[#F0F2F5] p-6 font-sans">
      <div className="max-w-360 mx-auto space-y-4">
        {/* Breadcrumb */}
        <AppBreadcrumb items={breadcrumbs} />

        {/* Progress bar section */}
        <section className="py-4 mt-2 rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="flex px-6 pt-2 items-center">
            {/* changed pl-10 → px-6 */}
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
                  "Quick Enquiry Form -{" "}
                  {activePage === "health"
                    ? "Health Insurance"
                    : "Life Insurance Premium"}
                  "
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
            <LeadInfoCard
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

export default LeadEnquiry;
