import { apiClient } from "@/lib/apiClient";

export type OcrDocumentType = "emirates_id" | "driving_license" | "mulkiya";

export type OcrUploadQueue = Record<OcrDocumentType, File[]>;

export interface OcrUploadResult {
  documentType: OcrDocumentType;
  payload: Record<string, unknown>;
}

export const OCR_ENDPOINTS: Record<OcrDocumentType, string> = {
  emirates_id: "/api/upload/emirates-id/",
  driving_license: "/api/upload/license/",
  mulkiya: "/api/upload/mulkiya/",
};

function normalizeApiPayload(responseData: unknown): Record<string, unknown> {
  if (!responseData || typeof responseData !== "object") return {};
  const response = responseData as Record<string, unknown>;
  if (response.data && typeof response.data === "object") {
    return response.data as Record<string, unknown>;
  }
  return response;
}

function buildFormData(files: File[]): FormData {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });
  if (files[0]) {
    formData.append("file", files[0]);
  }
  return formData;
}

export async function uploadOcrDocuments(
  documentType: OcrDocumentType,
  files: File[],
  onUploadProgress?: (percent: number) => void,
): Promise<Record<string, unknown>> {
  const endpoint = OCR_ENDPOINTS[documentType];
  if (!files?.length) {
    throw new Error(`No files selected for ${documentType}`);
  }

  const formData = buildFormData(files);
  const response = await apiClient.post(endpoint, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (progressEvent) => {
      if (!onUploadProgress || !progressEvent.total) return;
      const percent = Math.round((progressEvent.loaded / progressEvent.total) * 100);
      onUploadProgress(percent);
    },
  });

  return normalizeApiPayload(response.data);
}

export async function uploadMultipleDocumentTypes(
  uploadQueue: OcrUploadQueue,
  onProgress?: (docType: OcrDocumentType, percent: number) => void,
): Promise<OcrUploadResult[]> {
  const entries = (Object.entries(uploadQueue) as Array<[OcrDocumentType, File[]]>).filter(
    ([, files]) => files?.length,
  );

  const responses = await Promise.all(
    entries.map(async ([documentType, files]) => {
      const payload = await uploadOcrDocuments(documentType, files, (percent) => {
        onProgress?.(documentType, percent);
      });
      return { documentType, payload };
    }),
  );

  return responses;
}

export const ocrApiExamples = {
  emiratesId: () => uploadOcrDocuments("emirates_id", []),
  drivingLicense: () => uploadOcrDocuments("driving_license", []),
  mulkiya: () => uploadOcrDocuments("mulkiya", []),
};
