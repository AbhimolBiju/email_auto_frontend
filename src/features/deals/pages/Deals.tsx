import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import DealComponents from "../components/DealComponents";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";

type DealsBoardDeal = {
  deal_id: number;
  lead: {
    id: number | null;
    name: string;
    email: string;
    status: string;
    mobile_number: string;
    updated_at: string;
  } | null;
};

type DealsBoardStage = {
  stage_id: number;
  label: string;
  deal_count: number;
  deals: DealsBoardDeal[];
};

const Deals = () => {
  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Dashboard", href: "#" },
    { label: "Deals", href: "#" },
  ];

  const board = useQuery({
    queryKey: ["deals", "board"],
    queryFn: async () => {
      const { data } = await apiClient.get<DealsBoardStage[]>("/deals/board/");
      return data;
    },
    staleTime: 1000 * 60,
  });

  return (
    <div className="w-full h-full overflow-x-auto overflow-y-auto">
      <div className="bg-[#F0F2F5] font-sans">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 pt-6 pb-0">
          {/* Breadcrumb */}
          <AppBreadcrumb items={breadcrumbs} />
        </div>
        <DealComponents boardStages={board.data ?? undefined} />
      </div>
    </div>
  );
};

export default Deals;
