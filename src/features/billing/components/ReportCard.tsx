import React from 'react';
import { Download } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReportCardProps } from '../types';


// // --- Types ---

// /**
//  * ReportCard component matching exact specs:
//  * Width: 390px, Height: 215px
//  * Border-width: 1px
//  */
// export const ReportCard: React.FC<ReportCardProps> = ({ title, metrics }) => (
//   <Card 
//     style={{ width: '390px', height: '215px' }}
//     className="border border-slate-200 shadow-sm overflow-hidden bg-white rounded-2xl flex flex-col opacity-100 shrink-0"
//   >
//     {/* Visual Top Accent (#6b6ae0) */}
//     <div className="h-1.5 w-full bg-[#6b6ae0] shrink-0" />
    
//     <CardHeader className="pt-5 pb-2 px-6 shrink-0">
//       <CardTitle className="text-[#334155] text-lg font-extrabold tracking-tight">
//         {title}
//       </CardTitle>
//     </CardHeader>
    
//     <CardContent className="grow space-y-3 px-6 overflow-hidden">
//       {metrics.map((item, idx) => (
//         <div key={idx} className="flex justify-between items-center">
//           <span className="text-[#64748b] text-[13px] font-semibold">{item.label}</span>
//           <span className={cn("font-extrabold text-[15px] text-[#1e293b]", item.colorClass)}>
//             {item.value}
//           </span>
//         </div>
//       ))}
//     </CardContent>
    
//     <CardFooter className="pb-5 pt-2 px-6 shrink-0">
//       <Button 
//         className="w-full bg-[#6b6ae0] hover:bg-[#5a59d1] text-white flex items-center justify-center gap-2 h-10 rounded-lg font-bold text-sm transition-all active:scale-[0.98]"
//       >
//         <Download className="w-4 h-4" strokeWidth={3} />
//         Download Full Report
//       </Button>
//     </CardFooter>
//   </Card>
// );

// =============================================
// This file belongs to the BillingReconciliation feature
// =============================================



interface ReportCardProps {
  title: string;
  metrics: MetricItem[];
}

/**
 * ReportCard component:
 * Designed to be responsive while maintaining a constant internal layout.
 * Desktop: Matches exact 390px x 215px spec.
 * Mobile: Shrinks fluidly while keeping proportions.
 */
export const ReportCard: React.FC<ReportCardProps> = ({ title, metrics }) => (
  <Card 
    className="border border-slate-200 shadow-sm overflow-hidden bg-white rounded-2xl flex flex-col opacity-100 shrink-0 w-full"
    style={{ 
      maxWidth: '390px', 
      minHeight: '215px',
      height: '215px' // Maintains constant height as requested
    }}
  >
    {/* Visual Top Accent (#6b6ae0) */}
    <div className="h-1.5 w-full bg-[#6b6ae0] shrink-0" />
    
    <CardHeader className="pt-5 pb-2 px-6 shrink-0">
      <CardTitle className="text-[#334155] text-lg font-extrabold tracking-tight">
        {title}
      </CardTitle>
    </CardHeader>
    
    <CardContent className="grow space-y-3 px-6 overflow-hidden">
      {metrics.map((item, idx) => (
        <div key={idx} className="flex justify-between items-center">
          <span className="text-[#64748b] text-[13px] font-semibold truncate mr-2">
            {item.label}
          </span>
          <span className={cn("font-extrabold text-[15px] text-[#1e293b] whitespace-nowrap", item.colorClass)}>
            {item.value}
          </span>
        </div>
      ))}
    </CardContent>
    
    <CardFooter className="pb-5 pt-2 px-6 shrink-0">
      <Button 
        className="w-full bg-[#6b6ae0] hover:bg-[#5a59d1] text-white flex items-center justify-center gap-2 h-10 rounded-lg font-bold text-sm transition-all active:scale-[0.98]"
      >
        <Download className="w-4 h-4" strokeWidth={3} />
        <span className="truncate">Download Full Report</span>
      </Button>
    </CardFooter>
  </Card>
);