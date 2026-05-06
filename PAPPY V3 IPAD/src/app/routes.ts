import { createBrowserRouter } from "react-router";
import { StartScreen } from "./pages/start-screen";
import { MyHealthView } from "./pages/my-health/layout";
import { TodayPage } from "./pages/my-health/today";
import { PatternsPage } from "./pages/my-health/patterns";
import { ClinicalPage } from "./pages/my-health/clinical";
import { MyHealthSettingsPage } from "./pages/my-health/settings";
import { CarePartnerView } from "./pages/care-partner/layout";
import { SummaryPage } from "./pages/care-partner/summary";
import { AppointmentsPage } from "./pages/care-partner/appointments";
import { SupportPage } from "./pages/care-partner/support";
import { CarePartnerSettingsPage } from "./pages/care-partner/settings";
import { NotFound } from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: StartScreen,
  },
  {
    path: "/my-health",
    Component: MyHealthView,
    children: [
      { index: true, Component: TodayPage },
      { path: "patterns", Component: PatternsPage },
      { path: "clinical", Component: ClinicalPage },
      { path: "settings", Component: MyHealthSettingsPage },
    ],
  },
  {
    path: "/care-partner",
    Component: CarePartnerView,
    children: [
      { index: true, Component: SummaryPage },
      { path: "appointments", Component: AppointmentsPage },
      { path: "support", Component: SupportPage },
      { path: "settings", Component: CarePartnerSettingsPage },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
