import FileUploadCard from "./FileUploadCard";
import Loader from "./Loader";
import type { OcrDocumentType } from "../services/ocrService";

interface UploadSectionProps {
  filesByType: Record<OcrDocumentType, File[]>;
  uploadProgress: Record<OcrDocumentType, number>;
  loading: boolean;
  error: string;
  onFilesChange: (documentType: OcrDocumentType, files: File[]) => void;
  onExtract: () => void;
}

const UPLOAD_CONFIG: Array<{ id: OcrDocumentType; title: string; subtitle: string }> = [
  {
    id: "emirates_id",
    title: "Emirates ID",
    subtitle: "Personal identity extraction",
  },
  {
    id: "driving_license",
    title: "Driving License",
    subtitle: "License details extraction",
  },
  {
    id: "mulkiya",
    title: "Mulkiya / Vehicle Registration",
    subtitle: "Vehicle details extraction",
  },
];

export default function UploadSection({
  filesByType,
  uploadProgress,
  loading,
  error,
  onFilesChange,
  onExtract,
}: UploadSectionProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">OCR Document Upload</h2>
          <p className="text-sm text-slate-500">Upload one or more files for each UAE document type.</p>
        </div>
        <button
          type="button"
          onClick={onExtract}
          disabled={loading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {loading ? "Extracting..." : "Auto-fill From OCR"}
        </button>
      </div>

      {loading && <Loader />}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="grid gap-4 lg:grid-cols-3">
        {UPLOAD_CONFIG.map((config) => (
          <FileUploadCard
            key={config.id}
            id={config.id}
            title={config.title}
            subtitle={config.subtitle}
            files={filesByType[config.id]}
            progress={uploadProgress[config.id]}
            onFilesChange={onFilesChange}
            disabled={loading}
          />
        ))}
      </div>
    </section>
  );
}
