import { cn } from "@/lib/utils";

interface SubNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const SubNav = ({ activeTab, setActiveTab }: SubNavProps) => {
  const tabs = ["General", "History", "WAZZUP", "eSignature", "More"];
  return (
    <nav className="px-8 flex gap-10 items-center h-12">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={cn(
            "text-[13px] font-bold h-full px-1 border-b-[3px] transition-all",
            activeTab === tab
              ? "text-[#5D5FEF] border-[#5D5FEF]"
              : "text-gray-500 border-transparent hover:text-gray-700",
          )}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
};

export default SubNav;
