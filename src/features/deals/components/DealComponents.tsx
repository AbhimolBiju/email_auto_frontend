import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Stepper from "@/components/ui/Stepper";
import phoneIcon from "../../../assets/phone.svg";
import emailIcon from "../../../assets/email.svg";
import chatbotIcon from "../../../assets/chatbot.svg";

// --- Local Type Definitions ---
interface Card {
  id: number;
  title: string;
  description: string;
  category: string;
  value: string;
  colorClass: string; // Change this to any Tailwind color class (e.g., "bg-emerald-500", "bg-rose-600")
  count: number;
  responsiblePerson: {
    name: string;
    avatar: string;
  };
  source: string;
  modifiedDate: string;
}

interface Step {
  id: number;
  label: string;
  color: string;
}

// --- Components ---

const LeadSource = ({ card }: { card: Card }) => {
  return (
    <div className="w-full h-full p-2">
      <div className="bg-slate-50 rounded-xl shadow-sm border border-gray-200 p-3 h-full flex flex-col">
        {/* Header Ribbon - Controlled by colorClass */}
        <div
          className={`${card.colorClass} text-white h-[40px] px-4 flex items-center text-sm font-bold mb-4 transition-colors duration-300`}
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)",
            borderRadius: "8px 0 0 8px",
          }}
        >
          {card.category} ({card.count})
        </div>

        <h2 className="text-center text-3xl font-light text-gray-600 mb-2 truncate">
          {card.value}
        </h2>

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium mb-4 hover:bg-indigo-700 transition">
          + Quick Deal
        </button>

        {/* Inner Content Card */}
        <div
          className="bg-white rounded-xl shadow-md border-l-4 p-4 relative flex-1 overflow-y-auto no-scrollbar"
          style={{
            borderLeftColor:
              card.colorClass.match(/#[0-9A-Fa-f]{6}/)?.[0] || "#FF0000",
          }}
        >
          <div className="absolute top-3 right-3 bg-gray-200 text-gray-500 text-xs px-2 py-0.5 rounded-full">
            0
          </div>

          {/* Action Icons Stack */}
          <div className="absolute top-12 right-3 flex flex-col gap-2">
            {/* Phone Icon */}
            <button className="flex items-center justify-center w-7 h-7 rounded-full  hover:bg-indigo-100 transition">
              <img src={phoneIcon} alt="Phone" className="w-4 h-4" />
            </button>

            {/* Email Icon */}
            <button className="flex items-center justify-center w-7 h-7 rounded-full  hover:bg-indigo-100 transition">
              <img src={emailIcon} alt="Email" className="w-4 h-4" />
            </button>

            {/* Chat Icon */}
            <button className="flex items-center justify-center w-7 h-7 rounded-full  hover:bg-indigo-100 transition">
              <img src={chatbotIcon} alt="Chat" className="w-4 h-4" />
            </button>

            {/* More Icon */}
            {/* <button className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-indigo-100 transition">
              <svg
                className="w-4 h-4 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button> */}
          </div>

          <h3 className="text-indigo-800 font-bold text-sm leading-tight mb-2 line-clamp-2">
            {card.title}
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <p className="text-gray-400">Customer</p>
              <p className="font-semibold text-gray-800 truncate">Binoy</p>
              <p className="text-gray-400 italic">yesterday, 2:33 pm</p>
            </div>

            <div>
              <p className="text-gray-400">ID</p>
              <p className="font-semibold text-gray-800">{card.id}</p>
            </div>

            <div>
              <p className="text-gray-400">Responsible Person</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={card.responsiblePerson?.avatar}
                  alt="avatar"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-indigo-600 font-bold truncate">
                  {card.responsiblePerson?.name}
                </span>
              </div>
            </div>

            <div>
              <p className="text-gray-400">Source</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.source}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Modified on</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.modifiedDate}
              </p>
            </div>

            <div className="pt-2 text-gray-400 font-bold cursor-pointer hover:text-gray-600">
              + Activity
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Logic ---

const STAGES = [
  "Potential Customer",
  "Awaiting Additional Documents",
  "Quotation",
  "Follow up",
  "High Value Leads",
  "Hot/Responded",
  "Documentation Request",
  "Insurer Submission",
  "Pending with Insurer",
  "Payment Collection",
  "Payment Pending",
  "Payment Done",
  "Policy Issuance",
  "Billing",
  "Lost Cases & Future Prospects",
];

const dealSteps: Step[] = [
  { id: 1, label: "Potential Customer", color: "#AE2600" },
  { id: 2, label: "Awaiting Additional Documents", color: "#C82F04" },
  { id: 3, label: "Quotation", color: "#E53900" },
  { id: 4, label: "Follow up", color: "#F85700" },
  { id: 5, label: "High Value Leads", color: "#F87400" },
  { id: 6, label: "Hot/Responded", color: "#F8A900" },
  { id: 7, label: "Documentation Request", color: "#C9A700" },
  { id: 8, label: "Insurer Submission", color: "#A1B600" },
  { id: 9, label: "Pending with Insurer", color: "#5FB502" },
  { id: 10, label: "Payment Collection", color: "#049F5E" },
  { id: 11, label: "Payment Pending", color: "#09B7B4" },
  { id: 12, label: "Payment Done", color: "#0160C5" },
  { id: 13, label: "Policy Issuance", color: "#58069C" },
  { id: 14, label: "Billing", color: "#58069C" },
  { id: 15, label: "Lost Cases & Future Prospects", color: "#58069C" },
];

const MOCK_DATA: Card[] = STAGES.map((category, i) => {
  // MANUAL COLOR MAPPING:
  // You can set these to any Tailwind color class (e.g. "bg-blue-600") or a Custom Hex (e.g. "bg-[#FF5733]")
  let colorClass = "bg-gray-500"; // default fallback

  if (category === "Potential Customer") colorClass = "bg-[#AE2600]";
  if (category === "Awaiting Additional Documents") colorClass = "bg-[#C82F04]";
  if (category === "Quotation") colorClass = "bg-[#E53900]";
  if (category === "Follow up") colorClass = "bg-[#F85700]";
  if (category === "High Value Leads") colorClass = "bg-[#F87400]";
  if (category === "Hot/Responded") colorClass = "bg-[#F8A900]";
  if (category === "Documentation Request") colorClass = "bg-[#C9A700]";
  if (category === "Insurer Submission") colorClass = "bg-[#A1B600]";
  if (category === "Pending with Insurer") colorClass = "bg-[#5FB502]";
  if (category === "Payment Collection") colorClass = "bg-[#049F5E]";
  if (category === "Payment Pending") colorClass = "bg-[#09B7B4]";
  if (category === "Payment Done") colorClass = "bg-[#0160C5]";
  if (category === "Policy Issuance") colorClass = "bg-[#58069C]";
  if (category === "Billing") colorClass = "bg-[#58069C]";
  if (category === "Lost Cases & Future Prospects") colorClass = "bg-[#58069C]";

  return {
    id: 83700 + i,
    title: `Website Enquiry "Form ${i + 1}"`,
    description: `Description for form ${i + 1}`,
    category: category,
    value: Math.floor(Math.random() * 200000).toString(),
    colorClass: colorClass, // This is applied to the ribbon
    count: 49,
    responsiblePerson: {
      name: "Jibin Joseph",
      avatar: "https://i.pravatar.cc/40",
    },
    source: "Website Enquiry New",
    modifiedDate: "01/03/2026 10:30:57 am",
  };
});

const BREADCRUMBS = [
  { label: "Home", href: "#" },
  { label: "Dashboard", href: "#" },
  { label: "Deals", href: "#" },
];

const DealComponents = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const itemsToShow = 5;
  const cardWidth = 320;

  const next = () => {
    if (currentIndex < MOCK_DATA.length - itemsToShow) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] p-6 font-sans">
      <div className="max-w-[1600px] mx-auto space-y-4">
        {/* 1. Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-2">
          {BREADCRUMBS.map((item, idx) => (
            <React.Fragment key={idx}>
              <a
                href={item.href || "#"}
                className={`${item.href ? "hover:text-[#5D5FEF] transition-colors" : "text-gray-400 cursor-default"}`}
              >
                {item.label}
              </a>
              {idx < BREADCRUMBS.length - 1 && (
                <span className="text-gray-300">/</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* 2. Stepper Section */}
        <section className="py-4 mt-2 rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="flex pl-10 pt-2 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                <ChevronLeft size={20} className="text-[#5D5FEF]" />
              </div>
              <span className="text-[#5D5FEF] text-sm font-bold">Back</span>
            </div>
          </div>
          <Stepper
            steps={dealSteps}
            currentStep={currentStep}
            onStepClick={setCurrentStep}
          />
        </section>

        {/* 3. Navigation Controls for Cards */}
        <div className="flex justify-center items-center gap-4 py-2">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="flex flex-col items-center p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-40 hover:bg-indigo-50 transition"
          >
            <ChevronLeft className="w-5 h-5 text-indigo-600" />
          </button>

          <button
            onClick={next}
            disabled={currentIndex >= MOCK_DATA.length - itemsToShow}
            className="flex flex-col items-center p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-40 hover:bg-indigo-50 transition"
          >
            <ChevronRight className="w-5 h-5 text-indigo-600" />
          </button>
        </div>

        {/* 4. Carousel Container */}
        <div className="w-full overflow-x-auto mb-4 pb-2 no-scrollbar">
          <div
            className="inline-flex gap-2 transition-transform duration-500 ease-in-out"
            style={{
              minWidth: `${itemsToShow * cardWidth + 40}px`,
              transform: `translateX(-${currentIndex * cardWidth}px)`,
            }}
          >
            {MOCK_DATA.map((card) => (
              <div
                key={card.id}
                className="shrink-0"
                style={{ width: `${cardWidth}px` }}
              >
                <LeadSource card={card} />
              </div>
            ))}
          </div>
        </div>

        {/* Paging Info */}
        <div className="text-center mt-3 text-xs text-gray-600">
          Showing {Math.min(itemsToShow, MOCK_DATA.length - currentIndex)} of{" "}
          {MOCK_DATA.length} deals (starting at {currentIndex + 1})
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
};

export default DealComponents;
