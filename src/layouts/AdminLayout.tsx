import { useCallback, useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronUp,
  LogOut,
  Menu,
  Search,
} from "lucide-react";
import { NAVIGATION_ITEMS } from "@/constants/navItems";
import NavLink from "@/components/ui/NavLink";
import { Outlet, useNavigate } from "react-router-dom";
import BrandLogo from "@/assets/icons/brand_logo.svg";
import { logout } from "@/features/auth/authApi";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function AdminLayout() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<string[]>(["Lead Management"]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);

  const subItems = [
    { label: "Change Password" },
    { label: "Notifications" },
    { label: "Terms & Conditions" },
  ];

  const toggleSidebar = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  const getActiveTitle = () => {
    for (const item of NAVIGATION_ITEMS) {
      if (item.href === location.pathname) return item.title;
      if (item.items) {
        const sub = item.items.find((s) => s.href === location.pathname);
        if (sub) return sub.title;
      }
    }
    return "Console";
  };

  const toggleSubmenu = useCallback((title: string) => {
    setOpenMenus((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
  }, []);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  }, [navigate]);

  return (
    <div className="flex h-screen bg-[#FFFFFF] overflow-hidden font-['Inter']">
      {/* Sidebar */}
      <aside
        className={`relative bg-[#FFFFFF] border-r border-[#F1F1F2] flex flex-col transition-all duration-300 ease-in-out z-20 ${isCollapsed ? "w-[88px]" : "w-80"}`}
      >
        <div
          className={`flex items-center bg-[#FFFFFF] border-b border-[#F1F1F2] ${isCollapsed ? "h-20 justify-center" : "h-20 px-6"}`}
        >
          {/* Brand Logo Placeholder */}
          <div className="flex items-center justify-center shrink-0">
            <div
              onClick={toggleSidebar}
              className={`
               bg-[#6C66D2] hover:cursor-pointer rounded-lg flex items-center justify-center text-white font-bold
               ${isCollapsed ? "w-10 h-10 text-[18px]" : "w-10 h-10 text-[18px]"}
             `}
            >
              <Menu />
            </div>
            {!isCollapsed && (
              <img src={BrandLogo} className="ml-4" alt="brand icon" />
            )}
          </div>

          {/* LayoutGrid icon for collapsed state to toggle back */}
          {isCollapsed && (
            <button
              onClick={toggleSidebar}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              title="Expand Sidebar"
            />
          )}
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#FFFFFF] custom-scrollbar">
          <nav className="flex flex-col">
            <div className="h-[1px] bg-[#F1F1F2] w-full" />
            {NAVIGATION_ITEMS.map((item) => (
              <NavLink
                key={item.title}
                item={item}
                isCollapsed={isCollapsed}
                isOpen={openMenus.includes(item.title)}
                onToggle={() => toggleSubmenu(item.title)}
              />
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#FBFAFF]">
        {/* Top Header */}
        <header className="h-20 bg-[#FFFFFF] border-b border-[#F1F1F2] flex items-center px-8 justify-between shrink-0 z-10">
          <div className="flex items-center flex-1">
            <h1 className="text-[18px] font-bold text-slate-800 tracking-tight mr-10 uppercase font-['Inter']">
              {getActiveTitle()}
            </h1>
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search..."
                className="pl-12 pr-6 py-2.5 bg-[#F1F1F2]/50 border-none rounded-xl text-[14px] focus:ring-2 focus:ring-[#6C66D2] outline-none w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={loggingOut}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
            >
              <LogOut size={18} className="text-[#6C66D2]" />
              {loggingOut ? "Signing out…" : "Log out"}
            </button>
            <div className="relative group cursor-pointer p-2 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={24} className="text-[#6C66D2]" />
              <div className="absolute top-2 right-2 w-3.5 h-3.5 bg-[#D97706] rounded-full border-2 border-white"></div>
            </div>

            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="flex flex-col items-end">
                <span className="text-[14px] font-bold text-slate-800 leading-tight">
                  Joy Abraham
                </span>
                <span className="text-[12px] text-slate-400 font-medium">
                  Sales Manager
                </span>
              </div>
              <Popover>
                {/* Profile Icon Trigger */}
                <PopoverTrigger asChild className="cursor-pointer">
                  <button className="relative outline-none group">
                    <div className="w-11 h-11 rounded-full border-2 border-[#D97706] p-0.5 overflow-hidden transition-ring duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#D97706] group-focus-visible:ring-offset-2">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
                        alt="User"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </button>
                </PopoverTrigger>

                {/* Popover Menu Content */}
                <PopoverContent
                  align="end"
                  sideOffset={12}
                  className="p-0 border border-slate-100"
                >
                  <div className="flex flex-col">
                    {/* My Profile */}
                    <button className="w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 font-medium text-[16px] text-[#2D3E50]">
                      My Profile
                    </button>

                    {/* Settings Parent */}
                    <button
                      onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                      className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 font-medium text-[16px] text-[#2D3E50]"
                    >
                      <span>Settings</span>
                      {isSettingsOpen ? (
                        <ChevronUp className="w-5 h-5 text-slate-900 stroke-[2.5px]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 stroke-[2.5px]" />
                      )}
                    </button>

                    {/* Expanded Settings Sub-menu */}
                    {isSettingsOpen && (
                      <div className="bg-white">
                        {subItems.map((item) => (
                          <button
                            key={item.label}
                            className="w-full text-left pl-12 pr-5 py-3.5 hover:bg-slate-50 transition-colors border-b border-slate-100 text-[15px] text-[#42526E]"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors font-medium text-[16px] text-[#2D3E50]"
                    >
                      Logout
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
              <ChevronDown size={18} className="text-[#6C66D2]" />
            </div>
          </div>
        </header>

        {/* Routed Content */}
        <div className="flex-1 overflow-y-auto bg-bg-primary">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
