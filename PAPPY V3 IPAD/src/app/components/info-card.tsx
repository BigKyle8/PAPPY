import { ReactNode } from "react";
import { InfoBubble } from "./info-bubble";

interface InfoCardProps {
  children: ReactNode;
  className?: string;
  infoContent?: string;
  infoTitle?: string;
  infoPosition?: "top-right" | "below-title";
}

export function InfoCard({ children, className = "", infoContent, infoTitle, infoPosition = "top-right" }: InfoCardProps) {
  return (
    <div
      className={`bg-white rounded-[14px] shadow-sm p-4 relative ${className}`}
      style={{ boxShadow: "0 2px 12px rgba(0, 0, 0, 0.12)" }}
    >
      {infoContent && infoPosition === "top-right" && (
        <div className="absolute top-5 right-5 z-10">
          <InfoBubble content={infoContent} title={infoTitle} />
        </div>
      )}
      {infoContent && infoPosition === "below-title" && (
        <div className="inline-block ml-2 align-middle">
          <InfoBubble content={infoContent} title={infoTitle} />
        </div>
      )}
      {children}
    </div>
  );
}
