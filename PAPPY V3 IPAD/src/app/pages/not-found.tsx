import { useNavigate } from "react-router";
import { MobileContainer } from "../components/mobile-container";
import { AlertCircle } from "lucide-react";

export function NotFound() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-16 h-16 rounded-full bg-[#D96C6C]/10 flex items-center justify-center mb-6">
          <AlertCircle className="w-8 h-8 text-[#D96C6C]" strokeWidth={2} />
        </div>
        <h1 className="text-[24px] font-bold text-[#1E1E1E] mb-2">
          Page Not Found
        </h1>
        <p className="text-[14px] text-[#6B6F76] text-center mb-8">
          The page you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate("/")}
          className="h-12 px-8 bg-[#5daf9e] text-white rounded-[10px] font-medium hover:bg-[#3D7158] transition-colors"
        >
          Go Home
        </button>
      </div>
    </MobileContainer>
  );
}
