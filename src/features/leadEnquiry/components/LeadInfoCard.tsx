import { Info } from "lucide-react";
import DataRow from "./DataRow";
import type { Step } from "./StepProgressBar";

const LeadInfoCard: React.FC<{ currentStep: number; steps: Step[] }> = ({
  currentStep,
  steps,
}) => {
  const activeStep = steps.find((s) => s.id === currentStep) || steps[0];
  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-180 flex flex-col max-w-160 overflow-hidden">
      <div className="p-8 pb-4 flex items-start justify-between">
        <h2 className="text-[22px] font-bold text-[#1F2937] flex items-center gap-2">
          Lead Information{" "}
          <Info size={18} className="text-gray-300 cursor-help" />
        </h2>

        <div className="flex flex-col items-end min-w-45">
          <div className="flex items-center gap-3 w-full justify-end mb-1">
            <span className="text-[14px] text-gray-500 font-medium">Stage</span>
            <div className="w-24 h-1.5 bg-[#EBEBEB] rounded-full relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 transition-all duration-500 rounded-full"
                style={{
                  width: `${progressPercentage || 5}%`,
                  backgroundColor: activeStep.color,
                }}
              />
            </div>
          </div>
          <span className="text-[16px] font-bold text-[#111827] transition-all">
            {activeStep.label}
          </span>
        </div>
      </div>

      <div className="px-8 pb-4">
        <div className="bg-[#1E1B4B] text-white text-[12px] font-bold px-4 py-2 rounded-lg inline-block mb-8 tracking-wide">
          Lead No: 175934
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
          <DataRow label="Name" value="Saud Ismail" fullWidth />
          <div className="col-span-1 space-y-1">
            <DataRow label="Phone" value="+971 52 411 8600" highlight />
            <DataRow label="" value="+971 52 411 8600" highlight />
          </div>
          <DataRow label="Whatsapp Number" value="field is empty" />
          <DataRow label="Email" value="saudismail89@gmail.com" fullWidth />
        </div>
      </div>

      <div className="px-8 my-4">
        <hr className="border-gray-100" />
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
          <DataRow label="Car Year" value="field is empty" />
          <DataRow label="Car Model" value="field is empty" />
          <DataRow label="Age" value="field is empty" />
          <DataRow label="Emirates CID" value="field is empty" />
          <DataRow label="Gender" value="Male" />
          <DataRow label="UAE Resident" value="Yes" />
          <DataRow label="Lead Name" value="Quick Enquiry Form" fullWidth />
          <DataRow label="Visa Status" value="Employment" />
          <DataRow label="Emirates of Visa" value="Dubai" />
          <DataRow label="Need Car Insurance?" value="Yes" />
          <DataRow label="Salary Scale" value="> 4000 AED" />
          <DataRow label="Plate No." value="field is empty" />
          <DataRow label="Source" value="Facebook Ads" />
        </div>
      </div>
    </div>
  );
};

export default LeadInfoCard;
