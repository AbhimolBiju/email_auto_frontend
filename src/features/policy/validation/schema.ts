import z from "zod";

export const invoiceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  name: z.string().min(3, "Full name must be at least 3 characters"),
  address: z.string().min(5, "Address is required"),
  occupation: z.string().min(2, "Occupation is required"),
  email: z.string().email("Invalid email address"),
  mobileNo: z.string().min(10, "Valid mobile number is required"),
  phoneNo: z.string().optional(),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  emiratesId: z.string().min(5, "Emirates ID is required"),
  idExpiryDate: z.string().min(1, "ID Expiry date is required"),
  nationality: z.string().min(1, "Nationality is required"),
  producer: z.string().min(1, "Producer is required"),
  mainCustomer: z.string().min(3, "Main customer name is required"),
  creationDate: z.string().min(1, "Creation date is required"),
  resident: z.string().min(1, "Resident status is required"),
  deliveryChannel: z.string().min(1, "Delivery channel is required"),
  pep: z.enum(["Yes", "No"]).refine(
  (val) => val === "Yes" || val === "No", // always true for enum, but triggers on invalid
  {
    message: "Select PEP status",
  }
),
  remarks: z.string().max(200, "Remarks must be under 200 chars").optional(),
  policy: z.string().optional(),
  taxInvoiceNumber: z.string().optional(),
  commissionInvoiceNumber: z.string().optional(),
  ppwDate: z.string().optional(),
  invoiceDate: z.string().optional(),
  dueDate: z.string().optional(),
  externalReference: z.string().optional(),
});
export type InvoiceFormData = z.infer<typeof invoiceSchema>;

export const policySchema = z.object({
  customerName: z.string().min(2, "Customer name is required"),
  productType: z.string().min(1, "Product type is required"),
  insurerName: z.string().min(1, "Insurer name is required"),
  premiumCurrency: z.string().min(1, "Currency is required"),
  premiumAmount: z.string().min(1, "Amount is required"),
  policyNumber: z.string().min(5, "Valid policy number required"),
  issueDate: z.string().min(1, "Issue date is required"),
});

export type PolicyFormData = z.infer<typeof policySchema>;