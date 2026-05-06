import { useState } from "react";
import { InfoCard } from "../../components/info-card";
import { Bell, AlertTriangle, Eye, Settings as SettingsIcon, ChevronRight } from "lucide-react";

export function MyHealthSettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);
  const [dataSharing, setDataSharing] = useState(true);

  return (
    <div className="px-5 py-6 pb-24 space-y-6">
      {/* Header */}
      <div className="mb-2">
        <h1 className="text-[28px] font-bold text-[#1E1E1E]">Settings</h1>
        <p className="text-[14px] text-[#6B6F76] mt-1">
          Customize your experience
        </p>
      </div>

      {/* Notifications */}
      <InfoCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#5daf9e]/10 flex items-center justify-center">
            <Bell className="w-5 h-5 text-[#5daf9e]" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Notifications
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Medication reminders</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Get notified when it's time for your medication
              </p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                notifications ? "bg-[#5daf9e]" : "bg-[#E5E5E5]"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                  notifications ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Daily insights</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Receive your daily insight each morning
              </p>
            </div>
            <button className="w-12 h-7 rounded-full bg-[#5daf9e] transition-colors relative">
              <div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-sm" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Challenge updates</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Track your weekly challenge progress
              </p>
            </div>
            <button className="w-12 h-7 rounded-full bg-[#5daf9e] transition-colors relative">
              <div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-sm" />
            </button>
          </div>
        </div>
      </InfoCard>

      {/* Emergency Alerts */}
      <InfoCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#D96C6C]/10 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-[#D96C6C]" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Emergency Alerts
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Fall detection</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Alert care partner if fall is detected
              </p>
            </div>
            <button
              onClick={() => setEmergencyAlerts(!emergencyAlerts)}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                emergencyAlerts ? "bg-[#D96C6C]" : "bg-[#E5E5E5]"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                  emergencyAlerts ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Emergency contact</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Sarah Johnson • (555) 123-4567
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B6F76]" />
          </div>
        </div>
      </InfoCard>

      {/* Data Visibility */}
      <InfoCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#E6A94B]/10 flex items-center justify-center">
            <Eye className="w-5 h-5 text-[#E6A94B]" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Data Visibility
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Share with care partner</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Allow care partner to view your health data
              </p>
            </div>
            <button
              onClick={() => setDataSharing(!dataSharing)}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                dataSharing ? "bg-[#5daf9e]" : "bg-[#E5E5E5]"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                  dataSharing ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Manage permissions</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Control what data is shared
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B6F76]" />
          </div>
        </div>
      </InfoCard>

      {/* Accessibility */}
      <InfoCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#6B6F76]/10 flex items-center justify-center">
            <SettingsIcon className="w-5 h-5 text-[#6B6F76]" strokeWidth={2} />
          </div>
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Accessibility
          </h3>
        </div>

        <div className="space-y-4">
          <button className="flex items-center justify-between w-full text-left">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Text size</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">Standard</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B6F76]" />
          </button>

          <button className="flex items-center justify-between w-full text-left pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Voice commands</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">
                Enable voice control
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B6F76]" />
          </button>

          <button className="flex items-center justify-between w-full text-left pt-4 border-t border-[#F7F8F6]">
            <div className="flex-1">
              <p className="text-[16px] text-[#1E1E1E]">Haptic feedback</p>
              <p className="text-[13px] text-[#6B6F76] mt-1">Enabled</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6B6F76]" />
          </button>
        </div>
      </InfoCard>
    </div>
  );
}
