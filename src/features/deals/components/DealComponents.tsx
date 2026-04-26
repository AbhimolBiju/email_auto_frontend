import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Grid3x3, List, Search } from "lucide-react";
import Stepper from "@/components/ui/Stepper";
import phoneIcon from "../../../assets/phone.svg";
import emailIcon from "../../../assets/email.svg";
import chatbotIcon from "../../../assets/chatbot.svg";
import { Link, useNavigate } from "react-router-dom";
import { STAGES } from "../constants/constant";
import type {
  Card,
  DealsBoardDeal,
  DealsBoardStage,
  DealsProgressPreview,
} from "../types";

interface Step {
  id: number;
  label: string;
  color: string;
}

const LeadSource = ({
  card,
  compact = false,
}: {
  card: Card;
  compact?: boolean;
}) => {
  const isPotentialCustomer = card.category === "Potential Customer";

  const buildProgressPreview = (deal: Card): DealsProgressPreview => ({
    dealId: deal.dealId ?? null,
    leadId: deal.leadId ?? null,
    leadName: deal.description || deal.title || "",
    email: deal.email ?? deal.sourceUrl ?? "",
    phone: deal.phone ?? "",
    updatedAt: deal.modifiedDate ?? "",
    stageLabel: deal.stageLabel ?? deal.category ?? "",
    productType: deal.productType,
    source: deal.source,
    responsibleName: deal.responsiblePerson?.name,
  });

  const buildProgressTarget = (deal: Card) => {
    if (deal.dealId == null) return null;
    const search = new URLSearchParams();
    if (deal.leadId != null) search.set("leadId", String(deal.leadId));
    if (deal.productType) search.set("productType", deal.productType);
    return {
      pathname: `/deals-progress/${deal.dealId}`,
      search: search.toString() ? `?${search.toString()}` : "",
    };
  };

  if (compact) {
    return (
      <div className="w-full h-full p-2 ">
        <div
          className={`bg-white rounded-3xl border border-slate-200 ${compact ? "h-[220px]" : "h-[260px]"} flex flex-col justify-between p-4`}
        >
          <div>
            <div
              className={`${card.colorClass} text-white text-sm font-semibold flex items-center h-9 px-4 transition-colors duration-300`}
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)",
                borderRadius: "8px 0 0 8px",
              }}
            >
              {card.category} ({card.count})
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <span
              className={`${compact ? "text-4xl" : "text-5xl"} font-semibold text-slate-900`}
            >
              {card.value}
            </span>
          </div>

          {isPotentialCustomer ? (
            <Link
              className={`w-full ${compact ? "py-2" : "py-2.5"} rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition`}
              to={"deal-form"}
            >
              + Quick Deal
            </Link>
          ) : "+"}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-2">
      <div className="bg-slate-50 rounded-xl shadow-sm border border-gray-200 p-3 h-full flex flex-col">
        <div
          className={`${card.colorClass} text-white h-10 px-4 text-sm flex items-center font-bold mb-4 transition-colors duration-300`}
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)",
            borderRadius: "8px 0 0 8px",
          }}
        >
          {card.category} ({card.count})
        </div>

        <h2 className="text-center font-light text-gray-600 text-3xl mb-2">
          {card.value}
        </h2>

        {isPotentialCustomer ? (
          <Link
            className="w-full px-4 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
            to={"/deal-form"}
          >
            + Quick Deal
          </Link>
        ) : "+"}
        <div className="w-full h-px bg-gray-300 my-2" />

        {/* Show deal previews only when API has deals for this stage */}
        {(card.items?.length ?? 0) > 0 ? (
          <div className="space-y-5 overflow-y-auto pr-1">
            {card.items?.map((deal) => {
              const progressTarget = buildProgressTarget(deal);
              if (!progressTarget) return null;
              return (
                <Link
                  key={deal.id}
                  className="block"
                  to={progressTarget}
                  state={{ preview: buildProgressPreview(deal) }}
                >
                  <div
                    className="bg-white rounded-xl shadow-md border-l-4 p-4 relative flex-1 overflow-hidden"
                    style={{
                      borderLeftColor:
                        deal.colorClass.match(/#[0-9A-Fa-f]{6}/)?.[0] ||
                        "#FF0000",
                    }}
                  >
                    <div className="absolute top-3 right-3 bg-gray-200 text-gray-500 text-xs px-2 py-0.5 rounded-full">
                      {deal.dealId ?? deal.id}
                    </div>

                    <div className="absolute top-12 right-3 flex flex-col gap-2">
                      <button className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-indigo-100 transition">
                        <img src={phoneIcon} alt="Phone" className="w-4 h-4" />
                      </button>
                      <button className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-indigo-100 transition">
                        <img src={emailIcon} alt="Email" className="w-4 h-4" />
                      </button>
                      <button className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-indigo-100 transition">
                        <img src={chatbotIcon} alt="Chat" className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-indigo-800 font-bold text-sm leading-tight mb-2 line-clamp-2">
                      {deal.title}
                    </h3>

                    <div className="space-y-3 text-xs text-slate-700">
                      <div>
                        <p className="text-gray-400">Customer</p>
                        <p className="font-semibold text-gray-800 truncate">
                          {deal.description || "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">ID</p>
                        <p className="font-semibold text-gray-800">
                          {deal.dealId ?? "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Responsible Person</p>
                        <div className="flex items-center gap-2 mt-1">
                          <img
                            src={
                              deal.responsiblePerson?.avatar ??
                              "https://i.pravatar.cc/40"
                            }
                            alt="avatar"
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-indigo-600 font-bold truncate">
                            {deal.responsiblePerson?.name || "-"}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-400">Source</p>
                        <p className="font-semibold text-gray-800 truncate">
                          {deal.source || "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Modified on</p>
                        <p className="font-semibold text-gray-800 truncate">
                          {deal.modifiedDate || "-"}
                        </p>
                      </div>
                      <div className="pt-2 text-gray-400 font-bold cursor-pointer hover:text-gray-600">
                        + Activity
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const StageDealRow = ({ deal }: { deal: Card }) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-4 py-2.5 align-top">
      <div className="text-sm font-semibold text-slate-900 leading-tight">
        {deal.title}
      </div>
      <div className="mt-1 text-[11px] text-slate-500">{deal.sourceUrl}</div>
    </td>
    <td className="px-4 py-2.5 align-top">
      <span className="text-sm font-semibold text-slate-800">{deal.value}</span>
    </td>
    <td className="px-4 py-2.5 align-top">
      <div className="text-sm font-semibold text-slate-900">Binoy</div>
      <div className="text-[11px] text-slate-500">yesterday, 2:33 pm</div>
    </td>
    <td className="px-4 py-2.5 align-top">
      <div className="flex items-center gap-2">
        <img
          src={deal.responsiblePerson?.avatar ?? "https://i.pravatar.cc/40"}
          alt={deal.responsiblePerson?.name ?? "Responsible person"}
          className="w-6 h-6 rounded-full"
        />
        <span className="text-sm font-semibold text-indigo-600">
          {deal.responsiblePerson?.name ?? "-"}
        </span>
      </div>
    </td>
    <td className="px-4 py-2.5 align-top">
      <span className="text-sm text-slate-600">{deal.source}</span>
    </td>
    <td className="px-4 py-2.5 align-top">
      <span className="text-sm text-slate-600">{deal.modifiedDate}</span>
    </td>
    <td className="px-4 py-2.5 align-top">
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

function colorClassForStage(label: string): string {
  if (label === "Potential Customer") return "bg-[#AE2600]";
  if (label === "Awaiting Additional Documents") return "bg-[#C82F04]";
  if (label === "Quotation") return "bg-[#E53900]";
  if (label === "Follow up") return "bg-[#F85700]";
  if (label === "High Value Leads") return "bg-[#F87400]";
  if (label === "Hot/Responded") return "bg-[#F8A900]";
  if (label === "Documentation Request") return "bg-[#C9A700]";
  if (label === "Insurer Submission") return "bg-[#A1B600]";
  if (label === "Pending with Insurer") return "bg-[#5FB502]";
  if (label === "Payment Collection") return "bg-[#049F5E]";
  if (label === "Payment Pending") return "bg-[#09B7B4]";
  if (label === "Payment Done") return "bg-[#0160C5]";
  if (label === "Policy Issuance") return "bg-[#58069C]";
  if (label === "Billing") return "bg-[#58069C]";
  if (label === "Lost Cases & Future Prospects") return "bg-[#58069C]";
  return "bg-gray-500";
}

function dealToCard(stage: Card, deal: DealsBoardDeal): Card {
  const lead = deal.lead_details ?? deal.lead;
  const responsible = lead?.responsible;
  return {
    ...stage,
    id: deal.deal_id,
    dealId: deal.deal_id,
    leadId: lead?.id ?? null,
    title: lead?.name || stage.category || "",
    description: lead?.name || "",
    sourceUrl: lead?.email ?? "",
    email: lead?.email ?? "",
    phone: lead?.phone_number ?? lead?.mobile_number ?? "",
    value: stage.value,
    source: lead?.status ?? "",
    modifiedDate: lead?.updated_at ?? "",
    productType: deal.product_type ?? lead?.product_type ?? undefined,
    stageLabel: stage.category,
    responsiblePerson: {
      name: responsible?.name ?? "",
      avatar: "https://i.pravatar.cc/40",
    },
  };
}

function mapBoardToCards(boardStages?: DealsBoardStage[]): Card[] {
  if (!boardStages?.length) {
    return STAGES.map((category, i) => ({
      id: 83700 + i,
      title: "",
      description: "",
      category,
      value: "0",
      colorClass: colorClassForStage(category),
      count: 0,
      responsiblePerson: { name: "", avatar: "https://i.pravatar.cc/40" },
      source: "",
      sourceUrl: "",
      modifiedDate: "",
    }));
  }

  // Keep UI order consistent with the existing Stepper labels
  const byLabel = new Map(boardStages.map((s) => [s.label, s]));

  return STAGES.map((label, idx) => {
    const stage = byLabel.get(label);
    const baseCard: Card = {
      id: stage?.stage_id ?? 83700 + idx,
      title: stage?.deals?.[0]?.lead?.name ?? "",
      description: stage?.deals?.[0]?.lead?.name ?? "",
      category: label,
      value: String(stage?.deal_count ?? 0),
      colorClass: colorClassForStage(label),
      count: stage?.deal_count ?? 0,
      responsiblePerson: { name: "", avatar: "https://i.pravatar.cc/40" },
      source: stage?.deals?.[0]?.lead?.status ?? "",
      sourceUrl: stage?.deals?.[0]?.lead?.email ?? "",
      modifiedDate: stage?.deals?.[0]?.lead?.updated_at ?? "",
      email: stage?.deals?.[0]?.lead?.email ?? "",
      phone: stage?.deals?.[0]?.lead?.mobile_number ?? "",
      dealId: stage?.deals?.[0]?.deal_id ?? null,
      leadId: stage?.deals?.[0]?.lead?.id ?? null,
      productType: stage?.deals?.[0]?.lead?.product_type ?? undefined,
      stageLabel: label,
    };
    return {
      ...baseCard,
      items: (stage?.deals ?? []).map((deal) => dealToCard(baseCard, deal)),
    };
  });
}

const DealComponents = ({
  boardStages,
}: {
  boardStages?: DealsBoardStage[];
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [expandedDealId, setExpandedDealId] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();
  const stageCards = useMemo(() => mapBoardToCards(boardStages), [boardStages]);

  const itemsToShow = viewMode === "list" ? 3 : 5;
  const step = viewMode === "list" ? 3 : 1;
  const maxIndex = Math.max(0, stageCards.length - itemsToShow);

  useEffect(() => {
    if (
      selectedStageIndex < currentIndex ||
      selectedStageIndex >= currentIndex + itemsToShow
    ) {
      setSelectedStageIndex(currentIndex);
    }
  }, [currentIndex, itemsToShow, selectedStageIndex]);

  const visibleStageCards = stageCards.slice(
    currentIndex,
    currentIndex + itemsToShow,
  );
  // selectedStage reserved for future details view
  // const selectedStage = stageCards[selectedStageIndex] ?? stageCards[0];

  const getStageDeals = (stage: Card, expanded: boolean) =>
    (stage.items ?? [])
      .slice(0, expanded ? 50 : 5);

  const getFilteredDeals = (stage: Card, expanded: boolean) =>
    getStageDeals(stage, expanded).filter((deal) =>
      [deal.title, deal.description, deal.sourceUrl, deal.source, deal.category]
        .join(" ")
        .toLowerCase()
        .includes(searchValue.toLowerCase()),
    );

  const next = () => {
    const nextIndex = Math.min(currentIndex + step, maxIndex);
    setCurrentIndex(nextIndex);
    if (viewMode === "list") {
      setSelectedStageIndex(nextIndex);
    }
  };

  const prev = () => {
    const nextIndex = Math.max(currentIndex - step, 0);
    setCurrentIndex(nextIndex);
    if (viewMode === "list") {
      setSelectedStageIndex(nextIndex);
    }
  };

  const onStageSelect = (index: number) => {
    setSelectedStageIndex(index);
    setExpandedDealId(null);
  };

  const toggleExpanded = (stageId: number) => {
    if (expandedDealId === stageId) {
      setExpandedDealId(null);
      return;
    }
    setExpandedDealId(stageId);
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/home"); // fallback route
    }
  };

  return (
    <>
      <div className="bg-[#F0F2F5] font-sans">
        <div className="max-w-400 mx-auto px-4 md:px-8 py-4">
          <div className="space-y-6">
            <section className="py-6 rounded-2xl bg-white shadow-sm border border-gray-100">
              <div className="flex pl-10 pt-1 items-center">
                <div
                  onClick={handleBack}
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                    <ChevronLeft size={20} className="text-[#5D5FEF]" />
                  </div>
                  <span className="text-[#5D5FEF] text-sm font-bold">Back</span>
                </div>
              </div>
              <Stepper
                steps={dealSteps}
                currentStep={selectedStageIndex + 1}
                onStepClick={(step) => {
                  const nextIndex = Math.min(step - 1, maxIndex);
                  setSelectedStageIndex(step - 1);
                  setCurrentIndex(nextIndex);
                }}
              />
            </section>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-indigo-600 font-semibold underline underline-offset-4 decoration-indigo-500">
                    Deals
                  </span>
                </div>

                <div className="flex flex-1 flex-col items-center gap-4 sm:flex-row sm:justify-center sm:items-center">
                  <div className="flex items-center gap-3 w-full max-w-xl rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                    <Search className="w-5 h-5 text-gray-400" />
                    <input
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      className="w-full border-none outline-none text-sm text-slate-700 bg-transparent"
                      placeholder="Search"
                    />
                  </div>

                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={prev}
                      disabled={currentIndex === 0}
                      className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white shadow-sm hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <button
                      onClick={next}
                      disabled={currentIndex >= maxIndex}
                      className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white shadow-sm hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <ChevronRight className="w-5 h-5 text-slate-600" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 justify-end">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`flex items-center justify-center w-10 h-10 rounded-xl border transition ${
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
                    className={`flex items-center justify-center w-10 h-10 rounded-xl border transition ${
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

              {viewMode === "grid" ? (
                <>
                  <div className="w-full overflow-x-auto mb-6 pb-3 no-scrollbar">
                    <div
                      className="inline-flex gap-2 transition-transform duration-500 ease-in-out"
                      style={{
                        minWidth: `${itemsToShow * (320 + 8) - 8}px`,
                        transform: `translateX(-${currentIndex * (320 + 8)}px)`,
                      }}
                    >
                      {stageCards.map((card) => (
                        <div
                          key={card.id}
                          className="shrink-0"
                          style={{ width: `320px` }}
                        >
                          <LeadSource card={card} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center mt-2 mb-2 text-xs text-gray-600">
                    Showing
                    {Math.min(
                      itemsToShow,
                      stageCards.length - currentIndex,
                    )} of {stageCards.length} deals (starting at{" "}
                    {currentIndex + 1})
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  {visibleStageCards.map((card: Card, idx: number) => {
                    const absoluteIndex = currentIndex + idx;
                    const isSelected = absoluteIndex === selectedStageIndex;
                    const showExpanded = expandedDealId === card.id;
                    const stageDeals = getFilteredDeals(card, showExpanded);

                    return (
                      <div
                        key={card.id}
                        className="min-h-[260px] grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]"
                      >
                        <div
                          className={`h-[260px] rounded-3xl border bg-white shadow-sm overflow-hidden transition ${
                            isSelected ? "border-indigo-400" : "border-gray-100"
                          }`}
                          onClick={() => onStageSelect(absoluteIndex)}
                        >
                          <LeadSource card={card} compact />
                        </div>

                        <div className="border border-gray-100 bg-white shadow-sm overflow-hidden min-h-[260px]">
                          <div className="flex flex-col">
                            <div className="overflow-x-auto">
                              <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-[#2C2F66] text-white">
                                  <tr>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Source
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Max Premium
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Customer
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Responsible
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Source
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      Modified on
                                    </th>
                                    <th className="px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em]">
                                      &nbsp;
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                  {stageDeals.map((deal) => (
                                    <StageDealRow key={deal.id} deal={deal} />
                                  ))}
                                </tbody>
                              </table>
                            </div>

                            <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 text-center">
                              <a
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  toggleExpanded(card.id);
                                }}
                                className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
                              >
                                {showExpanded ? "Load less" : "Load More"}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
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
