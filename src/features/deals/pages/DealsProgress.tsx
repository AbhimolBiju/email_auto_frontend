import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft } from "lucide-react";
import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import Stepper from "@/components/ui/Stepper";
import DealProgressInfoCard from "../components/DealProgressInfoCard";
import DealActivityTimeline from "../components/DealActivityTimeline";
import { cn } from "@/lib/utils";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { dealsApi } from "../api/dealsApi";
import { useLead } from "@/features/leads/hooks/useLeads";
import type {
  DealsProgressPreview,
  DealsProgressViewModel,
} from "../types";

interface Step {
  id: number;
  label: string;
  color: string;
}

const DealsProgress: React.FC = () => {
  const navigate = useNavigate();
  const { dealId } = useParams<{ dealId: string }>();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const preview =
    (location.state as { preview?: DealsProgressPreview } | null)?.preview ??
    null;
  const [activeGlobalTab, setActiveGlobalTab] = useState("General");

  const dealSteps: Step[] = useMemo(
    () => [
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
    ],
    [],
  );

  const dealDetailQuery = useQuery({
    queryKey: ["deals", "detail", dealId],
    queryFn: () => dealsApi.getDetail(dealId ?? ""),
    enabled: !!dealId,
    staleTime: 1000 * 60 * 2,
  });

  const resolvedLeadId =
    searchParams.get("leadId") ??
    (preview?.leadId != null ? String(preview.leadId) : "") ??
    "";
  const { data: lead, isLoading: leadLoading, isError: leadError } =
    useLead(resolvedLeadId);

  const initialStageLabel =
    dealDetailQuery.data?.stageLabel ||
    preview?.stageLabel ||
    "Potential Customer";
  const initialStep = Math.max(
    1,
    dealSteps.findIndex((step) => step.label === initialStageLabel) + 1,
  );
  const [currentActiveStep, setCurrentActiveStep] = useState(initialStep);

  useEffect(() => {
    setCurrentActiveStep(initialStep);
  }, [initialStep]);

  const viewModel: DealsProgressViewModel = useMemo(
    () => ({
      dealId:
        dealDetailQuery.data?.dealId ??
        (dealId ? Number(dealId) : null) ??
        preview?.dealId ??
        null,
      leadId:
        lead?.id != null
          ? Number(lead.id)
          : dealDetailQuery.data?.leadId ?? preview?.leadId ?? null,
      leadName:
        lead?.name ||
        dealDetailQuery.data?.leadName ||
        preview?.leadName ||
        "Deal",
      email:
        lead?.email || dealDetailQuery.data?.email || preview?.email || "",
      phone:
        lead?.mobile || dealDetailQuery.data?.phone || preview?.phone || "",
      productType:
        lead?.product_type ||
        dealDetailQuery.data?.productType ||
        searchParams.get("productType") ||
        preview?.productType ||
        "",
      deliveryChannel:
        lead?.delivery_channel || dealDetailQuery.data?.deliveryChannel || "",
      stageLabel:
        dealSteps.find((step) => step.id === currentActiveStep)?.label ||
        dealDetailQuery.data?.stageLabel ||
        preview?.stageLabel ||
        "Potential Customer",
      source:
        dealDetailQuery.data?.source || preview?.source || lead?.stage || "",
      status:
        dealDetailQuery.data?.status || preview?.status || lead?.stage || "",
      responsibleName:
        dealDetailQuery.data?.responsibleName || lead?.responsible || "",
      createdAt: dealDetailQuery.data?.createdAt || lead?.created_at || "",
      updatedAt:
        dealDetailQuery.data?.updatedAt ||
        lead?.modified_at ||
        preview?.updatedAt ||
        "",
      detailFields: dealDetailQuery.data?.detailFields ?? {},
      documents: dealDetailQuery.data?.documents ?? [],
    }),
    [
      currentActiveStep,
      dealDetailQuery.data,
      dealId,
      lead,
      preview,
      searchParams,
      dealSteps,
    ],
  );

  const isLoading =
    !preview && (dealDetailQuery.isLoading || (resolvedLeadId !== "" && leadLoading));

  const isError = !preview && dealDetailQuery.isError && leadError;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#F0F2F5]">
        <div className="w-8 h-8 rounded-full border-2 border-[#5D5FEF] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F0F2F5] gap-4">
        <p className="text-red-400 font-semibold text-sm">
          Failed to load deal details.
        </p>
        <button
          onClick={() => navigate("/deals")}
          className="text-[#5D5FEF] text-sm font-bold underline"
        >
          Back to deals
        </button>
      </div>
    );
  }

  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Deals", href: "/deals" },
    {
      label: viewModel.leadName,
    },
  ];

  const handleEditDeal = () => {
    if (!viewModel.dealId) return;

    const params = new URLSearchParams({
      dealId: String(viewModel.dealId),
    });

    if (viewModel.leadId) {
      params.set("leadId", String(viewModel.leadId));
    }

    navigate(`/deal-form?${params.toString()}`);
  };

  const globalTabs = [
    "General",
    "History",
    "Chatapp",
    "Chatapp Dialog",
    "WAZZUP",
    "Automation",
    "eSignature",
    "More",
  ];

  return (
    <div className="bg-[#F0F2F5] p-6 font-sans ">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Breadcrumb */}
        <AppBreadcrumb items={breadcrumbs} />

        {/* Progress bar section */}
        <section className="py-4 mt-2 rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="flex pl-10 pt-2 items-center">
            <div
              className="flex items-center gap-3 group cursor-pointer"
              onClick={() => navigate(-1)}
            >
              <div className="size-8 rounded-full border border-[#5D5FEF] flex items-center justify-center transition-transform group-active:scale-90">
                <ChevronLeft size={20} className="text-[#5D5FEF]" />
              </div>
              <span className="text-[#5D5FEF] text-sm font-bold">Back</span>
            </div>

            <div className="flex items-center gap-4 ml-2">
              <span className="text-gray-300 text-lg font-light">||</span>
              <h1 className="text-[#4A4A4A] text-[15px] font-normal tracking-tight">
                {viewModel.source || "Deal"}{" "}
                <span className="font-semibold text-gray-800">
                  "
                  {[viewModel.productType, viewModel.leadName]
                    .filter(Boolean)
                    .join(" — ")}
                  "
                </span>
              </h1>
            </div>
          </div>
          <Stepper
            steps={dealSteps}
            currentStep={currentActiveStep}
            onStepClick={setCurrentActiveStep}
          />
        </section>

        {/* Sub Navigation */}
        <nav className="px-8 flex gap-8 items-center h-12 border-b border-[#CCCCCC] rounded-t-2xl">
          {globalTabs.map((item) => (
            <button
              key={item}
              onClick={() => setActiveGlobalTab(item)}
              className={cn(
                "text-[13px] font-bold h-full px-1 border-b-[3px] transition-all",
                activeGlobalTab === item
                  ? "text-[#5D5FEF] border-[#5D5FEF]"
                  : "text-gray-500 border-transparent hover:text-gray-700",
              )}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8 pt-4">
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <DealProgressInfoCard
              deal={viewModel}
              currentStep={currentActiveStep}
              steps={dealSteps}
              onEditDeal={handleEditDeal}
            />
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-span-7">
            <DealActivityTimeline
              subject={[viewModel.productType, viewModel.leadName]
                .filter(Boolean)
                .join(" — ")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealsProgress;
