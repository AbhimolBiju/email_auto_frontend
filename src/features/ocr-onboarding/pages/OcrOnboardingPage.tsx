import { useState, type FormEvent } from "react";
import DynamicCustomerForm from "../components/DynamicCustomerForm";
import UploadSection from "../components/UploadSection";
import { useOcrOnboarding } from "../hooks/useOcrOnboarding";

export default function OcrOnboardingPage() {
  const [successMessage, setSuccessMessage] = useState("");
  const {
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
    submitForm,
  } = useOcrOnboarding();

  const onSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage("");
    const result = submitForm();
    if (!result.ok) return;
    setSuccessMessage("Customer onboarding form is validated and ready to submit.");
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">OCR Customer Onboarding</h1>
        <p className="mt-1 text-sm text-slate-600">
          Upload Emirates ID, Driving License, and Mulkiya files to auto-populate the onboarding form.
        </p>
      </header>

      <UploadSection
        filesByType={filesByType}
        uploadProgress={uploadProgress}
        loading={loading}
        error={uploadError}
        onFilesChange={handleFilesChange}
        onExtract={triggerAutoFill}
      />

      <DynamicCustomerForm
        values={formValues}
        errors={formErrors}
        onChange={handleFieldChange}
        onSubmit={onSave}
      />

      {successMessage ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {successMessage}
        </div>
      ) : null}

      {!!lastResponses.length && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">Latest OCR API Responses</h3>
          <pre className="mt-2 max-h-56 overflow-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
            {JSON.stringify(lastResponses, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
