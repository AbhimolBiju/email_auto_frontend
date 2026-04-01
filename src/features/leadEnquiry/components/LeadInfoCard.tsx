import { Info, User } from "lucide-react";
import DataRow from "./DataRow";
import type { Step } from "./StepProgressBar";

interface LeadInfoCardProps {
  currentStep: number;
  steps: Step[];
}

const LeadInfoCard: React.FC<LeadInfoCardProps> = ({ currentStep, steps }) => {
  const activeStep = steps.find((s) => s.id === currentStep) || steps[0];
  const progressPercentage = (currentStep / steps.length) * 100;

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 flex flex-col w-full max-w-[720px] overflow-hidden p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[20px] font-bold text-gray-800 flex items-center gap-1.5">
          Lead Information{" "}
          <Info size={16} className="text-gray-400 cursor-help" />
        </h2>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-400 font-medium">Stage</span>
            <div className="w-24 h-[6px] bg-gray-100 rounded-full relative">
              <div
                className="absolute inset-y-0 left-0 bg-[#C4A45D] rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
          <span className="text-[15px] font-bold text-black mt-1">
            {activeStep.label}
          </span>
        </div>
      </div>

      {/* Lead Badge */}
      <div className="mb-6">
        <div className="bg-[#2D2A70] text-white text-[12px] font-bold px-3 py-1.5 rounded-lg inline-block">
          Lead No: 175934
        </div>
      </div>

      {/* Primary Info Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-6">
        <DataRow label="Name" value="Saud Ismail" isLarge fullWidth />

        <DataRow
          label="Phone"
          value="+971 52 411 8600"
          subValue="+971 52 411 8600"
          highlight
        />
        <DataRow label="Whatsapp Number" value="field is empty" />

        <DataRow label="Email" value="saudismail89@gmail.com" fullWidth />
      </div>

      {/* Secondary Info Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-6">
        <DataRow label="Car Year" value="field is empty" />
        <DataRow label="Car Model" value="field is empty" />
        <DataRow label="Age" value="field is empty" />
        <DataRow label="Emirates CID" value="field is empty" />
        <DataRow label="Gender" value="Male" />
        <DataRow label="UAE Resident" value="Yes" />
        <DataRow label="Lead Name" value="Quick Enquiry Form" fullWidth />
      </div>

      <div className="border-t border-gray-100 my-4" />

      {/* Extended Details Grid */}
      <div className="grid grid-cols-3 gap-x-6 gap-y-6">
        <DataRow label="Emirates CID" value="field is empty" />
        <DataRow label="Visa Status" value="Employment" />
        <DataRow label="Emirates of Visa" value="Dubai" />

        <DataRow label="Need Car Insurance?" value="Yes" />
        <DataRow label="Plate No." value="field is empty" />
        <div className="col-span-1" />

        <DataRow label="Salary Scale" value="> 4000 AED" />
        <DataRow label="Available to Everyone?" value="Yes" />
        <div className="col-span-1" />

        <DataRow label="Modified on" value="21/12/2025" />
        <DataRow label="Modified by" value="Undertaker" />
        <div className="col-span-1" />

        <DataRow
          label="Lead Date"
          value="field is empty"
          subValue="Duplicate to Created on:"
        />

        <div className="col-span-1 flex flex-col gap-0.5 py-1.5">
          <span className="text-[12px] text-gray-400 font-medium">
            Responsible Person
          </span>
          <div className="flex items-center gap-2 mt-1">
            <div className="size-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-500">
              <User size={16} />
            </div>
            <span className="text-[15px] font-bold text-gray-800">
              Quality Manager
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 my-6" />

      {/* Policy Expiry Row */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        <DataRow label="Existing Policy Expiry" value="01/01/2027 01:00 am" />
        <div className="col-span-1" />

        <DataRow label="Contact Channel" value="field is empty" />
        <DataRow label="Contact Channel 2 Attempt" value="field is empty" />

        <DataRow label="Contact Channel 3 Attempt" value="field is empty" />
        <DataRow label="Input for reshuffling" value="field is empty" />

        <DataRow label="UTM Parameters" value="field is empty" fullWidth />
      </div>
    </div>
  );
};

export default LeadInfoCard;
