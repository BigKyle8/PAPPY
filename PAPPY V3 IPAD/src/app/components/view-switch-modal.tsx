import { useNavigate } from "react-router";
import { User, Heart, X } from "lucide-react";

interface ViewSwitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: "my-health" | "care-partner";
}

export function ViewSwitchModal({ isOpen, onClose, currentView }: ViewSwitchModalProps) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleViewSwitch = (view: "my-health" | "care-partner") => {
    navigate(`/${view}`);
    onClose();
  };

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
        <div
          className="bg-white rounded-[32px] p-12 max-w-[900px] w-full relative"
          style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)" }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#F7F8F6] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center"
          >
            <X className="w-6 h-6 text-[#6B6F76]" />
          </button>

          {/* Modal Title */}
          <h2 className="text-[36px] font-bold text-[#1E1E1E] text-center mb-4">
            Choose View
          </h2>
          <p className="text-[20px] text-[#6B6F76] text-center mb-12">
            Switch between personal health tracking and care partner support
          </p>

          {/* View Options */}
          <div className="grid grid-cols-2 gap-8">
            {/* My Health View */}
            <button
              onClick={() => handleViewSwitch("my-health")}
              className={`bg-white rounded-[24px] p-10 border-2 transition-all duration-200 text-left ${
                currentView === "my-health"
                  ? "border-[#5daf9e] shadow-lg"
                  : "border-[#E5E5E5] hover:border-[#5daf9e]/50 hover:shadow-md"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-[#5daf9e]/10 flex items-center justify-center mb-6">
                  <User className="w-12 h-12 text-[#5daf9e]" strokeWidth={2} />
                </div>
                <h3 className="text-[26px] font-semibold text-[#1E1E1E] mb-3">
                  My Health View
                </h3>
                <p className="text-[18px] text-[#6B6F76] leading-relaxed">
                  Track daily health patterns and symptom insights
                </p>
              </div>
            </button>

            {/* Care Partner View */}
            <button
              onClick={() => handleViewSwitch("care-partner")}
              className={`bg-white rounded-[24px] p-10 border-2 transition-all duration-200 text-left ${
                currentView === "care-partner"
                  ? "border-[#5daf9e] shadow-lg"
                  : "border-[#E5E5E5] hover:border-[#5daf9e]/50 hover:shadow-md"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-[#5daf9e]/10 flex items-center justify-center mb-6">
                  <Heart className="w-12 h-12 text-[#5daf9e]" strokeWidth={2} />
                </div>
                <h3 className="text-[26px] font-semibold text-[#1E1E1E] mb-3">
                  Care Partner View
                </h3>
                <p className="text-[18px] text-[#6B6F76] leading-relaxed">
                  Monitor trends and provide support
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
