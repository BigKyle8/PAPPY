import { ReactNode } from "react";
import { InactivityReset } from "./inactivity-reset";

interface MobileContainerProps {
  children: ReactNode;
  hasBottomNav?: boolean;
}

export function MobileContainer({ children, hasBottomNav = false }: MobileContainerProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#E5E5EA]">
      <div className="relative w-full max-w-[1920px] h-[1080px] bg-[#F7F8F6] shadow-2xl overflow-hidden flex flex-col">
        {children}
        <InactivityReset />
      </div>
    </div>
  );
}
