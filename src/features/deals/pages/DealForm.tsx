import { ChevronDown, FileWarning, Upload, X } from "lucide-react";
import { FormField } from "../components/FormField";
import { CARD_STYLE, INPUT_STYLE, LABEL_STYLE } from "../constants/constant";
import { Modal } from "../components/Modal";
import type { DealsFormData, UploadedFilesState } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";
import { dealsSchema } from "../validation/validation";
import { useState } from "react";

export const DealForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);

  const [uploadedFiles] = useState<UploadedFilesState>({
    passport: null,
    emiratesId: null,
    mulkiya: null,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DealsFormData>({
    resolver: zodResolver(dealsSchema) as Resolver<DealsFormData>,
    defaultValues: {
      nationality: "UAE Citizen",
      isVehicleBrandNew: "Yes",
      agencyRepair: "Yes",
      engineCapacity: "500 HP",
      isGccSpec: "UAE-3223-213",
      mileage: "18",
    },
  });

  // Explicitly typing the submit handler solves the 'TFieldValues' mismatch error
  const onSubmit: SubmitHandler<DealsFormData> = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form Submitted Successfully:", data);
    } catch (err) {
      console.error("Submission Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const docFields: Array<{
    id: keyof UploadedFilesState;
    label: string;
    placeholder: string;
  }> = [
    { id: "passport", label: "Passport ID", placeholder: "myPassport.pdf" },
    { id: "emiratesId", label: "Emirates ID", placeholder: "myEID.pdf" },
    { id: "mulkiya", label: "Mulkiya ID", placeholder: "myMulkiyaID.pdf" },
  ];

  return (
    <div className="space-y-8">
      {/* Upload Documents Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Upload Documents</h3>
          <button
            onClick={() => setIsUploadModalOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors bg-white border border-slate-200 p-1.5 rounded-full"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          {docFields.map((doc) => (
            <div key={doc.id} className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-tight">
                {doc.label}
              </label>
              <div className="flex gap-3 items-start">
                <div className="flex-1 space-y-1">
                  <input
                    type="text"
                    placeholder={uploadedFiles[doc.id] || doc.placeholder}
                    className={`${INPUT_STYLE} placeholder:text-slate-400 ${!uploadedFiles[doc.id] ? "bg-slate-50 border-slate-100" : ""}`}
                    readOnly
                  />
                  {!uploadedFiles[doc.id] && (
                    <div className="flex items-center gap-1 text-[10px] text-amber-600 font-medium px-1">
                      <FileWarning size={10} />
                      <span>file not found</span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-md text-sm font-semibold transition-all h-10"
                >
                  <Upload size={14} />
                  Upload File
                </button>
              </div>
            </div>
          ))}
          <p className="text-xs text-slate-400 italic">0 documents found</p>
        </div>
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={() => setIsUploadModalOpen(false)}
            className="flex-1 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-200 transition-all active:scale-[0.98]"
          >
            Save & Continue
          </button>
          <button
            onClick={() => setIsUploadModalOpen(false)}
            className="flex-1 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm transition-all"
          >
            Cancel
          </button>
        </div>
      </Modal>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className={CARD_STYLE}>
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Quick New Deal
              </h2>
              <p className="text-sm text-slate-500">
                Create a New Deal with your Potential Customer
              </p>
            </div>
            <div className="hidden md:block">
              <img
                src="https://cdni.iconscout.com/illustration/premium/thumb/business-deal-illustration-download-in-svg-png-gif-file-formats--agreement-handshake-partnership-pack-people-illustrations-4491740.png"
                alt="Deal"
                className="h-20 opacity-80"
              />
            </div>
          </div>

          {/* Document Upload Section Trigger */}
          <div className="mb-8 p-4 bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <label className={LABEL_STYLE}>Document List</label>
            <div className="flex items-center gap-4 mt-2">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
              >
                <Upload size={16} />
                Upload Files
              </button>
              <span className="text-xs text-slate-400 italic">
                0 documents found
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Customer Info */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-5">
              <FormField label="Nationality" error={errors.nationality}>
                <select {...register("nationality")} className={INPUT_STYLE}>
                  <option value="UAE Citizen">UAE Citizen</option>
                  <option value="Expat">Expat</option>
                </select>
              </FormField>

              <FormField label="Emirates ID" error={errors.emiratesId}>
                <input
                  {...register("emiratesId")}
                  placeholder="GRP-2024-11111"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="ID-Expiry Date" error={errors.idExpiryDate}>
                <input
                  type="date"
                  {...register("idExpiryDate")}
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Date of Birth" error={errors.dob}>
                <input
                  type="date"
                  {...register("dob")}
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Gender" error={errors.gender}>
                <select {...register("gender")} className={INPUT_STYLE}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </FormField>

              <FormField label="Emirate" error={errors.emirate}>
                <input
                  {...register("emirate")}
                  placeholder="field is empty"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="License No." error={errors.licenseNo}>
                <input
                  {...register("licenseNo")}
                  placeholder="UAE-3223-213"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="License From Date"
                error={errors.licenseFromDate}
              >
                <input
                  type="date"
                  {...register("licenseFromDate")}
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="License To Date" error={errors.licenseToDate}>
                <input
                  type="date"
                  {...register("licenseToDate")}
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="Chassis No. / VIN No"
                error={errors.chassisNo}
                className="md:col-span-2"
              >
                <input
                  {...register("chassisNo")}
                  placeholder="MQAEICNJIHERQTIHA56"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Registration No." error={errors.registrationNo}>
                <input
                  {...register("registrationNo")}
                  placeholder="UAE-DE-4I3I"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="Registration Date"
                error={errors.registrationDate}
              >
                <input
                  type="date"
                  {...register("registrationDate")}
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Plate Code" error={errors.plateCode}>
                <input
                  {...register("plateCode")}
                  placeholder="A"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Plate Source" error={errors.plateSource}>
                <input
                  {...register("plateSource")}
                  placeholder="Dubai"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="TCF No." error={errors.tcfNo}>
                <input
                  {...register("tcfNo")}
                  placeholder="TCF-9982"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="NCD Years" error={errors.ncdYears}>
                <input
                  {...register("ncdYears")}
                  placeholder="5"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="Traffic Tran Type"
                error={errors.trafficTranType}
              >
                <input
                  {...register("trafficTranType")}
                  placeholder="Transfer"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="Is Vehicle Brand New?"
                error={errors.isVehicleBrandNew}
              >
                <select
                  {...register("isVehicleBrandNew")}
                  className={INPUT_STYLE}
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>

              <FormField label="Agency Repair" error={errors.agencyRepair}>
                <select {...register("agencyRepair")} className={INPUT_STYLE}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>
            </div>

            {/* Divider Line */}
            <div className="hidden lg:block w-[1px] bg-slate-200 self-stretch" />

            {/* Right Column: Vehicle Details */}
            <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
              <FormField label="Model Year" error={errors.modelYear}>
                <input
                  {...register("modelYear")}
                  placeholder="2014"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Make ID" error={errors.makeId}>
                <input
                  {...register("makeId")}
                  placeholder="HYUN-1223"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Model ID" error={errors.modelId}>
                <input
                  {...register("modelId")}
                  placeholder="ADEC24CE"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Trim ID" error={errors.trimId}>
                <input
                  {...register("trimId")}
                  placeholder="465FQ345"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Body Type ID" error={errors.bodyTypeId}>
                <input
                  {...register("bodyTypeId")}
                  placeholder="Sedan"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField
                label="Engine Capacity ID"
                error={errors.engineCapacity}
              >
                <select {...register("engineCapacity")} className={INPUT_STYLE}>
                  <option value="500 HP">500 HP</option>
                  <option value="600 HP">600 HP</option>
                </select>
              </FormField>

              <FormField label="Transmission ID" error={errors.transmissionId}>
                <input
                  {...register("transmissionId")}
                  placeholder="Auto"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="IsGccSpec" error={errors.isGccSpec}>
                <input
                  {...register("isGccSpec")}
                  placeholder="GCC"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Mileage" error={errors.mileage}>
                <input {...register("mileage")} className={INPUT_STYLE} />
              </FormField>

              <FormField label="Valuation Date" error={errors.valuationDate}>
                <input
                  type="date"
                  {...register("valuationDate")}
                  className={INPUT_STYLE}
                />
              </FormField>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-10 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] disabled:bg-indigo-300 text-white rounded-lg font-bold text-sm transition-all shadow-md active:scale-[0.98] flex items-center justify-center min-w-[120px]"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
            <button
              type="button"
              className="px-10 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
