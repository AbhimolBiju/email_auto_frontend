import { BRAND_COLOR, CONTENT_COLOR } from "../constants/data";

export const UserInfoBar = () => (
  <div className="w-full max-w-[702px] min-h-[50px] bg-[#f7f9fa] border border-slate-200 rounded-[4px] px-3 py-1 flex items-center shadow-sm flex-wrap gap-y-2 md:flex-nowrap">
    <div className="flex items-center gap-2 flex-shrink-0 pr-3">
      <div className="w-8 h-8 rounded-full border border-white overflow-hidden shadow-sm flex-shrink-0 bg-white">
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Saud"
          alt="User"
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <p className="text-[8px] text-slate-400 font-medium leading-tight">
          Customer Name
        </p>
        <p
          style={{ color: CONTENT_COLOR }}
          className="text-sm font-bold leading-tight"
        >
          Saud Ismail
        </p>
      </div>
    </div>
    <div className="hidden md:block h-6 w-px bg-slate-200 mx-3" />
    <div className="flex-grow px-2">
      <p className="text-[8px] text-slate-400 font-medium leading-tight">
        Product Type
      </p>
      <p
        style={{ color: CONTENT_COLOR }}
        className="text-sm font-bold truncate"
      >
        Group Medical - 45 employees
      </p>
    </div>
    <div className="hidden md:block h-6 w-px bg-slate-200 mx-3" />
    <div className="flex-shrink-0 px-2">
      <p className="text-[8px] text-slate-400 font-medium leading-tight">
        Created Date
      </p>
      <p
        style={{ color: CONTENT_COLOR }}
        className="text-sm font-bold whitespace-nowrap"
      >
        2024-11-22 11:00
      </p>
    </div>
    <div className="ml-auto flex items-center pl-3">
      <span
        style={{ backgroundColor: BRAND_COLOR }}
        className="text-white px-3 py-0.5 rounded-full text-[9px] font-bold tracking-wide shadow-sm"
      >
        Sent
      </span>
    </div>
  </div>
);
