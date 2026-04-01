import React from "react";

interface FilterButtonsProps {
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = ["7 days", "30 days", "90 days", "This Year"];

export const FilterButtons: React.FC<FilterButtonsProps> = ({
  selectedFilter,
  onFilterChange,
}) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
            selectedFilter === filter
              ? "bg-[#584FF7] text-white shadow-md"
              : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
