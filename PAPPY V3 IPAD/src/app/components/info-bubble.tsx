import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";

interface InfoBubbleProps {
  content: string;
  title?: string;
}

export function InfoBubble({ content, title }: InfoBubbleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (bubbleRef.current && !bubbleRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={bubbleRef}>
      {/* Info Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => {
          // Only close on mouse leave if not clicked (for touch devices)
          setTimeout(() => {
            if (!bubbleRef.current?.matches(':hover')) {
              setIsOpen(false);
            }
          }, 100);
        }}
        className="w-9 h-9 rounded-full bg-transparent hover:bg-[#6B6F76]/8 transition-colors duration-150 flex items-center justify-center group"
        aria-label="More information"
      >
        <Info
          className="w-5 h-5 text-[#6B6F76] group-hover:text-[#5daf9e] transition-colors duration-150"
          strokeWidth={1.8}
        />
      </button>

      {/* Tooltip */}
      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 w-[400px] bg-white rounded-[16px] p-6 z-50 animate-fadeIn"
          style={{
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)",
          }}
        >
          {title && (
            <h4 className="text-[18px] font-semibold text-[#1E1E1E] mb-3">
              {title}
            </h4>
          )}
          <p className="text-[16px] text-[#6B6F76] leading-relaxed">
            {content}
          </p>

          {/* Tooltip Arrow */}
          <div
            className="absolute -top-2 right-3 w-4 h-4 bg-white rotate-45"
            style={{
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)",
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 180ms ease-out forwards;
        }
      `}</style>
    </div>
  );
}
