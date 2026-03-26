import { Info } from "lucide-react";
import DataRow from "./DataRow";

const LeadInfoCard = () => (
  <div className="bg-white max-h-9/12 scroll-auto rounded-2xl shadow-sm border border-gray-100 p-8 overflow-auto ">
    <div className="flex items-start justify-between mb-8">
      <h2 className="text-[18px] font-bold text-gray-800 flex items-center gap-2">
        Lead Information{" "}
        <Info size={16} className="text-gray-400 cursor-help" />
      </h2>
      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            Stage
          </span>
          <div className="w-28 h-0.75 bg-gray-100 rounded-full relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 bg-gray-400 w-1/4 rounded-full" />
            <div className="absolute left-1/4 -top-1 w-2 h-2 bg-gray-600 rounded-full" />
          </div>
        </div>
        <span className="text-[11px] font-bold text-gray-800">New Lead</span>
      </div>
    </div>

    <div className="bg-[#1E1B4B] text-white text-[10px] font-bold px-3 py-1.5 rounded-md inline-block mb-6 tracking-wide">
      Lead No: 175934
    </div>

    <div className="grid grid-cols-2 gap-x-12 gap-y-5">
      <DataRow label="Name" value="Saud Ismail" fullWidth />
      <div className="col-span-1 space-y-1">
        <DataRow label="Phone" value="+971 52 411 8600" highlight />
        <DataRow label="" value="+971 52 411 8600" highlight />
      </div>
      <DataRow label="Whatsapp Number" value="field is empty" />
      <DataRow label="Email" value="saudismail89@gmail.com" fullWidth />
      <DataRow label="Car Year" value="field is empty" />
      <DataRow label="Car Model" value="field is empty" />
      <DataRow label="Age" value="field is empty" />
      <DataRow label="Emirates CID" value="field is empty" />
      <DataRow label="Gender" value="Male" />
      <DataRow label="UAE Resident" value="Yes" />
      <DataRow label="Lead Name" value="Quick Enquiry Form" fullWidth />
      <DataRow label="Emirates CID" value="field is empty" />
      <DataRow label="Visa Status" value="Employment" />
      <DataRow label="Emirates of Visa" value="Dubai" />
      <DataRow label="Need Car Insurance?" value="Yes" />
      <DataRow label="Plate No." value="field is empty" />
      <DataRow label="Salary Scale" value="> 4000 AED" />
      <DataRow label="Available to Everyone?" value="Yes" />
    </div>
  </div>
);

export default LeadInfoCard;
