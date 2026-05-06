import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router";

const INACTIVITY_TIMEOUT = 100000; // 100 seconds (between 90-120 as requested)
const FADE_DURATION = 400; // 400ms fade transition

export function InactivityReset() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isFading, setIsFading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const fadeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    // Clear existing timers
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (fadeTimeoutRef.current) {
      clearTimeout(fadeTimeoutRef.current);
    }

    // Reset fade state
    setIsFading(false);

    // Don't set timer if we're already on the start screen
    if (location.pathname === "/") {
      return;
    }

    // Set new inactivity timer
    timeoutRef.current = setTimeout(() => {
      // Start fade transition
      setIsFading(true);

      // Navigate after fade completes
      fadeTimeoutRef.current = setTimeout(() => {
        navigate("/");
        setIsFading(false);
      }, FADE_DURATION);
    }, INACTIVITY_TIMEOUT);
  };

  useEffect(() => {
    // List of events that indicate user activity
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "click",
    ];

    // Throttle mousemove to avoid too frequent resets
    let mouseMoveTimeout: NodeJS.Timeout | null = null;
    const handleMouseMove = () => {
      if (!mouseMoveTimeout) {
        mouseMoveTimeout = setTimeout(() => {
          resetTimer();
          mouseMoveTimeout = null;
        }, 1000); // Only reset once per second for mouse moves
      }
    };

    const handleActivity = (event: Event) => {
      if (event.type === "mousemove") {
        handleMouseMove();
      } else {
        resetTimer();
      }
    };

    // Add event listeners
    events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });

    // Initialize timer
    resetTimer();

    // Cleanup
    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current);
      }
      if (mouseMoveTimeout) {
        clearTimeout(mouseMoveTimeout);
      }
    };
  }, [location.pathname]); // Reset when location changes

  // Render fade overlay when transitioning
  if (!isFading) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/10 pointer-events-none z-[100]"
      style={{
        animation: "fadeIn 400ms ease-in-out forwards",
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
