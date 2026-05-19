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
  DealEditDetail,
  DealSavePayload,
  DealsFormData,
  UploadedDocumentIdsState,
  UploadedFilesState,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver, type SubmitHandler, Controller } from "react-hook-form";
import { dealsSchema } from "../validation/validation";
import { useEffect, useId, useState } from "react";
import { VEHICLE_MAKES } from "../constants/vehicleMakes";
import { VEHICLE_MODELS } from "../constants/vehicleModels";
import { SearchableSelect } from "../components/SearchableSelect";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import Newgroup from "@/assets/undraw_business-deal_nx2n 1 (1).svg";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { PLATE_CODES } from "../constants/plateCodes";
import { NATIONALITIES } from "../constants/nationality";
import { PLATE_SOURCES } from "../constants/plateSource";
import { useQuery } from "@tanstack/react-query";
import { dealsApi } from "../api/dealsApi";

const emptyUploadedFiles: UploadedFilesState = {
  driving_license_front: null,
  driving_license_back: null,
  emirates_id_front: null,
  emirates_id_back: null,
  mulkiya_id_front: null,
  mulkiya_id_back: null,
};

const defaultDealValues: Partial<DealsFormData> = {
  emiratesId: "",
  nationality: "",
  isVehicleBrandNew: "No",
  agencyRepair: "No",
  engineCapacity: "",
  isGccSpec: "UAE-3223-213",
  mileage: "18",
  plateCode: "",
};

type DocumentOcrDetail = {
  id: number;
  document_type: string;
  ocr_status: string;
  ocr_data: Record<string, unknown> | null;
};

type OcrAutoFillSource = {
  documentType: string;
  data: Record<string, unknown>;
};

const OCR_SUCCESS_STATUSES = new Set(["success", "verified", "completed"]);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function normalizeOcrStatus(status: string | null | undefined): string {
  if (!status) return "";
  return status.replace(/_/g, " ").trim().toLowerCase();
}

function valueOrEmpty(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value);
}

function dateOnly(value: string | null | undefined): string {
  if (!value) return "";
  return value.slice(0, 10);
}

function normalizeDateInput(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function asAutoFillString(value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

function readOcrValue(
  data: Record<string, unknown>,
  keys: string[],
): unknown {
  for (const key of keys) {
    const value = data[key];
    if (value !== null && value !== undefined && value !== "") return value;
  }

  const additionalFields = data.additional_fields;
  if (typeof additionalFields === "object" && additionalFields !== null) {
    const nested = additionalFields as Record<string, unknown>;
    for (const key of keys) {
      const value = nested[key];
      if (value !== null && value !== undefined && value !== "") return value;
    }
  }

  return "";
}

function buildAutoFillValues(
  sources: OcrAutoFillSource[],
): Partial<Record<keyof DealsFormData, string>> {
  const allData = Object.assign({}, ...sources.map((source) => source.data));
  const emiratesData = Object.assign(
    {},
    ...sources
      .filter((source) => source.documentType.includes("emirates_id"))
      .map((source) => source.data),
  );
  const licenseData = Object.assign(
    {},
    ...sources
      .filter((source) => source.documentType.includes("driving_license"))
      .map((source) => source.data),
  );
  const vehicleData = Object.assign(
    {},
    ...sources
      .filter(
        (source) =>
          source.documentType.includes("mulkiya") ||
          source.documentType.includes("vehicle_registration"),
      )
      .map((source) => source.data),
  );
  const values: Partial<Record<keyof DealsFormData, string>> = {};

  const setText = (
    field: keyof DealsFormData,
    keys: string[],
    data: Record<string, unknown> = allData,
  ) => {
    const value = asAutoFillString(readOcrValue(data, keys));
    if (value) values[field] = value;
  };
  const setDate = (
    field: keyof DealsFormData,
    keys: string[],
    data: Record<string, unknown> = allData,
  ) => {
    const value = normalizeDateInput(readOcrValue(data, keys));
    if (value) values[field] = value;
  };

  setText("name", ["full_name", "name", "customer_name", "insured_name"], emiratesData);
  setText("nationality", ["nationality"], emiratesData);
  setText("emiratesId", ["emirates_id", "id_number", "identity_number"], emiratesData);
  setDate("idExpiryDate", ["id_expiry_date", "expiry_date", "valid_until"], emiratesData);
  setDate("dob", ["dob", "date_of_birth", "birth_date"], emiratesData);
  setText("gender", ["gender"], emiratesData);
  setText("emirate", ["emirate"], emiratesData);
  setText("licenseNo", ["license_no", "licence_no", "license_number"], licenseData);
  setDate("licenseFromDate", ["license_from_date", "issue_date", "valid_from"], licenseData);
  setDate("licenseToDate", ["license_to_date", "license_expiry_date", "expiry_date"], licenseData);
  setText("chassisNo", ["chassis_no", "chassis_number", "vin"], vehicleData);
  setText("registrationNo", ["reg_number", "registration_no", "plate_no"], vehicleData);
  setDate("registrationDate", ["registration_date", "reg_dt"], vehicleData);
  setText("plateCode", ["plate_code"], vehicleData);
  setText("plateSource", ["plate_source", "origin"], vehicleData);
  setText("tcfNo", ["tcf_number", "traffic_file_no"], vehicleData);
  setText("ncdYears", ["ncd_years"], vehicleData);
  setText("trafficTranType", ["traffic_tran_type", "traffic_transaction_type"], vehicleData);
  setText("isVehicleBrandNew", ["is_veh_brand_new", "is_vehicle_brand_new"], vehicleData);
  setText("agencyRepair", ["agency_repair"], vehicleData);
  setText("modelYear", ["model_year", "year"], vehicleData);
  setText("makeId", ["make_id", "manufacturer", "make"], vehicleData);
  setText("modelId", ["model_id", "model"], vehicleData);
  setText("trimId", ["trim_id", "trim"], vehicleData);
  setText("bodyTypeId", ["body_type_id", "body_type", "vehicle_type"], vehicleData);
  setText("engineCapacity", ["engine_capacity_id", "engine_capacity"], vehicleData);
  setText("transmissionId", ["transmission_id", "transmission"], vehicleData);
  setText("isGccSpec", ["is_gcc_spec", "gcc_spec"], vehicleData);
  setText("mileage", ["mileage"], vehicleData);
  setDate("valuationDate", ["valuation_date"], vehicleData);

  return values;
}

function toFormValues(deal: DealEditDetail): DealsFormData {
  return {
    name: deal.lead?.name ?? "",
    email: deal.lead?.email ?? "",
    mobile: deal.lead?.mobile_number || deal.lead?.phone_number || "",
    nationality: valueOrEmpty(deal.nationality),
    emiratesId: valueOrEmpty(deal.emirates_id),
    idExpiryDate: dateOnly(deal.id_expiry_dt),
    dob: dateOnly(deal.date_of_birth),
    gender: valueOrEmpty(deal.gender) || "Male",
    emirate: valueOrEmpty(deal.emirate),
    licenseNo: valueOrEmpty(deal.license_no),
    licenseFromDate: dateOnly(deal.license_from_dt),
    licenseToDate: dateOnly(deal.license_to_dt),
    chassisNo: valueOrEmpty(deal.chassis_number),
    registrationNo: valueOrEmpty(deal.reg_number),
    registrationDate: dateOnly(deal.reg_dt),
    plateCode: valueOrEmpty(deal.plate_code),
    plateSource: valueOrEmpty(deal.plate_source),
    tcfNo: valueOrEmpty(deal.tcf_number),
    ncdYears: valueOrEmpty(deal.ncd_years),
    trafficTranType: valueOrEmpty(deal.traffic_tran_type),
    isVehicleBrandNew: deal.is_veh_brand_new ? "Yes" : "No",
    agencyRepair: deal.agency_repair ? "Yes" : "No",
    modelYear: valueOrEmpty(deal.model_year),
    makeId: valueOrEmpty(deal.make_id),
    modelId: valueOrEmpty(deal.model_id),
    trimId: valueOrEmpty(deal.trim_id),
    bodyTypeId: valueOrEmpty(deal.body_type_id),
    engineCapacity: valueOrEmpty(deal.engine_capacity_id),
    transmissionId: valueOrEmpty(deal.transmission_id),
    isGccSpec: deal.is_gcc_spec ? "Yes" : "No",
    mileage: valueOrEmpty(deal.mileage),
    valuationDate: dateOnly(deal.valuation_date),
  };
}

export const DealForm: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editDealId = searchParams.get("dealId");
  const isEditMode = !!editDealId;
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUploadingDocuments, setIsUploadingDocuments] =
    useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isAutofilling, setIsAutofilling] = useState<boolean>(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [createdDealId, setCreatedDealId] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [autofillMessage, setAutofillMessage] = useState("");

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFilesState>({
    ...emptyUploadedFiles,
  });
  const [uploadedDocumentIds, setUploadedDocumentIds] =
    useState<UploadedDocumentIdsState>({});
  const fileInputIdBase = useId();

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    control,
    formState: { errors },
  } = useForm<DealsFormData>({
    resolver: zodResolver(dealsSchema) as Resolver<DealsFormData>,
    defaultValues: defaultDealValues,
  });

  const dealQuery = useQuery({
    queryKey: ["deals", "edit", editDealId],
    queryFn: () => dealsApi.getForEdit(editDealId ?? ""),
    enabled: isEditMode,
    staleTime: 1000 * 30,
  });

  useEffect(() => {
    if (!dealQuery.data) return;
    reset(toFormValues(dealQuery.data));
    setUploadedFiles({ ...emptyUploadedFiles });
    setUploadedDocumentIds(
      Object.fromEntries(
        dealQuery.data.documents.map((document) => [
          document.document_type as keyof UploadedFilesState,
          document.id,
        ]),
      ) as UploadedDocumentIdsState,
    );
  }, [dealQuery.data, reset]);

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

  const autoFillFromDocuments = async (documentIds: number[]) => {
    const uniqueIds = Array.from(new Set(documentIds)).filter(Boolean);
    if (uniqueIds.length === 0 || isAutofilling) return;

    setAutofillMessage("");
    setIsAutofilling(true);
    try {
      const fetchDocumentDetail = async (
        documentId: number,
      ): Promise<DocumentOcrDetail> => {
        const { data } = await apiClient.get<ApiEnvelope<DocumentOcrDetail>>(
          `/documents/${documentId}/details/`,
        );
        if (!data.success) throw new Error(data.message);
        return data.data;
      };

      const requestDocumentOcr = async (documentId: number) => {
        try {
          await apiClient.post<ApiEnvelope<{ ocr_status: string }>>(
            `/documents/${documentId}/fetch-ocr/`,
          );
        } catch {
          // Ignore re-queue errors; detail polling still determines OCR readiness.
        }
      };

      const waitForOcrDetail = async (
        documentId: number,
      ): Promise<DocumentOcrDetail> => {
        let detail = await fetchDocumentDetail(documentId);
        const initialStatus = normalizeOcrStatus(detail.ocr_status);
        const hasReadyData =
          typeof detail.ocr_data === "object" && detail.ocr_data !== null;
        if (hasReadyData || OCR_SUCCESS_STATUSES.has(initialStatus)) {
          return detail;
        }

        await requestDocumentOcr(documentId);

        for (let attempt = 0; attempt < 8; attempt += 1) {
          await sleep(1200);
          detail = await fetchDocumentDetail(documentId);

          if (typeof detail.ocr_data === "object" && detail.ocr_data !== null) {
            return detail;
          }

          const status = normalizeOcrStatus(detail.ocr_status);
          if (status === "failed") {
            return detail;
          }
        }

        return detail;
      };

      const details = await Promise.all(
        uniqueIds.map((documentId) => waitForOcrDetail(documentId)),
      );
      const ocrPayloads = details
        .filter(
          (detail): detail is DocumentOcrDetail & { ocr_data: Record<string, unknown> } =>
            typeof detail.ocr_data === "object" && detail.ocr_data !== null,
        )
        .map((detail) => ({
          documentType: detail.document_type,
          data: detail.ocr_data,
        }));

      if (ocrPayloads.length === 0) {
        const pendingCount = details.filter((detail) => {
          const status = normalizeOcrStatus(detail.ocr_status);
          return status === "pending" || status === "";
        }).length;
        const failedCount = details.filter((detail) => {
          const status = normalizeOcrStatus(detail.ocr_status);
          return status === "failed";
        }).length;
        setAutofillMessage(
          failedCount > 0
            ? "OCR failed for one or more documents. Please re-upload those files and try again."
            : pendingCount > 0
              ? "OCR is still processing uploaded documents. Please click Auto-fill again in a few seconds."
              : "No OCR data was found for the uploaded documents.",
        );
        return;
      }

      const autoFillValues = buildAutoFillValues(ocrPayloads);
      let filledCount = 0;

      for (const [field, value] of Object.entries(autoFillValues) as Array<
        [keyof DealsFormData, string]
      >) {
        if (!value || getValues(field)) continue;
        setValue(field, value, {
          shouldDirty: true,
          shouldTouch: true,
          shouldValidate: true,
        });
        filledCount += 1;
      }

      setAutofillMessage(
        filledCount > 0
          ? `Auto-filled ${filledCount} field${filledCount === 1 ? "" : "s"} from OCR.`
          : "No empty matching fields were found to auto-fill.",
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to auto-fill from documents.";
      setAutofillMessage(message);
    } finally {
      setIsAutofilling(false);
    }
  };

  const handleAutoFillFromUploadedDocuments = async () => {
    try {
      const uploadedIds = Object.values(uploadedDocumentIds).filter(
        (id): id is number => typeof id === "number",
      );
      const documentIds =
        uploadedIds.length > 0 ? uploadedIds : await uploadSelectedDocuments();
      await autoFillFromDocuments(documentIds);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to prepare documents for OCR auto-fill.";
      setAutofillMessage(message);
    }
  };

  const buildDealPayload = (
    data: DealsFormData,
    documentIds: number[],
  ): DealSavePayload => ({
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

      if (isEditMode && editDealId) {
        await dealsApi.update(editDealId, payload);
        setCreatedDealId(Number(editDealId));
      } else {
        const resp = await apiClient.post<ApiEnvelope<{ id: number }>>(
          "/deals/create_deal/",
          payload,
        );
        if (!resp.data.success) throw new Error(resp.data.message);
        setCreatedDealId(resp.data.data?.id ?? null);
      }
      setIsUploadModalOpen(false);
      setSuccessOpen(true);
    } catch (err) {
      console.error("Submission Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDocuments = async () => {
    try {
      const documentIds = await uploadSelectedDocuments();
      await autoFillFromDocuments(documentIds);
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

  if (isEditMode && dealQuery.isLoading) {
    return (
      <div className="flex min-h-[360px] items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-[#6366F1] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isEditMode && dealQuery.isError) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm font-semibold text-red-500">
          Failed to load deal details.
        </p>
        <button
          type="button"
          onClick={() => navigate("/deals")}
          className="text-sm font-bold text-[#6366F1] underline"
        >
          Back to deals
        </button>
      </div>
    );
  }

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
                      {documentId ? (
                        <div className="mt-1 text-[10px] text-emerald-600 font-medium">
                          Uploaded document #{documentId}
                        </div>
                      ) : !file ? (
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-600 font-medium">
                          <FileWarning size={10} />
                          <span>file not selected</span>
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
          {autofillMessage ? (
            <p className="mt-2 text-xs font-medium text-slate-500">
              {autofillMessage}
            </p>
          ) : null}
        </div>
        <div className="p-6 pt-0 flex gap-3">
          <button
            type="button"
            onClick={handleSaveDocuments}
            disabled={isUploadingDocuments || isAutofilling || docCount === 0}
            className="flex-1 py-2.5 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-200 transition-all active:scale-[0.98]"
          >
            {isUploadingDocuments
              ? "Uploading..."
              : isAutofilling
                ? "Auto-filling..."
                : "Save & Continue"}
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
          <h3 className="font-bold text-slate-800">
            {isEditMode ? "Deal updated" : "Deal created"}
          </h3>
          <button
            onClick={() => setSuccessOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors bg-white border border-slate-200 p-1.5 rounded-full"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-600">
            Your deal was {isEditMode ? "updated" : "created"} successfully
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
              navigate(
                isEditMode && createdDealId
                  ? `/deals-progress/${createdDealId}`
                  : "/deals",
              );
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
                {isEditMode ? "Edit Deal" : "Quick New Deal"}
              </h2>
              <p className="text-sm text-slate-500">
                {isEditMode
                  ? "Update the selected deal and customer details"
                  : "Create a New Deal with your Potential Customer"}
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
              <button
                type="button"
                onClick={handleAutoFillFromUploadedDocuments}
                disabled={
                  isAutofilling ||
                  isUploadingDocuments ||
                  (uploadedDocCount === 0 && docCount === 0)
                }
                className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUploadingDocuments
                  ? "Uploading..."
                  : isAutofilling
                    ? "Auto-filling..."
                    : "Auto-fill from OCR"}
              </button>
              <span className="text-xs text-slate-400 italic">
                {uploadedDocCount} uploaded, {docCount} selected
              </span>
            </div>
            {autofillMessage ? (
              <p className="mt-3 text-xs font-medium text-slate-500">
                {autofillMessage}
              </p>
            ) : null}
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
                <Controller
                  name="makeId"
                  control={control}
                  render={({ field }) => (
                    <SearchableSelect
                      options={VEHICLE_MAKES}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select Make"
                      error={errors.makeId?.message}
                    />
                  )}
                />
              </FormField>

              <FormField label="Model ID" error={errors.modelId}>
                <Controller
                  name="modelId"
                  control={control}
                  render={({ field }) => (
                    <SearchableSelect
                      options={VEHICLE_MODELS}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select Model"
                      error={errors.modelId?.message}
                    />
                  )}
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
              {isSubmitting || isUploadingDocuments
                ? "Submitting..."
                : isEditMode
                  ? "Save Changes"
                  : "Submit"}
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
