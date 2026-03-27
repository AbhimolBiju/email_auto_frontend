
import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (val: string) => void;
};

export function SearchInput({ value, onChange }: Props) {
  return (
    <div className="relative w-[300px]">
      <Search
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="Search"
        className="w-full h-[30px] pl-9 pr-3 rounded-full 
                   bg-[#f1f5f9] border border-slate-200 
                   text-[12px] placeholder:text-slate-400
                   focus:outline-none focus:bg-white 
                   focus:border-indigo-400 focus:ring-1 focus:ring-indigo-200
                   transition-all"
      />
    </div>
  );
}