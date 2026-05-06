import { useState } from "react";
import { Outlet } from "react-router";
import { MobileContainer } from "../../components/mobile-container";
import { BottomNavigation } from "../../components/bottom-navigation";
import { ViewSwitchModal } from "../../components/view-switch-modal";
import { FileText, Calendar, Heart } from "lucide-react";

export function CarePartnerView() {
  const [showSwitchModal, setShowSwitchModal] = useState(false);

  const navItems = [
    { to: "/care-partner", icon: FileText, label: "Summary", end: true },
    { to: "/care-partner/appointments", icon: Calendar, label: "Appointments" },
    { to: "/care-partner/support", icon: Heart, label: "Support" },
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
        currentView="care-partner"
      />
    </MobileContainer>
  );
}