// components/TableToolbar.tsx
import { ChevronDown } from "lucide-react";
// import { SearchInput } from "./SearchInput";
// import { ViewToggle } from "./ViewToggle";
// import { FilterButton } from "./FilterButton";

type Props = {
  total: number;
  search: string;
  setSearch: (val: string) => void;
  view: "list" | "grid";
  setView: (v: "list" | "grid") => void;
};

export function TableToolbar({
  total,
  search,
  setSearch,
  view,
  setView,
}: Props) {
  return (
    <div className="w-full bg-[#f8fafc] px-4 py-2 flex items-center justify-between border-b border-slate-200">

      {/* LEFT */}
      <div className="text-[12px] text-slate-400 font-medium">
        {total} results found
      </div>

      {/* CENTER */}
      <div className="flex items-center gap-3 flex-1 justify-center">
        <SearchInput value={search} onChange={setSearch} />

        <div className="flex items-center gap-1 text-[12px] text-slate-500 cursor-pointer">
          <span>Leads</span>
          <ChevronDown size={14} className="text-indigo-500 mt-[1px]" />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <FilterButton />
        <ViewToggle view={view} setView={setView} />
      </div>
    </div>
  );
}