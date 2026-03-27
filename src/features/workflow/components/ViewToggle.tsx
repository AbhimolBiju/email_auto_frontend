
import { List, Grid3X3 } from "lucide-react";

type Props = {
  view: "list" | "grid";
  setView: (v: "list" | "grid") => void;
};

export function ViewToggle({ view, setView }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-4 w-px bg-slate-200" />

      <button
        onClick={() => setView("list")}
        className={`p-[5px] rounded ${
          view === "list"
            ? "bg-indigo-50 text-indigo-500"
            : "text-slate-300 hover:text-slate-500"
        }`}
      >
        <List size={16} />
      </button>

      <button
        onClick={() => setView("grid")}
        className={`p-[5px] rounded ${
          view === "grid"
            ? "bg-indigo-50 text-indigo-500"
            : "text-slate-300 hover:text-slate-500"
        }`}
      >
        <Grid3X3 size={16} />
      </button>
    </div>
  );
}