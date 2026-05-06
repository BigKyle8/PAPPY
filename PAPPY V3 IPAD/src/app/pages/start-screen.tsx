import { useNavigate } from "react-router";
import { MobileContainer } from "../components/mobile-container";
import { User, Heart } from "lucide-react";

export function StartScreen() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* App Title */}
        <div className="text-center mb-32">
          <h1 className="text-[64px] font-bold text-[#1E1E1E] tracking-tight mb-6">
            PAPPY
          </h1>
          <p className="text-[24px] text-[#6B6F76] leading-relaxed max-w-[700px]">
            Personal Aid for Parkinson's Progress & Yield
          </p>
        </div>

        {/* Choose View */}
        <div className="w-full max-w-[900px]">
          <p className="text-center text-[30px] text-[#1E1E1E] font-medium mb-16">
            Choose your view
          </p>

          {/* My Health View Button */}
          <button
            onClick={() => navigate("/my-health")}
            className="w-full bg-white rounded-[28px] p-14 mb-10 shadow-sm hover:shadow-md transition-shadow text-left"
            style={{ boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}
          >
            <div className="flex items-start gap-10">
              <div className="w-28 h-28 rounded-full bg-[#5daf9e] flex items-center justify-center flex-shrink-0">
                <User className="w-14 h-14 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h2 className="text-[32px] font-semibold text-[#1E1E1E] mb-4">
                  My Health View
                </h2>
                <p className="text-[22px] text-[#6B6F76] leading-relaxed">
                  Track your personal patterns and insights.
                </p>
              </div>
            </div>
          </button>

          {/* Care Partner View Button */}
          <button
            onClick={() => navigate("/care-partner")}
            className="w-full bg-white rounded-[28px] p-14 shadow-sm hover:shadow-md transition-shadow text-left"
            style={{ boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}
          >
            <div className="flex items-start gap-10">
              <div className="w-28 h-28 rounded-full bg-[#5daf9e] flex items-center justify-center flex-shrink-0">
                <Heart className="w-14 h-14 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h2 className="text-[32px] font-semibold text-[#1E1E1E] mb-4">
                  Care Partner View
                </h2>
                <p className="text-[22px] text-[#6B6F76] leading-relaxed">
                  Stay informed and provide support.
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </MobileContainer>
  );
}
