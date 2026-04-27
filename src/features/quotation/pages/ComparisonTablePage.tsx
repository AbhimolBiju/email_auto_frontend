import AppBreadcrumb, {
  type BreadcrumbStep,
} from "@/components/ui/AppBreadcrumb";
import { BRAND_COLOR, COMPANIES } from "../constants/data";
import { ChevronLeft } from "lucide-react";
import { UserInfoBar } from "../components/UserInfoBar";
import { ComparisonHeader } from "../components/ComparisonHeader";
import { ComparisonTable } from "../components/ComparisonTable";

// export const ComparisonTablePage: React.FC = () => {
//   const breadcrumbItems: BreadcrumbStep[] = [
//     { label: "Quotations", href: "#" },
//     { label: "Quote Comparison - QT-601", href: "#" },
//     { label: "Car Insurance comparison table" },
//   ];

//   return (
//     <div className=" w-full bg-[#f8fafc] flex flex-col items-center overflow-hidden font-['Inter',_sans-serif]">
//       <link
//         href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
//         rel="stylesheet"
//       />

//       <div className="w-full max-w-[1440px] h-full bg-white flex flex-col border-x border-slate-200 shadow-2xl relative overflow-hidden">
//         {/* Header Section */}
//         <div className="flex-shrink-0 px-4 md:px-6 pt-3 pb-3">
//           <AppBreadcrumb items={breadcrumbItems} />

//           <h1
//             style={{ color: BRAND_COLOR }}
//             className="text-xl md:text-2xl font-bold text-center mb-4"
//           >
//             Car Insurance Comparison Table
//           </h1>

//           <div className="flex flex-col md:flex-row items-center justify-center gap-4">
//             <button className="flex items-center gap-2 group self-start md:self-auto hover:opacity-80 transition-opacity">
//               <div
//                 style={{ borderColor: "#e2e8f0", color: BRAND_COLOR }}
//                 className="w-8 h-8 rounded-full border flex items-center justify-center"
//               >
//                 <ChevronLeft size={16} />
//               </div>
//               <span
//                 style={{ color: BRAND_COLOR }}
//                 className="text-[11px] font-semibold"
//               >
//                 Back
//               </span>
//             </button>

//             <UserInfoBar />
//           </div>
//         </div>

//         {/* Content Section */}
//         <div className="flex-grow flex flex-col overflow-hidden px-4 md:px-6 pb-4">
//           <div className="w-full h-full flex flex-col overflow-x-auto custom-scrollbar">
//             <div className="min-w-[1000px] flex-grow flex flex-col h-full">
//               <ComparisonHeader companies={COMPANIES} />
//               <ComparisonTable />

//               {/* <div className="mt-4 px-1 py-4 flex-shrink-0">
//                 <p className="text-[12px] text-black leading-relaxed">
//                   Disclaimer: Quotes are based on the details you provided and
//                   may change after the insurer reviews your profile. If there
//                   are differences, the insurer's policy terms will apply.
//                   <br />
//                   Please check your policy once issued to ensure it meets your
//                   needs.
//                 </p>
//               </div> */}

//               <div className="bg-[#5c5fbd] px-6 py-6 text-white shadow-[0_20px_40px_rgba(92,95,189,0.18)]">
//                 <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
//                   <div className="max-w-xl">
//                     <p className="text-base font-semibold">
//                       PromiseInvest is the registered trademark of Promise
//                       Insurance Services LLC
//                     </p>
//                     <p className="mt-2 text-sm text-white/80 leading-6">
//                       Promise Insurance Services LLC is a licensed Insurance
//                       Broking firm – Insurance Authority Broker Registration No.
//                       22 under UAE Insurance Law No.6 of 2007
//                     </p>
//                   </div>

//                   <div className="grid gap-4 sm:grid-cols-2">
//                     <div className="space-y-4 border-l border-white/20 pl-4 sm:border-l-0 sm:pl-0">
//                       <p className="text-lg font-semibold">Get in Touch</p>
//                       <div className="space-y-3">
//                         <div className="flex items-start gap-3 text-sm text-white/90">
//                           <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
//                             📍
//                           </span>
//                           <div>
//                             <div>ACICO Business park,</div>
//                             <div>Port Saeed, Dubai</div>
//                           </div>
//                         </div>
//                         <div className="flex items-start gap-3 text-sm text-white/90">
//                           <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
//                             📍
//                           </span>
//                           <div>
//                             <div>Al Rumaihi, Building No: 1935 - 9,</div>
//                             <div>Abu-dhabi UAE</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="space-y-4 sm:pl-4">
//                       <div className="flex items-start gap-3 text-sm text-white/90">
//                         <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
//                           📞
//                         </span>
//                         <div>04 428 9111</div>
//                       </div>
//                       <div className="flex items-start gap-3 text-sm text-white/90">
//                         <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
//                           ✉️
//                         </span>
//                         <div>info@promiseinsure.com</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         .custom-scrollbar::-webkit-scrollbar { width: 5px; height: 5px; }
//         .custom-scrollbar::-webkit-scrollbar-track { background: #f8fafc; }
//         .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
//       `}</style>
//     </div>
//   );
// };
