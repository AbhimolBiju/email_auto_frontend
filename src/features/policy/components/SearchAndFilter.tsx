import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

interface SearchAndFilterProps {
  resultCount: number;
  onSearch: (query: string) => void;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  resultCount,
  onSearch,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="text-slate-600 text-sm font-medium">
        {resultCount} results found
      </div>
      <div className="relative w-full max-w-md flex-shrink-0">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
          size={18}
        />
        <input
          type="text"
          placeholder="Search policies"
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm shadow-sm focus:outline-none focus:border-[#584FF7]"
        />
      </div>
      <div className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-slate-100 transition-colors flex-shrink-0">
        <SlidersHorizontal size={18} className="text-[#584FF7]" />
        <span className="text-slate-600 text-sm font-medium">Filter</span>
      </div>
    </div>
  );
};

export default SearchAndFilter;
