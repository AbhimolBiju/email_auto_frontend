import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import {
  invoiceSchema,
  type InvoiceFormData,
} from "../../policy/validation/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "../components/FormField";
import { Select } from "../components/Select";
import { Input } from "../components/Input";
import { CalendarIcon, Loader2, Upload, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { InvoiceIllustration } from "../../policy/components/InvoiceIllustration";
import axios from "axios";
export default function InvoicePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrMessage, setOcrMessage] = useState("");
  const [documentId, setDocumentId] = useState<number | null>(null);
  const [creditNoteOcrLoading, setCreditNoteOcrLoading] = useState(false);
  const [creditNoteOcrMessage, setCreditNoteOcrMessage] = useState("");
  const [debitNoteOcrLoading, setDebitNoteOcrLoading] = useState(false);
  const [debitNoteOcrMessage, setDebitNoteOcrMessage] = useState("");
  const [attachmentFiles, setAttachmentFiles] = useState({
    policyDocs: ["PRO_DOC1124.pdf", "User Manual.pdf"],
    policySchedule: "Schedule.pdf",
    creditNote: "",
    debitInvoice: "",
    otherDocuments: "",
  });

  const handleFileUpload = (
    section:
      | "policyDocs"
      | "policySchedule"
      | "creditNote"
      | "debitInvoice"
      | "otherDocuments",
    index: number | null,
    file: File | null,
  ) => {
    if (!file) return;

    setAttachmentFiles((prev) => {
      if (section === "policyDocs" && typeof index === "number") {
        const updated = [...prev.policyDocs];
        updated[index] = file.name;
        return { ...prev, policyDocs: updated };
      }

      if (section === "policySchedule") {
        return { ...prev, policySchedule: file.name };
      }

      if (section === "creditNote") {
        return { ...prev, creditNote: file.name };
      }

      if (section === "debitInvoice") {
        return { ...prev, debitInvoice: file.name };
      }

      if (section === "otherDocuments") {
        return { ...prev, otherDocuments: file.name };
      }

      return prev;
    });
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      title: "Mr.",
      name: "Ahmad Mohammed",
      address: "1245, Street 20, Dubai",
      occupation: "IT Engineer",
      email: "ahmad.mohammed@gmail.com",
      mobileNo: "+971 4525-25-2051",
      phoneNo: "+971 4525-25-2051",
      dob: "1979-11-29",
      gender: "Male",
      emiratesId: "GRP-2024-11111",
      idExpiryDate: "2027-03-12",
      nationality: "UAE Citizen",
      producer: "GIG",
      mainCustomer: "Ahmad Mohammed",
      creationDate: "2026-02-25",
      resident: "UAE Citizen",
      deliveryChannel: "UAE Citizen",
      pep: "No",
      remarks: "From AML trace",
    },
  });

  const navigate = useNavigate();
  const [selectedForm, setSelectedForm] = useState<"Individual" | "Corporate">(
    "Individual",
  );

  const onSubmit = (data: InvoiceFormData) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Form Data:", data);
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const handleFormTypeChange = (type: "Individual" | "Corporate") => {
    if (type === selectedForm) return;
    setSelectedForm(type);
    if (type === "Corporate") {
      navigate("/invoice-page/corporate");
    } else {
      navigate("/invoice-page");
    }
  };

  const handleOCRAutofill = useCallback(async () => {
    setOcrLoading(true);
    setOcrMessage("");
    
    try {
      // Get the uploaded invoice file
      const invoiceFile = attachmentFiles.debitInvoice;
      
      if (!invoiceFile || invoiceFile === "No Attachments") {
        setOcrMessage("Please upload an invoice file first");
        setOcrLoading(false);
        return;
      }

      // Check if we already have a document ID from a previous upload
      let docId = documentId;
      
      if (!docId) {
        // Create FormData for file upload
        const formData = new FormData();
        
        // We need to get the actual File object - let's trigger the upload
        // For now, we'll simulate getting the file input
        const fileInput = document.getElementById("debit-invoice") as HTMLInputElement;
        if (fileInput?.files?.[0]) {
          formData.append("file", fileInput.files[0]);
          formData.append("document_type", "invoice");
          
          // Upload document
          setOcrMessage("Uploading invoice...");
          const uploadResponse = await axios.post(
            "http://localhost:8000/api/documents/upload/",
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );
          
          docId = uploadResponse.data.id;
          setDocumentId(docId);
          setOcrMessage("Processing OCR...");
        } else {
          setOcrMessage("File not found. Please upload the invoice file.");
          setOcrLoading(false);
          return;
        }
      }

      // Poll for OCR results
      let retries = 0;
      const maxRetries = 30; // 30 seconds max wait
      
      while (retries < maxRetries) {
        try {
          const response = await axios.get(
            `http://localhost:8000/api/documents/${docId}/details/`
          );
          
          if (response.data.ocr_data && Object.keys(response.data.ocr_data).length > 0) {
            // OCR data is ready
            const ocrData = response.data.ocr_data;
            
            // Map OCR fields to form fields
            const fieldMapping: { [key: string]: string } = {
              "policy_no": "policy",
              "policy_number": "policy",
              "invoice_no": "taxInvoiceNumber",
              "tax_invoice_number": "taxInvoiceNumber",
              "commission_invoice_number": "commissionInvoiceNumber",
              "commission_no": "commissionInvoiceNumber",
             // "ppw_date": "ppwDate",
              "invoice_date": "invoiceDate",
              "due_date": "dueDate",
            };
            
            // Apply autofill
            Object.entries(ocrData).forEach(([ocrKey, ocrValue]) => {
              const formField = fieldMapping[ocrKey.toLowerCase()];
              if (formField && ocrValue) {
                setValue(formField as any, String(ocrValue));
              }
            });
            
            setOcrMessage("✓ Invoice data extracted successfully!");
            setTimeout(() => setOcrMessage(""), 3000);
            setOcrLoading(false);
            return;
          }
        } catch (error) {
          // Continue polling
        }
        
        // Wait 1 second before retrying
        await new Promise(resolve => setTimeout(resolve, 1000));
        retries++;
      }
      
      setOcrMessage("OCR processing is taking longer than expected. Please try again.");
      setOcrLoading(false);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Failed to process OCR";
      setOcrMessage(errorMessage);
      setOcrLoading(false);
    }
  }, [attachmentFiles.debitInvoice, documentId, setValue]);

  const handleCreditNoteOCRAutofill = useCallback(async () => {
    setCreditNoteOcrLoading(true);
    setCreditNoteOcrMessage("");
    
    try {
      // Get the uploaded credit note file
      const creditNoteFile = attachmentFiles.creditNote;
      
      if (!creditNoteFile || creditNoteFile === "No Attachments") {
        setCreditNoteOcrMessage("Please upload a credit note file first");
        setCreditNoteOcrLoading(false);
        return;
      }

      // Create FormData for file upload
      const formData = new FormData();
      
      // Get the actual File object
      const fileInput = document.getElementById("credit-note") as HTMLInputElement;
      if (fileInput?.files?.[0]) {
        formData.append("file", fileInput.files[0]);
        formData.append("document_type", "credit_note");
        
        // Upload document
        setCreditNoteOcrMessage("Uploading credit note...");
        const uploadResponse = await axios.post(
          "http://localhost:8000/api/documents/upload/",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        
        const docId = uploadResponse.data.id;
        setCreditNoteOcrMessage("Processing OCR...");
        
        // Poll for OCR results
        let retries = 0;
        const maxRetries = 30; // 30 seconds max wait
        
        while (retries < maxRetries) {
          try {
            const response = await axios.get(
              `http://localhost:8000/api/documents/${docId}/details/`
            );
            
            if (response.data.ocr_data && Object.keys(response.data.ocr_data).length > 0) {
              // OCR data is ready
              const ocrData = response.data.ocr_data;
              
              // Map OCR fields to form fields (similar to debit invoice)
              const fieldMapping: { [key: string]: string } = {
                "policy_no": "policy",
                "policy_number": "policy",
                "invoice_no": "taxInvoiceNumber",
                "tax_invoice_number": "taxInvoiceNumber",
                "commission_invoice_number": "commissionInvoiceNumber",
                "commission_no": "commissionInvoiceNumber",
                "invoice_date": "invoiceDate",
                "due_date": "dueDate",
              };
              
              // Apply autofill
              Object.entries(ocrData).forEach(([ocrKey, ocrValue]) => {
                const formField = fieldMapping[ocrKey.toLowerCase()];
                if (formField && ocrValue) {
                  setValue(formField as any, String(ocrValue));
                }
              });
              
              setCreditNoteOcrMessage("✓ Credit note data extracted successfully!");
              setTimeout(() => setCreditNoteOcrMessage(""), 3000);
              setCreditNoteOcrLoading(false);
              return;
            }
          } catch (error) {
            // Continue polling
          }
          
          // Wait 1 second before retrying
          await new Promise(resolve => setTimeout(resolve, 1000));
          retries++;
        }
        
        setCreditNoteOcrMessage("OCR processing is taking longer than expected. Please try again.");
        setCreditNoteOcrLoading(false);
      } else {
        setCreditNoteOcrMessage("File not found. Please upload the credit note file.");
        setCreditNoteOcrLoading(false);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Failed to process OCR";
      setCreditNoteOcrMessage(errorMessage);
      setCreditNoteOcrLoading(false);
    }
  }, [attachmentFiles.creditNote, setValue]);

  const handleDebitNoteOCRAutofill = useCallback(async () => {
    setDebitNoteOcrLoading(true);
    setDebitNoteOcrMessage("");
    
    try {
      // Get the uploaded debit note file
      const debitNoteFile = attachmentFiles.debitInvoice;
      
      if (!debitNoteFile || debitNoteFile === "No Attachments") {
        setDebitNoteOcrMessage("Please upload a debit note file first");
        setDebitNoteOcrLoading(false);
        return;
      }

      // Create FormData for file upload
      const formData = new FormData();
      
      // Get the actual File object
      const fileInput = document.getElementById("debit-invoice") as HTMLInputElement;
      if (fileInput?.files?.[0]) {
        formData.append("file", fileInput.files[0]);
        formData.append("document_type", "debit_note");
        
        // Upload document
        setDebitNoteOcrMessage("Uploading debit note...");
        const uploadResponse = await axios.post(
          "http://localhost:8000/api/documents/upload/",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        
        const docId = uploadResponse.data.id;
        setDebitNoteOcrMessage("Processing OCR...");
        
        // Poll for OCR results
        let retries = 0;
        const maxRetries = 30; // 30 seconds max wait
        
        while (retries < maxRetries) {
          try {
            const response = await axios.get(
              `http://localhost:8000/api/documents/${docId}/details/`
            );
            
            if (response.data.ocr_data && Object.keys(response.data.ocr_data).length > 0) {
              // OCR data is ready
              const ocrData = response.data.ocr_data;
              
              // Map OCR fields to form fields (similar to debit invoice)
              const fieldMapping: { [key: string]: string } = {
                "policy_no": "policy",
                "policy_number": "policy",
                "invoice_no": "taxInvoiceNumber",
                "tax_invoice_number": "taxInvoiceNumber",
                "commission_invoice_number": "commissionInvoiceNumber",
                "commission_no": "commissionInvoiceNumber",
                "invoice_date": "invoiceDate",
                "due_date": "dueDate",
              };
              
              // Apply autofill
              Object.entries(ocrData).forEach(([ocrKey, ocrValue]) => {
                const formField = fieldMapping[ocrKey.toLowerCase()];
                if (formField && ocrValue) {
                  setValue(formField as any, String(ocrValue));
                }
              });
              
              setDebitNoteOcrMessage("✓ Debit note data extracted successfully!");
              setTimeout(() => setDebitNoteOcrMessage(""), 3000);
              setDebitNoteOcrLoading(false);
              return;
            }
          } catch (error) {
            // Continue polling
          }
          
          // Wait 1 second before retrying
          await new Promise(resolve => setTimeout(resolve, 1000));
          retries++;
        }
        
        setDebitNoteOcrMessage("OCR processing is taking longer than expected. Please try again.");
        setDebitNoteOcrLoading(false);
      } else {
        setDebitNoteOcrMessage("File not found. Please upload the debit note file.");
        setDebitNoteOcrLoading(false);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Failed to process OCR";
      setDebitNoteOcrMessage(errorMessage);
      setDebitNoteOcrLoading(false);
    }
  }, [attachmentFiles.debitInvoice, setValue]);

  return (
    <div className=" bg-[#f8faff] p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 flex flex-col gap-8">
        {/* Top Illustration Section */}
        {/* <div className="flex items-center justify-center p-4 w-full">
          <InvoiceIllustration />
        </div> */}

        {/* Form Section */}
        <div className="w-full">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              Create a New Invoice
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Create New Invoice for the Product purchased
            </p>
            <div className="mt-6 mb-4 flex flex-wrap items-center gap-3 rounded-full border border-slate-200 bg-slate-50 p-1.5 max-w-max">
              {(["Individual", "Corporate"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleFormTypeChange(type)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    selectedForm === type
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="h-0.5 bg-slate-100 w-full" />
          </header>
          <h2 className="text-base font-semibold text-slate-800 mb-6">
            Individual
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 ">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-6 cls">
                <FormField
                  label="Title"
                  error={errors.title}
                  className="md:col-span-2"
                >
                  <Controller
                    name="title"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={[
                          { value: "Mr.", label: "Mr." },
                          { value: "Ms.", label: "Ms." },
                        ]}
                        error={errors.title}
                      />
                    )}
                  />
                </FormField>

                <FormField
                  label="Name"
                  error={errors.name}
                  className="md:col-span-4"
                >
                  <Input {...register("name")} error={errors.name} />
                </FormField>

                <FormField
                  label="Occupation"
                  error={errors.occupation}
                  className="md:col-span-4"
                >
                  <Input
                    {...register("occupation")}
                    error={errors.occupation}
                  />
                </FormField>

                <FormField
                  label="Address"
                  error={errors.address}
                  className="md:col-span-5"
                >
                  <Input {...register("address")} error={errors.address} />
                </FormField>

                <FormField
                  label="Email"
                  error={errors.email}
                  className="md:col-span-5"
                >
                  <Input
                    {...register("email")}
                    error={errors.email}
                    type="email"
                  />
                </FormField>

                <FormField
                  label="Mobile No."
                  error={errors.mobileNo}
                  className="md:col-span-4"
                >
                  <Input {...register("mobileNo")} error={errors.mobileNo} />
                </FormField>

                <FormField
                  label="Phone No."
                  error={errors.phoneNo}
                  className="md:col-span-3"
                >
                  <Input {...register("phoneNo")} error={errors.phoneNo} />
                </FormField>

                <FormField
                  label="Date of Birth"
                  error={errors.dob}
                  className="md:col-span-4"
                >
                  <div className="relative">
                    <Input
                      {...register("dob")}
                      type="date"
                      error={errors.dob}
                      className="pr-10"
                    />
                    <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>

                <FormField
                  label="Gender"
                  error={errors.gender}
                  className="md:col-span-2"
                >
                  <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={[
                          { value: "Male", label: "Male" },
                          { value: "Female", label: "Female" },
                        ]}
                        error={errors.gender}
                      />
                    )}
                  />
                </FormField>

                <FormField
                  label="Emirates Id"
                  error={errors.emiratesId}
                  className="md:col-span-3"
                >
                  <Input
                    {...register("emiratesId")}
                    error={errors.emiratesId}
                  />
                </FormField>

                <FormField
                  label="ID-Expiry Date"
                  error={errors.idExpiryDate}
                  className="md:col-span-4"
                >
                  <div className="relative">
                    <Input
                      {...register("idExpiryDate")}
                      type="date"
                      error={errors.idExpiryDate}
                      className="pr-10"
                    />
                    <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>

                <FormField
                  label="Nationality"
                  error={errors.nationality}
                  className="md:col-span-3"
                >
                  <Input
                    {...register("nationality")}
                    error={errors.nationality}
                  />
                </FormField>

                <FormField
                  label="Producer"
                  error={errors.producer}
                  className="md:col-span-3"
                >
                  <Controller
                    name="producer"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={[{ value: "GIG", label: "GIG" }]}
                        error={errors.producer}
                      />
                    )}
                  />
                </FormField>

                <FormField
                  label="Main Customer"
                  error={errors.mainCustomer}
                  className="md:col-span-4"
                >
                  <Input
                    {...register("mainCustomer")}
                    error={errors.mainCustomer}
                  />
                </FormField>

                <FormField
                  label="Creation Date"
                  error={errors.creationDate}
                  className="md:col-span-4"
                >
                  <div className="relative">
                    <Input
                      {...register("creationDate")}
                      type="date"
                      error={errors.creationDate}
                      className="pr-10"
                    />
                    <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>

                <FormField
                  label="Resident"
                  error={errors.resident}
                  className="md:col-span-3"
                >
                  <Input {...register("resident")} error={errors.resident} />
                </FormField>

                <FormField
                  label="Delivery Channel"
                  error={errors.deliveryChannel}
                  className="md:col-span-6"
                >
                  <Input
                    {...register("deliveryChannel")}
                    error={errors.deliveryChannel}
                  />
                </FormField>

                <FormField
                  label="PEP"
                  error={errors.pep}
                  className="md:col-span-3"
                >
                  <Controller
                    name="pep"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={[
                          { value: "Yes", label: "Yes" },
                          { value: "No", label: "No" },
                        ]}
                        placeholder="Select..."
                        error={errors.pep}
                      />
                    )}
                  />
                </FormField>

                <FormField
                  label="Remarks"
                  error={errors.remarks}
                  className="md:col-span-9"
                >
                  <Input
                    {...register("remarks")}
                    error={errors.remarks}
                    placeholder="Optional notes..."
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-x-4 gap-y-6">
                <div className="flex items-center justify-center p-4 w-full">
                  <InvoiceIllustration />
                </div>
              </div>
            </div>

            {/* Address Section */}
            {/* <Card className="p-6 border border-slate-200 bg-white">
              <h2 className="text-base font-semibold text-slate-800 mb-6">
                Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Main Category
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Industry Channel
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Lead Source
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>No</option>
                    <option>Yes</option>
                  </select>
                </div>
                <div />
              </div>
            </Card> */}

            {/* Attachments Section */}
            <Card className="p-6 border border-slate-200 bg-white cls">
              <h2 className="text-base font-semibold text-slate-800 mb-6 border-indigo-500 pb-1">
                Attachments
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Policy Documents
                    </label>
                    <div className="flex flex-col gap-3">
                      {attachmentFiles.policyDocs.map((name, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                            {name}
                          </div>
                          <label
                            htmlFor={`policy-doc-${idx}`}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            <Upload size={16} />
                            Upload File
                          </label>
                          <input
                            id={`policy-doc-${idx}`}
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(
                                "policyDocs",
                                idx,
                                e.target.files?.[0] ?? null,
                              )
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Policy Schedule
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        {attachmentFiles.policySchedule}
                      </div>
                      <label
                        htmlFor="policy-schedule"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Upload size={16} />
                        Upload File
                      </label>
                      <input
                        id="policy-schedule"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            "policySchedule",
                            null,
                            e.target.files?.[0] ?? null,
                          )
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Credit Note
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        {attachmentFiles.creditNote || "No Attachments"}
                      </div>
                      <label
                        htmlFor="credit-note"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Upload size={16} />
                        Upload File
                      </label>
                      <input
                        id="credit-note"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            "creditNote",
                            null,
                            e.target.files?.[0] ?? null,
                          )
                        }
                      />
                    </div>
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={handleCreditNoteOCRAutofill}
                        disabled={creditNoteOcrLoading || !attachmentFiles.creditNote || attachmentFiles.creditNote === "No Attachments"}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {creditNoteOcrLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            Auto-fill from OCR
                          </>
                        )}
                      </button>
                      {creditNoteOcrMessage && (
                        <p className={`mt-2 text-sm ${creditNoteOcrMessage.includes("✓") ? "text-green-600" : "text-amber-600"}`}>
                          {creditNoteOcrMessage}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Upload Debit Note/Invoice
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        {attachmentFiles.debitInvoice || "No Attachments"}
                      </div>
                      <label
                        htmlFor="debit-invoice"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Upload size={16} />
                        Upload File
                      </label>
                      <input
                        id="debit-invoice"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            "debitInvoice",
                            null,
                            e.target.files?.[0] ?? null,
                          )
                        }
                      />
                    </div>
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={handleDebitNoteOCRAutofill}
                        disabled={debitNoteOcrLoading || !attachmentFiles.debitInvoice || attachmentFiles.debitInvoice === "No Attachments"}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {debitNoteOcrLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            Auto-fill from OCR
                          </>
                        )}
                      </button>
                      {debitNoteOcrMessage && (
                        <p className={`mt-2 text-sm ${debitNoteOcrMessage.includes("✓") ? "text-green-600" : "text-amber-600"}`}>
                          {debitNoteOcrMessage}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Other Documents
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        {attachmentFiles.otherDocuments || "No Attachments"}
                      </div>
                      <label
                        htmlFor="other-documents"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Upload size={16} />
                        Upload File
                      </label>
                      <input
                        id="other-documents"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            "otherDocuments",
                            null,
                            e.target.files?.[0] ?? null,
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Transaction Section */}
            <Card className="p-6 border border-slate-200 bg-white cls">
              <h2 className="text-base font-semibold text-slate-800 mb-6">
                Transaction
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Payment Type
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>Direct payment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Insurer Name
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>Promise Insurance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Invoice Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Policy Start date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Policy End date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Premium
                  </label>
                  <input
                    type="text"
                    defaultValue="AED"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Premium Currency
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>AED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Branch
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>Promise Insurance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Centre
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>1245, Street 20, Dubai</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Policy Type
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>Comprehensive-Agency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Policy Cover
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>AED 15,00,000</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Reference No.
                  </label>
                  <input
                    type="text"
                    defaultValue="PROIN32FEI5307F"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-slate-100"
                  />
                </div>
              </div>
            </Card>

            {/* Calculation Section */}
            <Card className="p-6 border border-slate-200 bg-white cls">
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
                <h2 className="text-sm font-semibold text-slate-800 border-b-2 border-indigo-500 pb-1">
                  Calculation
                </h2>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <span>Direct Paid Amount</span>
                  <div className="px-4 py-1.5 bg-slate-100 border border-slate-200 rounded-md font-medium text-slate-800">
                    12,984.30
                  </div>
                </div>
              </div>

              {/* Column Labels */}
              <div className="grid grid-cols-11 gap-3 text-xs text-slate-500 mb-2">
                <div></div>
                <div>Net Premium</div>
                <div>Charges</div>
                <div>Total Premium</div>
                <div>Discount %</div>
                <div>Discount Amount</div>
                <div>Commission %</div>
                <div>Commission Amount</div>
                <div>Fees</div>
                <div>VAT Amount</div>
                <div>Net Due</div>
              </div>

              {/* Row Style */}
              {[{ label: "Customer" }, { label: "Insurance Company" }].map(
                (row, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid grid-cols-11 gap-3 items-center mb-3"
                  >
                    <div className="text-xs font-medium text-slate-700 leading-tight">
                      {row.label}
                    </div>

                    {[
                      "12,329.00",
                      "37.00",
                      "12,366.00",
                      "0.00",
                      "0.00",
                      "0.00",
                      "0.00",
                      "0.00",
                      "0.00",
                      "0.00",
                    ].map((val, idx) => (
                      <input
                        key={idx}
                        defaultValue={val}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg  focus:bg-white focus:outline-none"
                      />
                    ))}
                  </div>
                ),
              )}

              {/* Transfer to Transitory */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                {/* Left Label */}
                <div className="md:col-span-2 text-sm font-medium text-slate-700 mt-2">
                  Transfer to Transitory Insurance Reference
                </div>

                {/* Right Fields */}
                <div className="md:col-span-10">
                  {/* OCR Autofill Button */}
                  <div className="mb-4">
                    <button
                      type="button"
                      onClick={handleOCRAutofill}
                      disabled={ocrLoading || !attachmentFiles.debitInvoice || attachmentFiles.debitInvoice === "No Attachments"}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {ocrLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Auto-fill from OCR
                        </>
                      )}
                    </button>
                    {ocrMessage && (
                      <p className={`mt-2 text-sm ${ocrMessage.includes("✓") ? "text-green-600" : "text-amber-600"}`}>
                        {ocrMessage}
                      </p>
                    )}
                  </div>

                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <label className="text-xs text-red-500">*</label>
                      <label className="block text-xs text-slate-600 mb-1">
                        Policy
                      </label>
                      <Input
                        {...register("policy")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="Policy number"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Tax Invoice Number
                      </label>
                      <Input
                        {...register("taxInvoiceNumber")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="Tax invoice number"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Commission Invoice Number
                      </label>
                      <Input
                        {...register("commissionInvoiceNumber")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="Commission invoice number"
                      />
                    </div>

                    {/* <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        PPW Date
                      </label>
                      <Input
                        {...register("ppwDate")}
                        type="date"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div> */}
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Remarks
                      </label>
                      <Input
                        {...register("remarks")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="Remarks"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        External Reference
                      </label>
                      <Input
                        {...register("externalReference")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="Reference"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Invoice Date
                      </label>
                      <Input
                        {...register("invoiceDate")}
                        type="date"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1">
                        Due Date
                      </label>
                      <Input
                        {...register("dueDate")}
                        type="date"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Transfer to Transitory */}
            {/* <Card className="p-6 border border-slate-200 bg-white">
              <h2 className="text-base font-semibold text-slate-800 mb-6">
                Transfer to Transitory
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Transfer Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Tax Invoice Number
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Transfer Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Reference
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    From
                  </label>
                  <input
                    type="text"
                    placeholder="From AML trace"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Transfer Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
              </div>
            </Card> */}

            {/* Status Overview */}
            <Card className="p-6 border border-slate-200 bg-white cls">
              <h2 className="text-base font-semibold text-slate-800 mb-6">
                Status Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    User Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Status
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Pending</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Assigned User
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-250 rounded-md text-sm bg-white">
                    <option>User1</option>
                    <option>User2</option>
                    <option>User3</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 flex-wrap">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#6366F1] hover:bg-[#4F46E5] text-white px-10 py-2.5 rounded-lg font-bold text-sm transition-all min-w-[120px] shadow-sm flex items-center justify-center disabled:opacity-70"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  "Submit"
                )}
              </button>
              <button
                type="button"
                // onClick={() => reset()}
                className="bg-white hover:bg-slate-50 text-slate-500 border border-slate-200 px-10 py-2.5 rounded-lg font-semibold text-sm transition-all"
              >
                Save
              </button>
              <button
                type="button"
                // onClick={() => reset()}
                className="bg-white hover:bg-slate-50 text-slate-500 border border-slate-200 px-10 py-2.5 rounded-lg font-semibold text-sm transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Toast */}
      {success && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-green-500 rounded-full p-0.5">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <span className="font-bold text-sm">
            Invoice submitted successfully!
          </span>
        </div>
      )}
    </div>
  );
}
