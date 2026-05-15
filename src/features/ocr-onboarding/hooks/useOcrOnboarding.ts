import { useMemo, useState } from "react";
import type { OcrDocumentType, OcrUploadResult } from "../services/ocrService";
import { uploadMultipleDocumentTypes } from "../services/ocrService";
import {
  INITIAL_CUSTOMER_FORM,
  mergeMultiDocumentResponses,
  mergePreservingExisting,
  type CustomerFormValues,
} from "../utils/fieldMapper";
import { validateCustomerForm } from "../utils/validation";

const INITIAL_FILES: Record<OcrDocumentType, File[]> = {
  emirates_id: [],
  driving_license: [],
  mulkiya: [],
};

const INITIAL_PROGRESS: Record<OcrDocumentType, number> = {
  emirates_id: 0,
  driving_license: 0,
  mulkiya: 0,
};

export function useOcrOnboarding() {
  const [formValues, setFormValues] = useState<CustomerFormValues>(INITIAL_CUSTOMER_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerFormValues, string>>>({});
  const [filesByType, setFilesByType] = useState<Record<OcrDocumentType, File[]>>(INITIAL_FILES);
  const [uploadProgress, setUploadProgress] = useState<Record<OcrDocumentType, number>>(INITIAL_PROGRESS);
  const [loading, setLoading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [lastResponses, setLastResponses] = useState<OcrUploadResult[]>([]);

  const hasSelectedFiles = useMemo(
    () => Object.values(filesByType).some((files) => files.length > 0),
    [filesByType],
  );

  const handleFilesChange = (documentType: OcrDocumentType, files: File[]) => {
    setFilesByType((previous) => ({ ...previous, [documentType]: files }));
    setUploadProgress((previous) => ({ ...previous, [documentType]: 0 }));
  };

  const handleFieldChange = (field: keyof CustomerFormValues, value: string) => {
    setFormValues((previous) => ({ ...previous, [field]: value }));
    setFormErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const triggerAutoFill = async () => {
    if (!hasSelectedFiles) {
      setUploadError("Please upload at least one document before extracting OCR data.");
      return;
    }

    setLoading(true);
    setUploadError("");
    setUploadProgress(INITIAL_PROGRESS);
    try {
      const responses = await uploadMultipleDocumentTypes(filesByType, (docType, percent) => {
        setUploadProgress((previous) => ({ ...previous, [docType]: percent }));
      });
      setLastResponses(responses);
      setFormValues((previous) => mergeMultiDocumentResponses(previous, responses));
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "OCR upload failed. Please retry with valid files.";
      setUploadError(message);
    } finally {
      setLoading(false);
    }
  };

  const applyManualMerge = (incomingPayload: Partial<CustomerFormValues>) => {
    setFormValues((previous) => mergePreservingExisting(previous, incomingPayload));
  };

  const submitForm = () => {
    const errors = validateCustomerForm(formValues);
    setFormErrors(errors);
    if (Object.keys(errors).length) return { ok: false as const, errors };
    return { ok: true as const, data: formValues };
  };

  return {
    formValues,
    formErrors,
    filesByType,
    uploadProgress,
    loading,
    uploadError,
    lastResponses,
    handleFilesChange,
    handleFieldChange,
    triggerAutoFill,
    applyManualMerge,
    submitForm,
  };
}
