import { ChevronDown, ChevronRight } from "lucide-react";
import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { leadsApi } from "@/features/leads/api/leadsApi";
import type {
  DeliveryChannel,
  InsuranceType,
  LeadSource,
  ProductType,
} from "@/features/leads/types/types";

const coverTypes = [
  // Backend: Lead.SUB_TYPE_CHOICES in `promise_backend/leads/models.py`
  { value: "comprehensive_agency", label: "Comprehensive - Agency" },
  { value: "comprehensive_non_agency", label: "Comprehensive - Non Agency" },
  { value: "third_party", label: "Third Party" },
] as const;

type CoverType = (typeof coverTypes)[number]["value"];

const CreateLead = () => {
  const navigate = useNavigate();
  const coverTypeGroupName = useId();
  const [coverType, setCoverType] = useState<CoverType>("comprehensive_agency");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [productType, setProductType] = useState<ProductType>("motor");
  const [insuranceType, setInsuranceType] = useState<InsuranceType>(
    "car_insurance_new",
  );
  const [source, setSource] = useState<LeadSource>("lead_source");
  const [preferredContact, setPreferredContact] =
    useState<DeliveryChannel>("whatsapp");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!fullName.trim()) {
      setSubmitError("Full Name is required.");
      return;
    }
    if (!mobile.trim()) {
      setSubmitError("Mobile is required.");
      return;
    }
    if (!email.trim()) {
      setSubmitError("Email is required.");
      return;
    }

    setSubmitting(true);
    try {
      await leadsApi.create({
        name: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        address: "",
        occupation: "",
        product_type: productType,
        insurance_type: insuranceType,
        sub_type: coverType,
        source,
        delivery_channel: preferredContact,
        pep: "no",
        responsible: "",
        stage: "new_lead",
      });
      navigate("/leads", {
        replace: true,
        state: { flash: { type: "success", message: "Lead created successfully." } },
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to create lead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E9EDF5] p-4 sm:p-8 animate-in">
    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase mb-8">
      <span>Home</span>
      <ChevronRight size={10} />
      <span>Leads</span>
      <ChevronRight size={10} />
      <span className="text-black">Add New Lead</span>
    </div>

    <div className="flex flex-col lg:flex-row gap-12 items-start max-w-[1400px]">
      <div
        className="bg-white border border-slate-200 shadow-sm overflow-hidden"
        style={{
          width: "603px",
          borderRadius: "12px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h1 className="text-[#1E293B] text-xl font-bold mb-1">Add New Lead</h1>
        <p className="text-slate-400 text-sm mb-8 font-medium">
          Enter new lead details below
        </p>

        <form
          className="flex-1"
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          onSubmit={onSubmit}
        >
          <div className="grid grid-cols-2 gap-[15px]">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Mobile
              </label>
              <input
                type="text"
                placeholder="+971 XX XXX XXXX"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[15px]">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Email
              </label>
              <input
                type="email"
                placeholder="email@sample.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Company (optional)
              </label>
              <input
                type="text"
                defaultValue="company name"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 text-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[15px]">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Product Type
              </label>
              <div className="relative">
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value as ProductType)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 text-slate-700"
                >
                  {/* Backend: Lead.PRODUCT_TYPE_CHOICES */}
                  <option value="general">General</option>
                  <option value="motor">Motor</option>
                  <option value="medical">Medical</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>
            <div className="space-y-1.5 relative">
              <label className="text-[11px] font-bold text-slate-400">
                Insurance Type
              </label>
              <div className="relative">
                <select
                  value={insuranceType}
                  onChange={(e) =>
                    setInsuranceType(e.target.value as InsuranceType)
                  }
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 text-slate-700"
                >
                  {/* Backend: Lead.INSURANCE_TYPE */}
                  <option value="car_insurance_new">Car Insurance New</option>
                  <option value="car_insance_renewal">Car Insurance Renewal</option>
                  <option value="fleet_new">Fleet New</option>
                  <option value="fleet_renewal">Fleet Renewal</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400">
              Cover Type
            </label>
            <div className="grid grid-cols-3 gap-[10px]">
              {coverTypes.map((opt) => {
                const checked = coverType === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={[
                      "flex items-center justify-center rounded-full border px-3 py-2 text-[12px] font-semibold transition-colors select-none cursor-pointer",
                      checked
                        ? "bg-white border-[#6B66DA]/40 ring-2 ring-[#6B66DA]/25 text-slate-800"
                        : "bg-white/70 border-slate-200 text-slate-500 hover:bg-white hover:text-slate-700",
                      "focus-within:ring-2 focus-within:ring-[#6B66DA]/25 focus-within:border-[#6B66DA]/40",
                    ].join(" ")}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name={coverTypeGroupName}
                      value={opt.value}
                      checked={checked}
                      onChange={() => setCoverType(opt.value)}
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[15px]">
            <div className="space-y-1.5 ">
              <label className="text-[11px] font-bold text-slate-400">
                Source
              </label>
              <div className="relative">
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value as LeadSource)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 text-slate-700"
                >
                  {/* Backend: Lead.SOURCE_CHOICES */}
                  <option value="agent">Agent</option>
                  <option value="direct">Direct</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400">
                Preferred Contact Method
              </label>
              <div className="relative">
                <select
                  value={preferredContact}
                  onChange={(e) =>
                    setPreferredContact(e.target.value as DeliveryChannel)
                  }
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6B66DA]/20 text-slate-700"
                >
                  {/* Backend: Lead.PREFERRED_CONTACT_METHODS */}
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                  <option value="call">Call</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>
          </div>
         

          {submitError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {submitError}
            </div>
          ) : null}

          <div className="flex items-center gap-[15px] pt-6 mt-auto">
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#6B66DA] disabled:opacity-60 text-white px-10 py-3 rounded-[10px] text-[14px] font-bold shadow-sm hover:bg-[#5a55c2] active:scale-95 transition-all"
            >
              {submitting ? "Creating..." : "Create Lead"}
            </button>

            <a
              className="bg-white border border-slate-200 text-slate-400 px-10 py-3 rounded-[10px] text-[14px] font-bold shadow-sm hover:bg-slate-50 transition-all"
              href="/leads"
            >
              Cancel
            </a>
          </div>
        </form>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center pt-20">
        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]">
            <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-slate-100 rounded-full opacity-40 blur-xl" />
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-slate-200 rounded-full opacity-30 blur-2xl" />
          </div>
          <div className="relative z-10 w-[300px] h-[200px] bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-[#6B66DA]/20 h-4 w-full" />
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                <div className="w-12 h-2 bg-slate-100 rounded" />
                <div className="w-24 h-2 bg-slate-100 rounded" />
              </div>
              <div className="w-full h-2 bg-slate-50 rounded" />
              <div className="w-3/4 h-2 bg-slate-50 rounded" />
            </div>
          </div>
          <div className="absolute -right-8 top-12 z-20 space-y-4">
            <div className="bg-white p-2 rounded shadow-sm border border-slate-50 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#6B66DA]" />
              <div className="w-12 h-1.5 bg-slate-100 rounded" />
            </div>
            <div className="bg-white p-2 rounded shadow-sm border border-slate-50 flex items-center gap-2 translate-x-4">
              <div className="w-2 h-2 rounded-full bg-slate-200" />
              <div className="w-16 h-1.5 bg-slate-100 rounded" />
            </div>
          </div>
          <svg
            viewBox="0 0 100 100"
            className="absolute -right-12 bottom-0 w-24 h-32 text-slate-700 z-30 opacity-60"
          >
            <path
              fill="currentColor"
              d="M50 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 25c-15 0-20 5-20 15v25h5v-25c0-8 3-10 15-10s15 2 15 10v25h5v-25c0-10-5-15-20-15z"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
  );
};

export default CreateLead;
