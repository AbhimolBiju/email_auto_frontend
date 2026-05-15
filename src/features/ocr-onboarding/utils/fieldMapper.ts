import type { OcrDocumentType, OcrUploadResult } from "../services/ocrService";

export interface CustomerFormValues {
  customer_name: string;
  nationality: string;
  emirates_id: string;
  id_expiry_date: string;
  date_of_birth: string;
  gender: string;
  emirate: string;
  license_no: string;
  license_from_date: string;
  license_to_date: string;
  chassis_no: string;
  registration_no: string;
  registration_date: string;
  plate_code: string;
  plate_source: string;
  tcf_no: string;
  model_year: string;
  make_id: string;
  model_id: string;
}

export const INITIAL_CUSTOMER_FORM: CustomerFormValues = {
  customer_name: "",
  nationality: "",
  emirates_id: "",
  id_expiry_date: "",
  date_of_birth: "",
  gender: "",
  emirate: "",
  license_no: "",
  license_from_date: "",
  license_to_date: "",
  chassis_no: "",
  registration_no: "",
  registration_date: "",
  plate_code: "",
  plate_source: "",
  tcf_no: "",
  model_year: "",
  make_id: "",
  model_id: "",
};

type FormField = keyof CustomerFormValues;

const PERSONAL_FIELDS = new Set<FormField>([
  "customer_name",
  "nationality",
  "emirates_id",
  "id_expiry_date",
  "date_of_birth",
  "gender",
  "emirate",
]);

const LICENSE_FIELDS = new Set<FormField>([
  "license_no",
  "license_from_date",
  "license_to_date",
  "emirate",
  "nationality",
  "date_of_birth",
]);

const VEHICLE_FIELDS = new Set<FormField>([
  "chassis_no",
  "registration_no",
  "registration_date",
  "plate_code",
  "plate_source",
  "tcf_no",
  "model_year",
  "make_id",
  "model_id",
  "emirate",
  "nationality",
]);

const KEY_ALIASES: Record<FormField, string[]> = {
  customer_name: ["customer_name", "full_name", "name"],
  nationality: ["nationality"],
  emirates_id: ["emirates_id", "emirates_id_number"],
  id_expiry_date: ["id_expiry_date", "emirates_id_expiry_date", "expiry_date"],
  date_of_birth: ["date_of_birth", "dob"],
  gender: ["gender", "sex"],
  emirate: ["emirate", "place_of_issue", "plate_source"],
  license_no: ["license_no", "license_number"],
  license_from_date: ["license_from_date", "license_issue_date", "issue_date", "issuing_date"],
  license_to_date: ["license_to_date", "license_expiry_date", "expiry_date"],
  chassis_no: ["chassis_no", "vin", "chassis_number"],
  registration_no: ["registration_no", "reg_number", "plate_no"],
  registration_date: ["registration_date", "reg_dt"],
  plate_code: ["plate_code"],
  plate_source: ["plate_source", "place_of_issue"],
  tcf_no: ["tcf_no", "tcf_number"],
  model_year: ["model_year", "year"],
  make_id: ["make_id", "make", "manufacturer"],
  model_id: ["model_id", "model"],
};

function sanitizeValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function inferDocumentType(documentType: OcrDocumentType | "generic", payload: Record<string, unknown>) {
  const typeHint = `${documentType || ""} ${payload.document_type || ""}`.toLowerCase();
  if (typeHint.includes("emirates")) return "emirates_id";
  if (typeHint.includes("license")) return "driving_license";
  if (
    typeHint.includes("mulkiya") ||
    typeHint.includes("vehicle_registration") ||
    typeHint.includes("registration")
  ) {
    return "mulkiya";
  }
  return "generic";
}

function extractValue(payload: Record<string, unknown>, aliases: string[]) {
  for (const key of aliases) {
    const value = payload[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return sanitizeValue(value);
    }
  }
  return "";
}

function allowedFieldSet(documentType: OcrDocumentType | "generic", payload: Record<string, unknown>) {
  const inferredType = inferDocumentType(documentType, payload);
  if (inferredType === "emirates_id") return PERSONAL_FIELDS;
  if (inferredType === "driving_license") return LICENSE_FIELDS;
  if (inferredType === "mulkiya") return VEHICLE_FIELDS;
  return new Set<FormField>(Object.keys(INITIAL_CUSTOMER_FORM) as FormField[]);
}

export function mapBackendToFormFields(
  payload: Record<string, unknown>,
  documentType: OcrDocumentType | "generic",
): Partial<CustomerFormValues> {
  const mapped: Partial<CustomerFormValues> = {};
  const normalizedPayload =
    payload?.data && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : payload;
  const allowed = allowedFieldSet(documentType, normalizedPayload);

  (Object.entries(KEY_ALIASES) as Array<[FormField, string[]]>).forEach(([frontendKey, aliases]) => {
    if (!allowed.has(frontendKey)) return;
    const value = extractValue(normalizedPayload, aliases);
    if (value) {
      mapped[frontendKey] = value;
    }
  });

  return mapped;
}

export function mergePreservingExisting(
  currentForm: CustomerFormValues,
  incomingValues: Partial<CustomerFormValues>,
): CustomerFormValues {
  const merged = { ...currentForm };
  (Object.keys(INITIAL_CUSTOMER_FORM) as FormField[]).forEach((field) => {
    const nextValue = sanitizeValue(incomingValues[field]);
    if (nextValue) {
      merged[field] = nextValue;
    }
  });
  return merged;
}

export function mergeMultiDocumentResponses(
  currentForm: CustomerFormValues,
  responses: OcrUploadResult[] = [],
): CustomerFormValues {
  return responses.reduce((accumulator, item) => {
    const mapped = mapBackendToFormFields(item.payload, item.documentType);
    return mergePreservingExisting(accumulator, mapped);
  }, currentForm);
}
