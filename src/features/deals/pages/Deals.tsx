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
      <div className="bg-[#F0F2F5] font-sans">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 pt-6 pb-0">
          {/* Breadcrumb */}
          <AppBreadcrumb items={breadcrumbs} />
        </div>
        <DealComponents />
      </div>
    </div>
  );
};

export default Deals;
