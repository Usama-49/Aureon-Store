import { useEffect, useState } from "react";

const COLD_START_MESSAGES = [
  "Waking up the store server...",
  "Free-tier cold start in progress—hang tight!",
  "Syncing catalog, deals & inventory...",
  "Almost ready, setting up your storefront...",
];

export default function Loading() {
  const [showStatus, setShowStatus] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      setShowStatus(true);
    }, 3000);

    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!showStatus) return;

    const cycleTimer = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % COLD_START_MESSAGES.length);
    }, 3000);

    return () => window.clearInterval(cycleTimer);
  }, [showStatus]);

  return (
    <>
      <style>{`
        @keyframes energyFlow {
          0%, 100% {
            transform: scale(0.75);
            opacity: 0.35;
            box-shadow: 0 0 6px rgba(251, 146, 60, 0.25);
          }
          50% {
            transform: scale(1.35);
            opacity: 1;
            box-shadow: 0 0 20px rgba(251, 146, 60, 0.95);
          }
        }

        @keyframes textRiseIn {
          0% {
            opacity: 0;
            transform: translateY(6px);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes shimmerSweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(250%);
          }
        }
      `}</style>

      <div
        role="status"
        aria-live="polite"
        className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center select-none"
      >
        {/* Ambient glow + signature energy dots */}
        <div className="relative flex items-center justify-center py-4 px-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-orange-500/15 blur-xl pointer-events-none"
          />
          <div className="relative flex items-center gap-3.5">
            <span
              className="w-3 h-3 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300"
              style={{ animation: "energyFlow 1.05s ease-in-out infinite" }}
            />
            <span
              className="w-3 h-3 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300"
              style={{ animation: "energyFlow 1.05s ease-in-out 0.18s infinite" }}
            />
            <span
              className="w-3 h-3 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300"
              style={{ animation: "energyFlow 1.05s ease-in-out 0.36s infinite" }}
            />
          </div>
        </div>

        {/* Cold-start status card (appears after 3s) */}
        {showStatus && (
          <div
            className="mt-3 w-full max-w-xs rounded-2xl border border-orange-500/20 bg-neutral-900/70 backdrop-blur-md px-4 py-3 shadow-lg shadow-orange-950/20"
            style={{ animation: "textRiseIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-ping" />
              <p
                key={messageIndex}
                className="text-xs sm:text-sm font-medium text-orange-100/90 tracking-wide"
                style={{ animation: "textRiseIn 0.38s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
              >
                {COLD_START_MESSAGES[messageIndex]}
              </p>
            </div>

            {/* Subtle indeterminate progress sweep */}
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-orange-500/15">
              <div
                className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-orange-400 to-transparent"
                style={{ animation: "shimmerSweep 1.6s ease-in-out infinite" }}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
