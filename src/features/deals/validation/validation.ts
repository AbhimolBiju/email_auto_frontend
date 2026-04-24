import * as z from "zod";

export const dealsSchema = z.object({
  // Customer Details
  name: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  mobile: z.string().optional(),
  nationality: z.string().min(1, "Required"),
  emiratesId: z.string().regex(/^GRP-\d{4}-\d{5}$/, "Format: GRP-2024-11111"),
  idExpiryDate: z.string().min(1, "Required"),
  dob: z.string().min(1, "Required"),
  gender: z.string().min(1, "Required"),
  emirate: z.string().optional(),
  licenseNo: z.string().min(1, "Required"),
  licenseFromDate: z.string().min(1, "Required"),
  licenseToDate: z.string().min(1, "Required"),
  chassisNo: z.string().length(17, "Must be 17 characters"),
  registrationNo: z.string().min(1, "Required"),
  registrationDate: z.string().min(1, "Required"),
  plateCode: z.string().min(1, "Required"),
  plateSource: z.string().min(1, "Required"),
  tcfNo: z.string().min(1, "Required"),
  ncdYears: z.string().min(1, "Required"),
  trafficTranType: z.string().min(1, "Required"),
  isVehicleBrandNew: z.string().default("No"),
  agencyRepair: z.string().default("No"),

  // Vehicle Details
  modelYear: z.string().min(4, "Invalid Year"),
  makeId: z.string().min(1, "Required"),
  modelId: z.string().min(1, "Required"),
  trimId: z.string().min(1, "Required"),
  bodyTypeId: z.string().min(1, "Required"),
  engineCapacity: z.string().min(1, "Required"),
  transmissionId: z.string().min(1, "Required"),
  isGccSpec: z.string().min(1, "Required"),
  mileage: z.string().min(1, "Required"),
  valuationDate: z.string().min(1, "Required"),
});