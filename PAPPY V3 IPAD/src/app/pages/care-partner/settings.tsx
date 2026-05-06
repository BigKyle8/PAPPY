import { useState } from "react";
import { InfoCard } from "../../components/info-card";
import { Bell, AlertTriangle, Eye, Users, ChevronRight } from "lucide-react";

export function CarePartnerSettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);

  return (
    <div className="px-8 py-8 pb-32 space-y-8">
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-[36px] font-bold text-[#1E1E1E]">Settings</h1>
        <p className="text-[16px] text-[#6B6F76] mt-2">
          Manage your preferences
        </p>
      </div>

      {/* Notifications */}
      <InfoCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-[#5daf9e]/10 flex items-center justify-center">
            <Bell className="w-7 h-7 text-[#5daf9e]" strokeWidth={2} />
          </div>
          <h3 className="text-[24px] font-semibold text-[#1E1E1E]">
            Notifications
          </h3>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Daily summary</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Receive daily health overview at 8:00 AM
              </p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-16 h-9 rounded-full transition-colors relative ${
                notifications ? "bg-[#5daf9e]" : "bg-[#E5E5E5]"
              }`}
            >
              <div
                className={`absolute top-1 w-7 h-7 bg-white rounded-full shadow-sm transition-transform ${
                  notifications ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">
                Appointment reminders
              </p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Notify 24 hours before scheduled appointments
              </p>
            </div>
            <button className="w-16 h-9 rounded-full bg-[#5daf9e] transition-colors relative">
              <div className="absolute top-1 right-1 w-7 h-7 bg-white rounded-full shadow-sm" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Weekly reports</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Comprehensive health summary every Sunday
              </p>
            </div>
            <button className="w-16 h-9 rounded-full bg-[#5daf9e] transition-colors relative">
              <div className="absolute top-1 right-1 w-7 h-7 bg-white rounded-full shadow-sm" />
            </button>
          </div>
        </div>
      </InfoCard>

      {/* Emergency Alerts */}
      <InfoCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-[#D96C6C]/10 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-[#D96C6C]" strokeWidth={2} />
          </div>
          <h3 className="text-[24px] font-semibold text-[#1E1E1E]">
            Emergency Alerts
          </h3>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Immediate alerts</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Notify for falls or critical health events
              </p>
            </div>
            <button
              onClick={() => setEmergencyAlerts(!emergencyAlerts)}
              className={`w-16 h-9 rounded-full transition-colors relative ${
                emergencyAlerts ? "bg-[#D96C6C]" : "bg-[#E5E5E5]"
              }`}
            >
              <div
                className={`absolute top-1 w-7 h-7 bg-white rounded-full shadow-sm transition-transform ${
                  emergencyAlerts ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">
                Missed medication alerts
              </p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Alert if medication dose is missed
              </p>
            </div>
            <button className="w-16 h-9 rounded-full bg-[#D96C6C] transition-colors relative">
              <div className="absolute top-1 right-1 w-7 h-7 bg-white rounded-full shadow-sm" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Contact information</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Your phone: (555) 123-4567
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-[#6B6F76]" />
          </div>
        </div>
      </InfoCard>

      {/* Data Access */}
      <InfoCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-[#E6A94B]/10 flex items-center justify-center">
            <Eye className="w-7 h-7 text-[#E6A94B]" strokeWidth={2} />
          </div>
          <h3 className="text-[24px] font-semibold text-[#1E1E1E]">
            Data Access
          </h3>
        </div>

        <div className="space-y-5">
          <button className="flex items-center justify-between w-full text-left">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">
                What data you can see
              </p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                View permissions and data sharing settings
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-[#6B6F76]" />
          </button>

          <button className="flex items-center justify-between w-full text-left pt-5 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Export reports</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Download health summaries as PDF
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-[#6B6F76]" />
          </button>
        </div>
      </InfoCard>

      {/* Account Connection */}
      <InfoCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-[#6B6F76]/10 flex items-center justify-center">
            <Users className="w-7 h-7 text-[#6B6F76]" strokeWidth={2} />
          </div>
          <h3 className="text-[24px] font-semibold text-[#1E1E1E]">
            Account Connection
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">Connected to</p>
              <p className="text-[15px] text-[#6B6F76] mt-2">John Davis</p>
            </div>
            <span className="text-[14px] text-[#5daf9e] bg-[#5daf9e]/10 px-3 py-2 rounded-[8px] font-medium">
              Active
            </span>
          </div>

          <button className="flex items-center justify-between w-full text-left pt-4">
            <div className="flex-1">
              <p className="text-[18px] text-[#1E1E1E]">
                Manage connection settings
              </p>
              <p className="text-[15px] text-[#6B6F76] mt-2">
                Update permissions and preferences
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-[#6B6F76]" />
          </button>
        </div>
      </InfoCard>
    </div>
  );
}
