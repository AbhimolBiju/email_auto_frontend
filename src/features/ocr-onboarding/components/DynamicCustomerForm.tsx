import type { CustomerFormValues } from "../utils/fieldMapper";
import type { FormEvent } from "react";

type FieldErrorMap = Partial<Record<keyof CustomerFormValues, string>>;

interface DynamicCustomerFormProps {
  values: CustomerFormValues;
  errors: FieldErrorMap;
  onChange: (field: keyof CustomerFormValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const FIELD_LAYOUT: Array<{ key: keyof CustomerFormValues; label: string; type?: "text" | "date" }> = [
  { key: "customer_name", label: "Customer Name" },
  { key: "nationality", label: "Nationality" },
  { key: "emirates_id", label: "Emirates ID" },
  { key: "id_expiry_date", label: "ID Expiry Date", type: "date" },
  { key: "date_of_birth", label: "Date of Birth", type: "date" },
  { key: "gender", label: "Gender" },
  { key: "emirate", label: "Emirate (Issuing Place)" },
  { key: "license_no", label: "License No." },
  { key: "license_from_date", label: "License From Date", type: "date" },
  { key: "license_to_date", label: "License To Date", type: "date" },
  { key: "chassis_no", label: "Chassis No. / VIN No" },
  { key: "registration_no", label: "Registration No." },
  { key: "registration_date", label: "Registration Date", type: "date" },
  { key: "plate_code", label: "Plate Code" },
  { key: "plate_source", label: "Plate Source" },
  { key: "tcf_no", label: "TCF No." },
  { key: "model_year", label: "Model Year" },
  { key: "make_id", label: "Make ID" },
  { key: "model_id", label: "Model ID" },
];

export default function DynamicCustomerForm({
  values,
  errors,
  onChange,
  onSubmit,
}: DynamicCustomerFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Customer Onboarding Form</h2>
        <p className="text-sm text-slate-500">
          All fields remain editable after OCR auto-fill.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {FIELD_LAYOUT.map((field) => (
          <label key={field.key} className="space-y-1">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-600">
              {field.label}
            </span>
            <input
              type={field.type || "text"}
              value={values[field.key] || ""}
              onChange={(event) => onChange(field.key, event.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 ${
                errors[field.key]
                  ? "border-red-300 focus:border-red-400 focus:ring-red-100"
                  : "border-slate-300 focus:border-blue-400 focus:ring-blue-100"
              }`}
              placeholder={field.label}
            />
            {errors[field.key] ? <span className="text-xs text-red-600">{errors[field.key]}</span> : null}
          </label>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Save Customer Data
        </button>
      </div>
    </form>
  );
}
