import type { LeadRecord } from "../types/types";
import { LeadGridCard } from "./GridCard";

export const GridView: React.FC<{ leads: LeadRecord[] }> = ({ leads }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-300">
    {leads.map((lead) => (
      <LeadGridCard key={lead.id} lead={lead} />
    ))}
  </div>
);
