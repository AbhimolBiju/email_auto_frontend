import { ChevronLeft } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface Step {
  id: number;
  label: string;
}

const LeadHeader: React.FC<{
  currentStep: number;
  setCurrentStep: (s: number) => void;
}> = ({ currentStep, setCurrentStep }) => {
  const steps: Step[] = [
    { id: 1, label: "New Lead" },
    { id: 2, label: "Assigned" },
    { id: 3, label: "Non Contactable-1" },
    { id: 4, label: "Non Contactable-2" },
    { id: 5, label: "Non Contactable-3" },
    { id: 6, label: "Contactable" },
    { id: 7, label: "Requirement Gathering" },
    { id: 8, label: "Sales Qualified Lead" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full border border-[#5D5FEF] flex items-center justify-center cursor-pointer hover:bg-[#F5F5FF] transition-colors">
          <ChevronLeft size={18} className="text-[#5D5FEF]" />
        </div>
        <div className="flex items-center gap-3 text-gray-500 text-[14px]">
          <span className="text-[#5D5FEF] font-bold cursor-pointer">Back</span>
          <span className="text-gray-300">||</span>
          <span>
            Website Enquiry{" "}
            <strong className="text-gray-800 font-semibold">
              “Quick Enquiry Form - Health Insurance”
            </strong>
          </span>
        </div>
      </div>
      <div className="px-4 pb-2 border-t border-gray-50">
        <ProgressBar
          steps={steps}
          currentStep={currentStep}
          onStepClick={setCurrentStep}
        />
      </div>
    </div>
  );
};

export default LeadHeader;
