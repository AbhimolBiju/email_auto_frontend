import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import DealComponents from "../components/DealComponents";

const Deals = () => {
  const breadcrumbs: BreadcrumbStep[] = [
    { label: "Dashboard", href: "#" },
    { label: "Deals", href: "#" },
  ];

  return (
    <div className="w-full h-full overflow-x-auto overflow-y-auto">
      <div className="bg-[#F0F2F5] p-6 font-sans">
        <div className="max-w-[1600px] mx-auto space-y-4">
          {/* Breadcrumb */}
          <AppBreadcrumb items={breadcrumbs} />
          <DealComponents />
        </div>
      </div>
    </div>
  );
};

export default Deals;
