import { FileWarning, Upload, X } from "lucide-react";
import { FormField } from "../components/FormField";
import {
  CARD_STYLE,
  EMIRATES,
  ENGINE_CAPACITIES,
  INPUT_STYLE,
  LABEL_STYLE,
  NCD_YEARS,
  TRAFFIC_TRAN_TYPES,
} from "../constants/constant";
import { Modal } from "../components/Modal";
import type {
  DealsFormData,
  UploadedDocumentIdsState,
  UploadedFilesState,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";
import { dealsSchema } from "../validation/validation";
import { useId, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import Newgroup from "@/assets/undraw_business-deal_nx2n 1 (1).svg";
import { Link, useNavigate } from "react-router-dom";
import { PLATE_CODES } from "../constants/plateCodes";
import { NATIONALITIES } from "../constants/nationality";
import { PLATE_SOURCES } from "../constants/plateSource";
export const DealForm: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUploadingDocuments, setIsUploadingDocuments] =
    useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [createdDealId, setCreatedDealId] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState("");

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFilesState>({
    driving_license_front: null,
    driving_license_back: null,
    emirates_id_front: null,
    emirates_id_back: null,
    mulkiya_id_front: null,
    mulkiya_id_back: null,
  });
  const [uploadedDocumentIds, setUploadedDocumentIds] =
    useState<UploadedDocumentIdsState>({});
  const fileInputIdBase = useId();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DealsFormData>({
    resolver: zodResolver(dealsSchema) as Resolver<DealsFormData>,
    defaultValues: {
      emiratesId: "",
      nationality: "",
      isVehicleBrandNew: "No",
      agencyRepair: "No",
      engineCapacity: "",
      isGccSpec: "UAE-3223-213",
      mileage: "18",
      plateCode: "",
    },
  });

  const uploadSelectedDocuments = async (): Promise<number[]> => {
    setUploadError("");
    setIsUploadingDocuments(true);
    try {
      const nextIds: UploadedDocumentIdsState = { ...uploadedDocumentIds };

      for (const [key, file] of Object.entries(uploadedFiles) as Array<
        [keyof UploadedFilesState, File | null]
      >) {
        if (!file || nextIds[key]) continue;

        const documentForm = new FormData();
        documentForm.append("document_type", key);
        documentForm.append("file", file);
        documentForm.append("source", "deal_form_upload");

        const { data } = await apiClient.post<
          ApiEnvelope<{ id: number; file_name: string; document_type: string }>
        >("/deals/documents/upload/", documentForm, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (!data.success) throw new Error(data.message);
        nextIds[key] = data.data.id;
      }

      setUploadedDocumentIds(nextIds);
      return Object.values(nextIds).filter(
        (id): id is number => typeof id === "number",
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to upload documents.";
      setUploadError(message);
      throw err;
    } finally {
      setIsUploadingDocuments(false);
    }
  };

  const buildDealPayload = (data: DealsFormData, documentIds: number[]) => ({
    name: data.name,
    email: data.email,
    mobile_number: data.mobile,
    phone_number: data.mobile,
    nationality: data.nationality,
    emirates_id: data.emiratesId,
    id_expiry_dt: data.idExpiryDate,
    date_of_birth: data.dob,
    gender: data.gender,
    emirate: data.emirate,
    license_no: data.licenseNo,
    license_from_dt: data.licenseFromDate,
    license_to_dt: data.licenseToDate,
    chassis_number: data.chassisNo,
    reg_number: data.registrationNo,
    reg_dt: data.registrationDate,
    plate_code: data.plateCode,
    plate_source: data.plateSource,
    tcf_number: data.tcfNo,
    ncd_years: data.ncdYears,
    traffic_tran_type: data.trafficTranType,
    is_veh_brand_new: data.isVehicleBrandNew === "Yes",
    agency_repair: data.agencyRepair === "Yes",
    model_year: data.modelYear,
    make_id: data.makeId,
    model_id: data.modelId,
    trim_id: data.trimId,
    body_type_id: data.bodyTypeId,
    engine_capacity_id: data.engineCapacity,
    transmission_id: data.transmissionId,
    is_gcc_spec: Boolean(data.isGccSpec),
    mileage: data.mileage,
    valuation_date: data.valuationDate,
    document_ids: documentIds,
  });

  const onSubmit: SubmitHandler<DealsFormData> = async (data) => {
    setIsSubmitting(true);
    try {
      const documentIds = await uploadSelectedDocuments();
      const payload = buildDealPayload(data, documentIds);

      const resp = await apiClient.post<ApiEnvelope<{ id: number }>>(
        "/deals/create_deal/",
        payload,
      );
      if (!resp.data.success) throw new Error(resp.data.message);

      setIsUploadModalOpen(false);
      setCreatedDealId(resp.data.data?.id ?? null);
      setSuccessOpen(true);
    } catch (err) {
      console.error("Submission Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDocuments = async () => {
    try {
      await uploadSelectedDocuments();
      setIsUploadModalOpen(false);
    } catch (err) {
      console.error("Document Upload Error:", err);
    }
  };

  const docFields: Array<{
    id: keyof UploadedFilesState;
    label: string;
    placeholder: string;
  }> = [
    {
      id: "driving_license_front",
      label: "Driving License (Front)",
      placeholder: "driving_license_front.jpg",
    },
    {
      id: "driving_license_back",
      label: "Driving License (Back)",
      placeholder: "driving_license_back.jpg",
    },
    {
      id: "emirates_id_front",
      label: "Emirates ID (Front)",
      placeholder: "emirates_id_front.jpg",
    },
    {
      id: "emirates_id_back",
      label: "Emirates ID (Back)",
      placeholder: "emirates_id_back.jpg",
    },
    {
      id: "mulkiya_id_front",
      label: "Mulkiya ID (Front)",
      placeholder: "mulkiya_id_front.jpg",
    },
    {
      id: "mulkiya_id_back",
      label: "Mulkiya ID (Back)",
      placeholder: "mulkiya_id_back.jpg",
    },
  ];

  const docCount = Object.values(uploadedFiles).filter(Boolean).length;
  const uploadedDocCount = Object.values(uploadedDocumentIds).filter(Boolean).length;

  const currentYear = new Date().getFullYear();
  const MODEL_YEARS: number[] = Array.from(
    { length: currentYear - 1980 + 1 },
    (_, index) => currentYear - index,
  );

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
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {docFields.map((doc, idx) => {
              const file = uploadedFiles[doc.id];
              const documentId = uploadedDocumentIds[doc.id];
              const inputId = `${fileInputIdBase}-${idx}`;
              return (
                <div
                  key={doc.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <label
                        htmlFor={inputId}
                        className="block text-xs font-semibold text-slate-400 uppercase tracking-tight"
                      >
                        {doc.label}
                      </label>
                      <div className="mt-2 text-sm font-semibold text-slate-800 truncate">
                        {file?.name ?? doc.placeholder}
                      </div>
                      {!file ? (
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-600 font-medium">
                          <FileWarning size={10} />
                          <span>file not selected</span>
                        </div>
                      ) : documentId ? (
                        <div className="mt-1 text-[10px] text-emerald-600 font-medium">
                          Uploaded document #{documentId}
                        </div>
                      ) : (
                        <div className="mt-1 text-[10px] text-emerald-600 font-medium">
                          Ready to upload
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        id={inputId}
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const next = e.target.files?.[0] ?? null;
                          setUploadedFiles((prev) => ({
                            ...prev,
                            [doc.id]: next,
                          }));
                          setUploadedDocumentIds((prev) => {
                            const nextIds = { ...prev };
                            delete nextIds[doc.id];
                            return nextIds;
                          });
                        }}
                      />
                      <label
                        htmlFor={inputId}
                        className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-md text-xs font-semibold transition-all cursor-pointer"
                      >
                        <Upload size={14} />
                        Choose
                      </label>
                      {file ? (
                        <button
                          type="button"
                          className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-500 transition"
                          title="Remove"
                          onClick={() => {
                            setUploadedFiles((prev) => ({
                              ...prev,
                              [doc.id]: null,
                            }));
                            setUploadedDocumentIds((prev) => {
                              const nextIds = { ...prev };
                              delete nextIds[doc.id];
                              return nextIds;
                            });
                          }}
                        >
                          <X size={14} />
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-slate-400 italic">
            {uploadedDocCount} uploaded, {docCount} selected
          </p>
          {uploadError ? (
            <p className="mt-2 text-xs font-medium text-red-500">
              {uploadError}
            </p>
          ) : null}
        </div>
        <div className="p-6 pt-0 flex gap-3">
          <button
            type="button"
            onClick={handleSaveDocuments}
            disabled={isUploadingDocuments || docCount === 0}
            className="flex-1 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-200 transition-all active:scale-[0.98]"
          >
            {isUploadingDocuments ? "Uploading..." : "Save & Continue"}
          </button>
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(false)}
            disabled={isUploadingDocuments}
            className="flex-1 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm transition-all"
          >
            Cancel
          </button>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal isOpen={successOpen} onClose={() => setSuccessOpen(false)}>
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Deal created</h3>
          <button
            onClick={() => setSuccessOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors bg-white border border-slate-200 p-1.5 rounded-full"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-600">
            Your deal was created successfully
            {createdDealId ? (
              <span className="font-semibold text-slate-800">
                {" "}
                (ID: {createdDealId})
              </span>
            ) : null}
            .
          </p>
        </div>
        <div className="p-6 pt-0 flex gap-3">
          <button
            type="button"
            onClick={() => {
              setSuccessOpen(false);
              navigate("/deals");
            }}
            className="flex-1 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-200 transition-all active:scale-[0.98]"
          >
            OK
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
            <img src={Newgroup} alt="" />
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
                {uploadedDocCount} uploaded, {docCount} selected
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Customer Info */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-5">
              <FormField label="Customer Name" error={errors.name}>
                <input
                  {...register("name")}
                  placeholder="Customer name"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Customer Email" error={errors.email}>
                <input
                  {...register("email")}
                  placeholder="customer@email.com"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Customer Mobile" error={errors.mobile}>
                <input
                  {...register("mobile")}
                  placeholder="+971..."
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="Nationality" error={errors.nationality}>
                <select {...register("nationality")} className={INPUT_STYLE}>
                  <option value="" disabled>
                    Select Nationality
                  </option>

                  {NATIONALITIES.map((nation: string) => (
                    <option key={nation} value={nation}>
                      {nation}
                    </option>
                  ))}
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
                <select
                  defaultValue=""
                  {...register("emirate")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select Emirate
                  </option>

                  {EMIRATES.map((emirate: string) => (
                    <option key={emirate} value={emirate}>
                      {emirate}
                    </option>
                  ))}
                </select>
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
                <select {...register("plateCode")} className={INPUT_STYLE}>
                  <option value="" disabled>
                    Select Plate Code
                  </option>

                  {PLATE_CODES.map((code: string) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Plate Source" error={errors.plateSource}>
                <select
                  defaultValue=""
                  {...register("plateSource")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select Plate Source
                  </option>

                  {PLATE_SOURCES.map((source: string) => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="TCF No." error={errors.tcfNo}>
                <input
                  {...register("tcfNo")}
                  placeholder="TCF-9982"
                  className={INPUT_STYLE}
                />
              </FormField>

              <FormField label="NCD Years" error={errors.ncdYears}>
                <select
                  defaultValue=""
                  {...register("ncdYears")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select NCD Years
                  </option>

                  {NCD_YEARS.map((year) => (
                    <option key={year.value} value={year.value}>
                      {year.label}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Traffic Tran Type"
                error={errors.trafficTranType}
              >
                <select
                  defaultValue=""
                  {...register("trafficTranType")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select Traffic Tran Type
                  </option>

                  {TRAFFIC_TRAN_TYPES.map((type: string) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Is Vehicle Brand New?"
                error={errors.isVehicleBrandNew}
              >
                <select
                  {...register("isVehicleBrandNew")}
                  className={INPUT_STYLE}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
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
                <select
                  defaultValue=""
                  {...register("modelYear")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select Model Year
                  </option>

                  {MODEL_YEARS.map((year: number) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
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
                <select
                  defaultValue=""
                  {...register("engineCapacity")}
                  className={INPUT_STYLE}
                >
                  <option value="" disabled hidden>
                    Select Engine Capacity
                  </option>

                  {ENGINE_CAPACITIES.map((capacity: string) => (
                    <option key={capacity} value={capacity}>
                      {capacity}
                    </option>
                  ))}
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
              disabled={isSubmitting || isUploadingDocuments}
              className="px-10 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] disabled:bg-indigo-300 text-white rounded-lg font-bold text-sm transition-all shadow-md active:scale-[0.98] flex items-center justify-center min-w-[120px]"
            >
              {isSubmitting || isUploadingDocuments ? "Submitting..." : "Submit"}
            </button>
            <Link to={"/deals"}>
              <button
                type="button"
                className="px-10 cursor-pointer py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm transition-all"
              >
                Cancel
              </button>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};
