import { Info, User } from "lucide-react";
import DataRow from "./DataRow";
import type { Step } from "./StepProgressBar";
import type { Lead } from "../types/types";
import {
  formatRelativeTime,
  getColorByIndex,
  getProgressByIndex,
} from "../utils/stageUtils";

interface LeadInfoCardProps {
  lead: Lead;
  currentStep: number;
  steps: Step[];
}

const LeadInfoCard: React.FC<LeadInfoCardProps> = ({
  lead,
  currentStep,
  steps,
}) => {
  const activeStep = steps.find((s) => s.id === currentStep) ?? steps[0];

  // currentStep is 1-based, convert to 0-based index for color/progress
  const stepIndex = currentStep - 1;
  const progressColor = getColorByIndex(stepIndex); // ← follows clicked step
  const progressPercent = getProgressByIndex(stepIndex); // ← follows clicked step

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 flex flex-col w-full max-w-[720px] overflow-hidden p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[20px] font-bold text-gray-800 flex items-center gap-1.5">
          Lead Information
          <Info size={16} className="text-gray-400 cursor-help" />
        </h2>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-400 font-medium">Stage</span>
            <div className="w-24 h-[6px] bg-gray-100 rounded-full relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: progressColor,
                }}
              />
            </div>
          </div>
          <span
            className="text-[15px] font-bold mt-1 transition-colors duration-300"
            style={{ color: progressColor }}
          >
            {activeStep.label}
          </span>
        </div>
      </div>

      {/* Lead Badge */}
      <div className="mb-6">
        <div className="bg-[#2D2A70] text-white text-[12px] font-bold px-3 py-1.5 rounded-lg inline-block">
          Lead No: {lead.id}
        </div>
      </div>

      {/* Primary Info Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-6">
        <DataRow label="Name" value={lead.name} isLarge fullWidth />
        <DataRow label="Phone" value={lead.mobile} highlight />
        <DataRow label="Whatsapp Number" value="field is empty" />
        <DataRow label="Email" value={lead.email} fullWidth />
      </div>

      {/* Secondary Info Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-6">
        <DataRow label="Occupation" value={lead.occupation} />
        <DataRow label="Product Type" value={lead.product_type} />
        <DataRow label="Delivery Channel" value={lead.delivery_channel} />
        <DataRow label="PEP Status" value={lead.pep.toUpperCase()} />
        <DataRow label="Address" value={lead.address} fullWidth />
      </div>

      <div className="border-t border-gray-100 my-4" />

      {/* Extended Details Grid */}
      <div className="grid grid-cols-3 gap-x-6 gap-y-6">
        <DataRow
          label="Modified on"
          value={formatRelativeTime(lead.modified_at)}
        />
        <DataRow
          label="Created on"
          value={formatRelativeTime(lead.created_at)}
        />
        <div className="col-span-1" />

        <div className="col-span-1 flex flex-col gap-0.5 py-1.5">
          <span className="text-[12px] text-gray-400 font-medium">
            Responsible Person
          </span>
          <div className="flex items-center gap-2 mt-1">
            <div className="size-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-500">
              <User size={16} />
            </div>
            <span className="text-[15px] font-bold text-gray-800">
              {lead.responsible}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 my-6" />

      {/* Policy / Contact Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        <DataRow label="Existing Policy Expiry" value="field is empty" />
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
