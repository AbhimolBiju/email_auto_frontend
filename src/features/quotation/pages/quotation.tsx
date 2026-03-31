import React, { useState } from "react";
import QuotationHeader from "../components/QuotationHeader";
import FilterButtons from "../components/FilterButtons";
import QuotationStatCard from "../components/QuotationStatCard";
import QuotationTabs from "../components/QuotationTabs";
import SearchAndFilter from "../components/SearchAndFilter";
import QuotationTable from "../components/QuotationTable";
import { quotationStats, quoteRequests } from "../constants/data";
import type { QuoteRequest } from "../types";

interface Tab {
  id: string;
  label: string;
  count: number;
}

const Quotation: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState("7 days");
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs: Tab[] = [
    { id: "all", label: "All Quotes", count: 3 },
    { id: "pending", label: "Pending", count: 1 },
    { id: "sent", label: "Sent", count: 2 },
    { id: "accepted", label: "Accepted", count: 4 },
  ];

  const filterDataByTab = (data: QuoteRequest[]): QuoteRequest[] => {
    switch (activeTab) {
      case "pending":
        return data.filter((item) => item.status === "Pending");
      case "sent":
        return data.filter((item) => item.status === "Sent");
      case "accepted":
        return data.filter((item) => item.status === "Approved");
      default:
        return data;
    }
  };

  const filteredData = filterDataByTab(quoteRequests).filter((item) =>
    item.firstName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="bg-[#E4E9F1]  p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <QuotationHeader />

        {/* Filter Buttons */}
        <FilterButtons
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />

        {/* Statistics Cards */}
        <div className="flex items-center justify-start gap-0 mb-8">
          {quotationStats.map((stat, idx) => (
            <QuotationStatCard
              key={stat.id}
              stat={stat}
              showDivider={idx !== quotationStats.length - 1}
            />
          ))}
        </div>

        {/* Quote Requests Section */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">Quote Requests</h2>
          </div>

          <div className="p-6">
            {/* Tabs */}
            <QuotationTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {/* Search and Filter */}
            <SearchAndFilter
              resultCount={filteredData.length}
              onSearch={setSearchQuery}
            />

            {/* Table */}
            <QuotationTable data={filteredData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quotation;
