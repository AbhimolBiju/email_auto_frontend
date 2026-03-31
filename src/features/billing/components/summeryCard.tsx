import type { Invoice, StatCard } from '../types';

export function SummaryCard({ stat }: { stat: StatCard }) {
  const Icon = stat.icon;

  return (
    <div className="flex-1 bg-white rounded-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] overflow-hidden relative group transition-all hover:shadow-md">
      <div
        style={{ width: '100%', height: '7px', background: '#584FF7' }}
        className="absolute top-0 left-0"
      />
      <div className="h-full flex flex-col items-center justify-center p-2 pt-3">
        <div className="w-8 h-8 rounded-full bg-[#F5F7FF] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
          <Icon className="w-4 h-4 text-[#7472CC]" />
        </div>
        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">
          {stat.title}
        </p>
        <h3 className="text-[14px] font-bold text-[#333333] leading-tight">
          {stat.value}
        </h3>
      </div>
    </div>
  );
}

export function CardSeparator() {
  return (
    <div className="flex items-center justify-center mx-3.75 shrink-0">
      <div
        style={{
          width: '44.00000000000016px',
          height: '0px',
          opacity: 1,
          transform: 'rotate(-90deg)',
          borderTop: '1px solid #D1D1D6',
        }}
      />
    </div>
  );
}

export function StatusBadge({ status }: { status: Invoice['status'] }) {
  const styles: Record<Invoice['status'], string> = {
    Paid: 'bg-emerald-500 text-white',
    Pending: 'bg-amber-400 text-white',
    Overdue: 'bg-rose-500 text-white',
  };

  return (
    <span className={`inline-flex items-center justify-center px-4 py-1 rounded-full text-[12px] font-semibold min-w-20 ${styles[status]}`}>
      {status}
    </span>
  );
}