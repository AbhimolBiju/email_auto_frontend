import { useState } from "react";
import { ChevronLeft, ChevronRight, Grid3x3, List, Search } from "lucide-react";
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
  colorClass: string;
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
          className={`${card.colorClass} text-white h-10 px-4 flex items-center text-sm font-bold mb-4 transition-colors duration-300`}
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

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
          + Quick Deal
        </button>

        <div className="w-full h-px bg-gray-300 my-3"></div>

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

// List View Component
const ListViewRow = ({ card }: { card: Card }) => {
  // Extract hex color from colorClass
  const getColorFromClass = (colorClass: string) => {
    const match = colorClass.match(/#[0-9A-Fa-f]{6}/);
    return match ? match[0] : "#5D5FEF";
  };

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      {/* Color Indicator & Category */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: getColorFromClass(card.colorClass) }}
          ></div>
          <span className="text-sm font-medium text-gray-700">
            {card.category}
          </span>
        </div>
      </td>

      {/* ID */}
      <td className="px-6 py-4">
        <span className="text-sm font-semibold text-gray-800">{card.id}</span>
      </td>

      {/* Title */}
      <td className="px-6 py-4">
        <span className="text-sm font-medium text-indigo-700 line-clamp-1">
          {card.title}
        </span>
      </td>

      {/* Value */}
      <td className="px-6 py-4">
        <span className="text-sm font-bold text-gray-700">{card.value}</span>
      </td>

      {/* Responsible Person */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <img
            src={card.responsiblePerson?.avatar}
            alt="avatar"
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm font-medium text-indigo-600">
            {card.responsiblePerson?.name}
          </span>
        </div>
      </td>

      {/* Source */}
      <td className="px-6 py-4">
        <span className="text-sm text-gray-600 line-clamp-1">
          {card.source}
        </span>
      </td>

      {/* Modified Date */}
      <td className="px-6 py-4">
        <span className="text-sm text-gray-600">{card.modifiedDate}</span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <div className="flex gap-2">
          <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-indigo-100 transition">
            <img src={phoneIcon} alt="Phone" className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-indigo-100 transition">
            <img src={emailIcon} alt="Email" className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-indigo-100 transition">
            <img src={chatbotIcon} alt="Chat" className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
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

const DealComponents = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const itemsToShow = 5;
  const cardWidth = 320;
  const cardGap = 8; // gap-2 in Tailwind = 0.5rem = 8px

  const next = () => {
    if (currentIndex < MOCK_DATA.length - itemsToShow + 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <>
      <div className="bg-[#F0F2F5] font-sans">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-4">
          <div className="space-y-6">
            {/* Stepper Section */}
            <section className="py-6 rounded-2xl bg-white shadow-sm border border-gray-100">
              <div className="flex pl-10 pt-1 items-center">
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                    <ChevronLeft size={20} className="text-[#5D5FEF]" />
                  </div>
                  <span className="text-[#5D5FEF] text-sm font-bold">
                    &lt;&lt; prev
                  </span>
                </div>
              </div>
              <Stepper
                steps={dealSteps}
                currentStep={currentStep}
                onStepClick={setCurrentStep}
              />
            </section>

            {/* Deals Section with Cards */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              {/* Deals Header Tab */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <h2 className="text-sm font-bold text-indigo-600">Deals</h2>
              </div>

              {/* Controls Row */}
              <div className="flex justify-between items-center mb-6 gap-4">
                {viewMode === "grid" && (
                  <>
                    {/* Navigation and Search */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prev}
                        disabled={currentIndex === 0}
                        className="flex items-center justify-center p-2 rounded-full border border-indigo-200 bg-white hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                      >
                        <ChevronLeft className="w-5 h-5 text-indigo-600" />
                      </button>

                      <button
                        onClick={next}
                        disabled={
                          currentIndex >= MOCK_DATA.length - itemsToShow + 1
                        }
                        className="flex items-center justify-center p-2 rounded-full border border-indigo-200 bg-white hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                      >
                        <ChevronRight className="w-5 h-5 text-indigo-600" />
                      </button>
                    </div>

                    {/* Search Input */}
                    <div className="flex-1 max-w-xs">
                      <input
                        type="text"
                        placeholder="Search"
                        className="w-full px-4 py-2 rounded-full border border-gray-200 bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="font-medium">&lt;&lt; prev</span>
                      <div className="flex gap-1">
                        <button className="w-6 h-6 rounded-full border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-xs">
                          ‹
                        </button>
                        <button className="w-6 h-6 rounded-full border border-indigo-600 bg-indigo-600 text-white flex items-center justify-center text-xs font-semibold">
                          1
                        </button>
                        <button className="w-6 h-6 rounded-full border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-xs">
                          ›
                        </button>
                      </div>
                      <span className="font-medium">next &gt;&gt;</span>
                    </div>
                  </>
                )}

                {/* View Mode Buttons */}
                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`flex items-center justify-center p-2 rounded-lg border transition ${
                      viewMode === "grid"
                        ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                        : "border-gray-200 bg-white text-gray-500 hover:border-indigo-300"
                    }`}
                    title="Grid View"
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`flex items-center justify-center p-2 rounded-lg border transition ${
                      viewMode === "list"
                        ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                        : "border-gray-200 bg-white text-gray-500 hover:border-indigo-300"
                    }`}
                    title="List View"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Carousel Container or List View */}
              {viewMode === "grid" ? (
                <>
                  <div className="w-full overflow-x-auto mb-6 pb-3 no-scrollbar">
                    <div
                      className="inline-flex gap-2 transition-transform duration-500 ease-in-out"
                      style={{
                        minWidth: `${itemsToShow * (cardWidth + cardGap) - cardGap}px`,
                        transform: `translateX(-${
                          currentIndex * (cardWidth + cardGap)
                        }px)`,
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
                  <div className="text-center mt-2 mb-2 text-xs text-gray-600">
                    Showing{" "}
                    {Math.min(itemsToShow, MOCK_DATA.length - currentIndex)} of{" "}
                    {MOCK_DATA.length} deals (starting at {currentIndex + 1})
                  </div>
                </>
              ) : (
                <>
                  {/* List View Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Category
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            ID
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Title
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Value
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Responsible Person
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Source
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Modified Date
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {MOCK_DATA.map((card) => (
                          <ListViewRow key={card.id} card={card} />
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Table Footer */}
                  <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 text-xs text-gray-600 font-medium">
                    Showing {MOCK_DATA.length} deals
                  </div>
                </>
              )}
            </section>
          </div>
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
    </>
  );
};

export default DealComponents;
