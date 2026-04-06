

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles: Record<string, string> = {
    Paid: 'bg-emerald-500 text-white',
    Pending: 'bg-amber-400 text-white',
    Overdue: 'bg-rose-500 text-white',
    Matched: 'bg-emerald-500 text-white',
    Mismatch: 'bg-rose-500 text-white',
    'Partial Match': 'bg-slate-100 text-slate-600 border border-slate-200',
  };

  return (
    <span className={`inline-flex items-center justify-center px-4 py-0.5 rounded-full text-[11px] font-bold min-w-[70px] ${styles[status] || 'bg-slate-200'}`}>
      {status}
    </span>
  );
};