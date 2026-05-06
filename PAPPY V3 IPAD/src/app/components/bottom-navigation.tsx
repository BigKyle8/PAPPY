import { NavLink } from "react-router";
import { LucideIcon, ArrowLeftRight } from "lucide-react";

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
  end?: boolean;
}

interface BottomNavigationProps {
  items: NavItem[];
  onSwitchView: () => void;
}

export function BottomNavigation({ items, onSwitchView }: BottomNavigationProps) {
  return (
    <nav className="bg-white border-t border-[#E5E5E5] px-16 py-6 safe-area-bottom">
      <div className="flex justify-around items-center h-[100px]">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center min-w-[140px] relative transition-all duration-200 ${
                isActive ? "text-[#1E1E1E]" : "text-[#6B6F76]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative flex items-center justify-center mb-3">
                  {isActive && (
                    <div className="absolute w-20 h-20 rounded-full bg-[#5daf9e]/15 transition-all duration-200" />
                  )}
                  <item.icon
                    className={`w-11 h-11 relative z-10 transition-all duration-200 ${
                      isActive ? "text-[#5daf9e]" : "text-[#6B6F76]"
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>
                <span className="text-[16px] font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        {/* Switch View Button */}
        <button
          onClick={onSwitchView}
          className="flex flex-col items-center justify-center min-w-[140px] relative transition-all duration-200 text-[#6B6F76] hover:text-[#1E1E1E]"
        >
          <div className="relative flex items-center justify-center mb-3">
            <ArrowLeftRight
              className="w-11 h-11 relative z-10 transition-all duration-200"
              strokeWidth={2}
            />
          </div>
          <span className="text-[16px] font-medium">Switch View</span>
        </button>
      </div>
    </nav>
  );
}