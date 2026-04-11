export default function App() {
  return (
    <div className="min-h-screen bg-[#f8faff] p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 flex flex-col lg:flex-row gap-8">
        {/* Left Form Section */}
        <div className="flex-[3]">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              Create a New Invoice
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Create New Invoice for the Product purchased
            </p>
            <div className="h-0.5 bg-slate-100 w-full mt-4" />
          </header>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-6">
              <FormField label="Title" className="md:col-span-3">
                <Select
                  options={[
                    { value: "Mr.", label: "Mr." },
                    { value: "Ms.", label: "Ms." },
                  ]}
                  defaultValue="Mr."
                />
              </FormField>

              <FormField label="Name" className="md:col-span-9">
                <Input defaultValue="Ahmad Mohammed" />
              </FormField>

              <FormField label="Address" className="md:col-span-7">
                <Input defaultValue="1245, Street 20, Dubai" />
              </FormField>

              <FormField label="Occupation" className="md:col-span-5">
                <Input defaultValue="IT Engineer" />
              </FormField>

              <FormField label="Email" className="md:col-span-4">
                <Input defaultValue="ahmad.mohammed@gmail.com" type="email" />
              </FormField>

              <FormField label="Mobile No." className="md:col-span-4">
                <Input defaultValue="+971 4525-25-2051" />
              </FormField>

              <FormField label="Phone No." className="md:col-span-4">
                <Input defaultValue="+971 4525-25-2051" />
              </FormField>

              <FormField label="Date of Birth" className="md:col-span-3">
                <div className="relative">
                  <Input
                    type="date"
                    defaultValue="1979-11-29"
                    className="pr-10"
                  />
                  <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>

              <FormField label="Gender" className="md:col-span-3">
                <Select
                  options={[
                    { value: "Male", label: "Male" },
                    { value: "Female", label: "Female" },
                  ]}
                  defaultValue="Male"
                />
              </FormField>

              <FormField label="Emirates Id" className="md:col-span-3">
                <Input defaultValue="GRP-2024-11111" />
              </FormField>

              <FormField label="ID-Expiry Date" className="md:col-span-3">
                <div className="relative">
                  <Input
                    type="date"
                    defaultValue="2027-03-12"
                    className="pr-10"
                  />
                  <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>

              <FormField label="Nationality" className="md:col-span-3">
                <Input defaultValue="UAE Citizen" />
              </FormField>

              <FormField label="Producer" className="md:col-span-3">
                <Select
                  options={[{ value: "GIG", label: "GIG" }]}
                  defaultValue="GIG"
                />
              </FormField>

              <FormField label="Main Customer" className="md:col-span-6">
                <Input defaultValue="Ahmad Mohammed" />
              </FormField>

              <FormField label="Creation Date" className="md:col-span-3">
                <div className="relative">
                  <Input
                    type="date"
                    defaultValue="2026-02-25"
                    className="pr-10"
                  />
                  <CalendarIcon className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>

              <FormField label="Resident" className="md:col-span-3">
                <Input defaultValue="UAE Citizen" />
              </FormField>

              <FormField label="Delivery Channel" className="md:col-span-6">
                <Input defaultValue="UAE Citizen" />
              </FormField>

              <FormField label="PEP" className="md:col-span-3">
                <Select
                  options={[
                    { value: "Yes", label: "Yes" },
                    { value: "No", label: "No" },
                  ]}
                  defaultValue="No"
                />
              </FormField>

              <FormField label="Remarks" className="md:col-span-9">
                <Input
                  defaultValue="From AML trace"
                  placeholder="Optional notes..."
                />
              </FormField>
            </div>

            <div className="flex items-center gap-4 pt-6">
              <button className="bg-[#6366F1] hover:bg-[#4F46E5] text-white px-10 py-2.5 rounded-lg font-bold text-sm transition-all min-w-[120px] shadow-sm">
                Submit
              </button>
              <button
                type="button"
                className="bg-white hover:bg-slate-50 text-slate-500 border border-slate-200 px-10 py-2.5 rounded-lg font-semibold text-sm transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        {/* Right Illustration Section */}
        <div className="flex-1 hidden lg:flex items-center justify-center p-4 self-center">
          <InvoiceIllustration />
        </div>
      </div>
    </div>
  );
}
