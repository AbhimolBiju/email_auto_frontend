import type { NavItem } from "@/constants/navItems";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NavLink = ({
  item,
  isCollapsed,
  isOpen,
  onToggle,
}: {
  item: NavItem;
  isCollapsed: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  const location = useLocation();
  const hasSubItems = item.items && item.items.length > 0;

  // Logic to determine if main item is active
  const isSelfActive = !hasSubItems && location.pathname === item.href;
  //   const isParentOfActive = item.items?.some(
  //     (sub) => location.pathname === sub.href,
  //   );

  const typographyClass =
    "font-['Inter'] font-bold text-[12px] leading-none tracking-[0.02em] align-middle uppercase";

  const content = (
    <>
      <div
        className={`flex items-center justify-center transition-all relative ${isCollapsed ? "" : "mr-4"}`}
      >
        <item.icon size={isCollapsed ? 22 : 22} strokeWidth={1.8} />
        {isCollapsed && hasSubItems && (
          <div className="absolute -right-3 top-1/2 -translate-y-1/2">
            <ChevronRight
              size={14}
              strokeWidth={3}
              className="text-[#6C66D2]"
            />
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className="flex items-center justify-between flex-1">
          <span className={typographyClass}>{item.title}</span>
          {hasSubItems && (
            <div className="ml-2">
              {isOpen ? (
                <ChevronDown
                  size={18}
                  strokeWidth={2.5}
                  className="text-[#6C66D2]"
                />
              ) : (
                <ChevronRight
                  size={18}
                  strokeWidth={2.5}
                  className="text-[#6C66D2]"
                />
              )}
            </div>
          )}
        </div>
      )}
    </>
  );

  const baseClass = `
    flex items-center w-full transition-all duration-150 group relative
    text-[#6C66D2]
    ${isCollapsed ? "py-5 justify-center" : "px-4 py-4"}
    ${isSelfActive ? "bg-[#F1F1F2]" : "hover:bg-[#F1F1F2]/50"}
  `;

  return (
    <div className="w-full relative flex flex-col items-center bg-[#FFFFFF]">
      {hasSubItems ? (
        <button onClick={onToggle} className={baseClass}>
          {content}
        </button>
      ) : (
        <Link to={item.href || "#"} className={baseClass}>
          {content}
        </Link>
      )}

      {hasSubItems && isOpen && !isCollapsed && (
        <div className="w-full bg-[#FFFFFF] flex flex-col pb-4 px-2">
          {item.items?.map((sub) => {
            const isSubActive = location.pathname === sub.href;
            return (
              <Link
                key={sub.title}
                to={sub.href}
                className={`
                  flex items-center px-4 py-2.5 rounded-lg transition-all text-left ml-6 mr-1
                  ${
                    isSubActive
                      ? "bg-[#F1F1F2] text-[#6C66D2]"
                      : "text-[#6C66D2] opacity-80 hover:opacity-100 hover:bg-[#F1F1F2]/30"
                  }
                `}
              >
                <div className="w-8 flex items-center justify-start">
                  {sub.icon && <sub.icon size={18} strokeWidth={1.8} />}
                </div>
                <span className={typographyClass}>{sub.title}</span>
              </Link>
            );
          })}
        </div>
      )}

      <div className="w-full h-[1px] bg-[#F1F1F2]" />
    </div>
  );
};

export default NavLink;
