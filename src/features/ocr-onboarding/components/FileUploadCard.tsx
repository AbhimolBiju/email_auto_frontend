import { useMemo, useState } from "react";
import type { OcrDocumentType } from "../services/ocrService";

interface FileUploadCardProps {
  id: OcrDocumentType;
  title: string;
  subtitle: string;
  accept?: string;
  files: File[];
  progress?: number;
  disabled?: boolean;
  onFilesChange: (documentType: OcrDocumentType, files: File[]) => void;
}

export default function FileUploadCard({
  id,
  title,
  subtitle,
  accept = ".png,.jpg,.jpeg,.pdf",
  files,
  progress = 0,
  onFilesChange,
  disabled = false,
}: FileUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileLabel = useMemo(() => files.map((file) => file.name), [files]);

  const updateFiles = (incoming: FileList | null) => {
    const nextFiles = Array.from(incoming || []);
    onFilesChange(id, nextFiles);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      <label
        htmlFor={id}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          if (!disabled) updateFiles(event.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition ${
          isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300"
        } ${disabled ? "cursor-not-allowed opacity-60" : "hover:bg-slate-50"}`}
      >
        <p className="text-sm font-medium text-slate-700">
          Drag and drop files here or click to browse
        </p>
        <p className="mt-1 text-xs text-slate-500">Supports JPG, PNG, PDF (multiple files)</p>
      </label>

      <input
        id={id}
        type="file"
        accept={accept}
        multiple
        className="hidden"
        disabled={disabled}
        onChange={(event) => updateFiles(event.target.files)}
      />

      {progress > 0 ? (
        <div className="mt-3">
          <div className="h-2 w-full rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">{progress}% uploaded</p>
        </div>
      ) : null}

      {!!fileLabel.length && (
        <ul className="mt-3 space-y-1 text-xs text-slate-600">
          {fileLabel.map((name) => (
            <li key={name} className="truncate rounded bg-slate-50 px-2 py-1">
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
