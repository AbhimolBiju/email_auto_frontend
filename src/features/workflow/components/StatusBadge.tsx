import type { DocumentTask } from "../types";

export const StatusBadge = ({ status }: { status: DocumentTask['status'] }) => {
  const styles = {
    verified: 'bg-green-100 text-green-700',
    'low-confidence': 'bg-slate-100 text-slate-600',
    pending: 'bg-orange-100 text-orange-700',
    rejected: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${styles[status]}`}>
      {status.replace('-', ' ')}
    </span>
  );
};