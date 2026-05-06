import { useState } from "react";
import { Outlet } from "react-router";
import { MobileContainer } from "../../components/mobile-container";
import { BottomNavigation } from "../../components/bottom-navigation";
import { ViewSwitchModal } from "../../components/view-switch-modal";
import { Home, TrendingUp, Stethoscope } from "lucide-react";

export function MyHealthView() {
  const [showSwitchModal, setShowSwitchModal] = useState(false);

  const navItems = [
    { to: "/my-health", icon: Home, label: "Today", end: true },
    { to: "/my-health/patterns", icon: TrendingUp, label: "Patterns" },
    { to: "/my-health/clinical", icon: Stethoscope, label: "Clinical" },
  ];

  return (
    <MobileContainer hasBottomNav>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
        <BottomNavigation
          items={navItems}
          onSwitchView={() => setShowSwitchModal(true)}
        />
      </div>
      <ViewSwitchModal
        isOpen={showSwitchModal}
        onClose={() => setShowSwitchModal(false)}
        currentView="my-health"
      />
    </MobileContainer>
  );
}