import { Download } from "lucide-react";

export const ReportsView: React.FC = () => {
  const reports = [
    {
      title: 'Revenue Report',
      metrics: [
        { label: 'This Month', value: 'AED 245,200' },
        { label: 'Last Month', value: 'AED 213,400' },
        { label: 'YTD', value: 'AED 2,456,800' },
      ]
    },
    {
      title: 'Reconciliation Report',
      metrics: [
        { label: 'Match Rate', value: '87%', valueClass: 'text-emerald-500' },
        { label: 'Total Variance', value: 'AED 600', valueClass: 'text-rose-500' },
        { label: 'Pending Review', value: '2 items' },
      ]
    },
    {
      title: 'Pending Bills Report',
      metrics: [
        { label: 'This Month', value: 'AED 2,200' },
        { label: 'Last Month', value: 'AED 13,400' },
        { label: 'YTD', value: 'AED 24,800' },
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {reports.map((report, idx) => (
        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          <div className="p-8 flex-1">
            <h3 className="text-xl font-bold text-[#333333] mb-6">{report.title}</h3>
            <div className="space-y-4">
              {report.metrics.map((metric, mIdx) => (
                <div key={mIdx} className="flex justify-between items-center text-[15px]">
                  <span className="text-slate-500 font-medium">{metric.label}</span>
                  <span className={`font-bold ${metric.valueClass || 'text-slate-700'}`}>{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="px-8 pb-8">
            <button className="w-full flex items-center justify-center gap-2 bg-[#7472CC] text-white py-3 rounded-xl text-[14px] font-bold hover:bg-[#6361B5] transition-all">
              <Download className="w-4 h-4" />
              Download Full Report
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
