import React, { useEffect, useState } from "react";
import PolicyHeader from "../components/PolicyHeader";
import FilterButtons from "../components/FilterButtons";
import PolicyStatCard from "../components/PolicyStatCard";
import SearchAndFilter from "../components/SearchAndFilter";
import PolicyTable from "../components/PolicyTable";
import { policyStats, policyQueue } from "../constants/data";
import type { PolicyRecord } from "../types";

const PolicyIssue: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState("7 days");
  const [searchQuery, setSearchQuery] = useState("");
  const [itemsToShow, setItemsToShow] = useState(3);
  const itemsPerPage = 3;

  const filteredData = policyQueue.filter((item: PolicyRecord) =>
    [item.policyId, item.customer, item.productType, item.insurer, item.method]
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    setItemsToShow(itemsPerPage);
  }, [searchQuery]);

  const visibleData = filteredData.slice(0, itemsToShow);

  return (
    <div className="bg-[#E4E9F1] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto">
        <PolicyHeader />

        <FilterButtons
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />

        <div className="flex flex-wrap items-center justify-start gap-0 mb-8">
          {policyStats.map((stat, idx) => (
            <PolicyStatCard
              key={stat.id}
              stat={stat}
              showDivider={idx !== policyStats.length - 1}
            />
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">
              Policy Issuance Queue
            </h2>
          </div>
          <div className="p-6">
            <SearchAndFilter
              resultCount={filteredData.length}
              onSearch={setSearchQuery}
            />
            <PolicyTable data={visibleData} />
            {itemsToShow < filteredData.length && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setItemsToShow((prev) =>
                      Math.min(prev + itemsPerPage, filteredData.length),
                    )
                  }
                  className="inline-flex items-center justify-center rounded-full bg-[#F9F9FF] px-5 py-2.5 text-sm font-semibold text-[#6C66D2] shadow-sm hover:bg-[#25276f] hover:text-white transition-colors"
                >
                  Load more
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyIssue;
