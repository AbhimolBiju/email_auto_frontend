import type { CustomerFormValues } from "./fieldMapper";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMIRATES_ID_RE = /^784-\d{4}-\d{7}-\d$/;

function hasValue(value: string) {
  return value.trim() !== "";
}

export function validateCustomerForm(formValues: CustomerFormValues): Partial<Record<keyof CustomerFormValues, string>> {
  const errors: Partial<Record<keyof CustomerFormValues, string>> = {};

  if (!hasValue(formValues.customer_name)) {
    errors.customer_name = "Customer name is required";
  }

  if (!hasValue(formValues.emirates_id)) {
    errors.emirates_id = "Emirates ID is required";
  } else if (!EMIRATES_ID_RE.test(formValues.emirates_id.trim())) {
    errors.emirates_id = "Use format 784-XXXX-XXXXXXX-X";
  }

  if (hasValue(formValues.id_expiry_date) && !DATE_RE.test(formValues.id_expiry_date.trim())) {
    errors.id_expiry_date = "Use YYYY-MM-DD format";
  }

  if (hasValue(formValues.date_of_birth) && !DATE_RE.test(formValues.date_of_birth.trim())) {
    errors.date_of_birth = "Use YYYY-MM-DD format";
  }

  if (hasValue(formValues.license_from_date) && !DATE_RE.test(formValues.license_from_date.trim())) {
    errors.license_from_date = "Use YYYY-MM-DD format";
  }

  if (hasValue(formValues.license_to_date) && !DATE_RE.test(formValues.license_to_date.trim())) {
    errors.license_to_date = "Use YYYY-MM-DD format";
  }

  if (hasValue(formValues.registration_date) && !DATE_RE.test(formValues.registration_date.trim())) {
    errors.registration_date = "Use YYYY-MM-DD format";
  }

  if (hasValue(formValues.model_year) && !/^(19|20)\d{2}$/.test(formValues.model_year.trim())) {
    errors.model_year = "Use a valid 4-digit year";
  }

  return errors;
}
