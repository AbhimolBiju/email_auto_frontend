import React from "react";

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface QuotationTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export const QuotationTabs: React.FC<QuotationTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="mb-8">
      <div
        className="flex items-center rounded-[6px] bg-[#6C66D2] p-[3px] shadow-sm"
        style={{
          width: "437px",
          height: "35px",
          padding: "3px 11px 2px 3px",
          gap: "10px",
        }}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center justify-center font-medium text-[12px] rounded-[4px] transition-all ${
              activeTab === tab.id
                ? "bg-white text-[#6C66D2]"
                : "text-white/90 hover:text-white"
            }`}
            style={{
              width: index === 0 ? "110px" : "90px",
              height: "26px",
            }}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1 text-xs opacity-80">({tab.count})</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuotationTabs;
