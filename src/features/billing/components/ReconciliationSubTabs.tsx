export const ReconciliationSubTabs: React.FC<{ 
  active: string; 
  onChange: (val: 'All' | 'Matched' | 'Mismatches') => void 
}> = ({ active, onChange }) => (
  <div className="flex items-center gap-1.5 p-1 bg-[#7472CC] w-fit rounded-[8px]">
    {(['All', 'Matched', 'Mismatches'] as const).map((sub) => (
      <button
        key={sub}
        onClick={() => onChange(sub)}
        className={`px-6 py-1.5 rounded-[6px] text-[12px] font-bold transition-all ${
          active === sub ? 'bg-white text-[#7472CC]' : 'text-white hover:bg-white/10'
        }`}
      >
        {sub}
      </button>
    ))}
  </div>
);