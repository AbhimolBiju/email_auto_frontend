import { SlidersHorizontal } from "lucide-react";

export function FilterButton() {
  return (
    <SlidersHorizontal
      size={16}
      className="text-indigo-500 cursor-pointer hover:scale-110 transition"
    />
  );
}