import z from "zod";

const invoiceSchema = z.object({
  // Personal Info
  title:        z.string().min(1, "Title is required"),
  name:         z.string().min(3, "Full name must be at least 3 characters"),
  gender:       z.string().min(1, "Gender is required"),
  dob:          z.string().min(1, "Date of birth is required"),
  nationality:  z.string().min(1, "Nationality is required"),
  
  // Contact Info
  email:        z.string().email("Invalid email address"),
  mobileNo:     z.string().min(10, "Valid mobile number is required"),
  phoneNo:      z.string().optional(),
  address:      z.string().min(5, "Address is required"),
  
  // Professional & ID
  occupation:   z.string().min(2, "Occupation is required"),
  emiratesId:   z.string().regex(/^[0-9A-Z-]+$/, "Invalid Emirates ID format"),
  idExpiryDate: z.string().min(1, "Expiry date is required"),
  
  // System / Business Logic
  producer:        z.string().min(1, "Producer is required"),
  mainCustomer:    z.string().min(3, "Main customer name is required"),
  creationDate:    z.string().min(1, "Creation date is required"),
  resident:        z.string().min(1, "Resident status is required"),
  deliveryChannel: z.string().min(1, "Delivery channel is required"),
  
  // Compliance
  pep: z.enum(["Yes", "No"], { 
    errorMap: () => ({ message: "Please select Yes or No" }) 
  }),
  
  remarks: z.string().max(200, "Remarks must be under 200 chars").optional(),
});