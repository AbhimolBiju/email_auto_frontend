import React from "react";
import { 
  ChevronLeft, 
  Award, 
  MapPin, 
  Phone, 
  Mail,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { HEADER_BG_COLOR, GOLD_COLOR } from "../constants/data";
import tableData from "../data/car_insurance_comparison.json";

const renderValue = (value: string | boolean | null | undefined) => {
  if (typeof value === "boolean") {
    return value ? (
      <span className="text-[20px] font-bold text-emerald-500">✓</span>
    ) : (
      <span className="text-[20px] font-bold text-red-500">✕</span>
    );
  }

  const text = String(value ?? "TBA").trim();
  const lower = text.toLowerCase();

  if (lower === "excluded" || lower === "x" || lower === "false" || lower === "no") {
    return <span className="text-[20px] font-bold text-red-500">✕</span>;
  }

  if (lower === "included" || lower === "✓" || lower === "true" || lower === "yes") {
    return <span className="text-[20px] font-bold text-emerald-500">✓</span>;
  }

  return (
    <span className="text-[12px] font-semibold text-slate-700">{text}</span>
  );
};

// Define structure to loop through sections based on the JSON
const SECTIONS: { key: "vehicle_detail" | "benefits"; title: string; icon: string; rows: { key: string; label: string }[] }[] = [
  {
    key: "vehicle_detail",
    title: "Vehicle Detail",
    icon: "🚙",
    rows: [
      { key: "excess", label: "Excess" },
      { key: "ancillary_excess", label: "Ancillary Excess" },
      { key: "vehicle_value", label: "Vehicle Value" },
    ]
  },
  {
    key: "benefits",
    title: "Benefits",
    icon: "🎁",
    rows: [
      { key: "loss_or_damage_to_insured_vehicle", label: "Loss or Damage to the Insured Vehicle" },
      { key: "third_party_property_liability", label: "Third Party Property Liability" },
      { key: "blood_money", label: "Blood Money" },
      { key: "fire_and_theft_cover", label: "Fire and Theft Cover" },
      { key: "storm_flood", label: "Storm, Flood" },
      { key: "natural_perils_riot_and_strike", label: "Natural Perils Riot and Strike" },
      { key: "repairs", label: "Repairs" },
      { key: "emergency_medical_expenses", label: "Emergency Medical Expenses" },
      { key: "personal_belongings", label: "Personal belongings" },
      { key: "oman_cover_orange_card_not_included", label: "Oman Cover (Orange card not Included)" },
      { key: "off_road_cover", label: "Off-road Cover" },
      { key: "guaranteed_repairs", label: "Guaranteed Repairs" },
      { key: "24_hour_accident_and_breakdown_recovery", label: "24 Hour Accident and Breakdown Recovery" },
      { key: "ambulance_cover", label: "Ambulance Cover" },
      { key: "excess_for_windscreen_damage", label: "Excess for Windscreen Damage" },
    ]
  }
];

export const ComparisonTable = () => {
  const sectionHeaderStyle = {
    backgroundColor: HEADER_BG_COLOR,
    color: "#FFFFFF",
  };

  const insurers = tableData.insurers;
  const colSpanCount = insurers.length + 1;

  const getLogoUrl = (logo: string) => {
    if (logo === "al_wathba_logo.png") return "https://www.awnic.com/wp-content/uploads/2021/01/awnic-logo.png";
    if (logo === "gig_gulf_logo.png") return "https://www.gig-gulf.com/themes/custom/gig/logo.svg";
    if (logo === "sukoon_logo.png") return "https://www.sukoon.com/assets/images/logo.svg";
    return "";
  };

  return (
    <div className="py-6 px-4 md:px-8 font-sans">
      <div className="mx-auto max-w-[1400px]">
        {/* Page Title */}
        <h1 className="text-center text-3xl font-bold text-slate-700 mb-8">
          {tableData.title}
        </h1>

        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <Link to="/quotations" className="flex items-center text-indigo-500 font-semibold text-sm hover:text-indigo-700 w-24 whitespace-nowrap">
            <ChevronLeft size={20} />
            <span className="ml-1">Back</span>
          </Link>
          
          <div 
            className="flex-1 rounded-xl py-3 px-6 flex flex-col sm:flex-row sm:items-center justify-between text-white shadow-sm gap-4"
            style={{ backgroundColor: HEADER_BG_COLOR }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden border-2 border-white/20">
                <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Customer</div>
                <div className="text-sm font-bold">{tableData.customer.name}</div>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Product</div>
              <div className="text-sm font-bold">{tableData.customer.product}</div>
            </div>
            <div>
              <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Created</div>
              <div className="text-sm font-bold">{new Date(tableData.customer.created).toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto pb-4 custom-scrollbar">
          <table className="w-full min-w-[1000px] border-separate table-fixed" style={{ borderSpacing: '6px' }}>
            <colgroup>
              <col style={{ width: '22%' }} />
              {insurers.map((_, idx) => (
                <col key={idx} style={{ width: `${78 / insurers.length}%` }} />
              ))}
            </colgroup>
            <tbody>
              {/* Providers Row */}
              <tr>
                <td></td>
                {insurers.map((company) => (
                  <td key={company.id}>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 bg-[#f8f9fb] h-full shadow-sm">
                      <div className="h-14 w-full flex items-center justify-center bg-white rounded-lg mb-2 p-2 border border-slate-50">
                        <img 
                          src={getLogoUrl(company.logo)} 
                          alt={company.name} 
                          className="max-h-10 max-w-full object-contain"
                        />
                      </div>
                      <div className="text-[12px] font-bold text-slate-700 text-center leading-tight mb-1">
                        {company.name}
                      </div>
                      <div className="text-[10px] text-slate-500 italic text-center">
                        {company.short_name} - {company.type}
                      </div>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Pricing Section Header */}
              <tr>
                <td colSpan={colSpanCount} className="p-0 pt-2">
                  <div 
                    className="flex items-center gap-2 rounded-lg px-4 py-2.5 shadow-sm"
                    style={sectionHeaderStyle}
                  >
                    <span>💰</span>
                    <span className="font-semibold text-[13px]">Pricing</span>
                  </div>
                </td>
              </tr>

              {/* Pricing Cards */}
              <tr>
                <td></td>
                {insurers.map((company) => {
                  const isBestValue = company.pricing.is_best_value;
                  return (
                    <td key={`pricing-${company.id}`} className="align-top pb-2">
                      <div 
                        className={`relative flex flex-col items-center p-5 rounded-xl shadow-sm h-[200px] w-full ${
                          isBestValue ? 'border-transparent bg-[#6b63e6]' : 'border border-slate-100/60 bg-[#fcfdff]'
                        }`}
                      >
                        <div className={`tracking-tight font-bold mb-1.5 text-[24px] mt-2 ${isBestValue ? 'text-white' : 'text-[#3D388D]'}`}>
                          {company.pricing.total.toLocaleString('en-US', {minimumFractionDigits: company.pricing.total % 1 === 0 ? 0 : 2})} {company.pricing.currency}
                        </div>
                        <div className={`text-[13px] mb-4 text-center font-medium ${isBestValue ? 'text-white/90' : 'text-slate-500'}`}>
                          Base {company.pricing.base.toLocaleString()} + VAT {company.pricing.vat}
                        </div>
                        
                        {isBestValue && (
                          <div className="flex items-center justify-center gap-1.5 text-[15px] font-bold text-white mb-4">
                            <Sparkles size={16} className="text-white" />
                            Best Value
                          </div>
                        )}
                        
                        <div className="mt-auto w-full">
                          <button 
                            className="w-full py-2.5 rounded-lg text-white font-bold text-[15px] shadow-sm transition hover:opacity-90 flex items-center justify-center gap-1.5"
                            style={{ backgroundColor: GOLD_COLOR }}
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Data Sections */}
              {SECTIONS.map((section) => (
                <React.Fragment key={section.title}>
                  <tr>
                    <td colSpan={colSpanCount} className="p-0 pt-3">
                      <div 
                        className="flex items-center gap-2 rounded-lg px-4 py-2.5 shadow-sm"
                        style={sectionHeaderStyle}
                      >
                        <span>{section.icon}</span>
                        <span className="font-semibold text-[13px]">{section.title}</span>
                      </div>
                    </td>
                  </tr>
                  
                  {section.rows.map((row) => (
                    <tr key={row.key}>
                      <td className="align-stretch">
                        <div className="flex h-full min-h-[48px] items-center px-4 py-2 rounded-lg border border-slate-100 bg-[#f8f9fb] shadow-sm">
                          <span className="text-[12px] font-medium text-indigo-900/80 leading-tight">
                            {row.label}
                          </span>
                        </div>
                      </td>
                      {insurers.map((company) => {
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        const val = (company as any)[section.key]?.[row.key];
                        return (
                          <td key={company.id} className="align-stretch">
                            <div className="flex h-full min-h-[48px] items-center justify-center px-2 py-2 rounded-lg border border-slate-100 bg-[#f8f9fb] shadow-sm text-center">
                              {renderValue(val)}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="rounded-xl bg-[#6b63e6] p-6 mt-6 flex flex-col lg:flex-row justify-between text-white shadow-sm gap-8">
          <div className="max-w-xl">
            <h3 className="font-bold text-[15px] mb-2">PromiseInvest is the registered trademark of Promise Insurance Services LLC</h3>
            <p className="text-[11px] text-white/80 leading-relaxed mb-6">
              Promise Insurance Services LLC is a licensed Insurance Broking firm – Insurance Authority Broker<br />
              Registration No. 22 under UAE Insurance Law No.6 of 2007
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-medium mr-1">Follow us on</span>
            </div>
          </div>
          
          <div className="min-w-[300px]">
            <h3 className="font-bold text-[15px] mb-4">Get in Touch</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-[11px]">
              <div className="flex gap-2">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                <span>ACICO Business park,<br/>Port Saeed, Dubai</span>
              </div>
              <div className="flex gap-2">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                <span>Al Rumaithi, Building No: 1935 - 9,<br/>Abu- dhabi UAE</span>
              </div>
              <div className="flex gap-2 items-center">
                <Phone size={14} className="shrink-0" />
                <span>04 428 9111</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail size={14} className="shrink-0" />
                <span>info@promiseinsure.com</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
