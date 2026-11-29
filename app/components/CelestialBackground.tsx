"use client";

import { useTheme } from "../context/ThemeContext";

export default function CelestialBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Pre-calculated star positions for dark mode twinkle
  const goldStars = [
    { top: "8%", left: "14%", size: 12, delay: "0s", duration: "4.2s" },
    { top: "18%", left: "82%", size: 16, delay: "1.4s", duration: "5.1s" },
    { top: "28%", left: "26%", size: 8, delay: "0.8s", duration: "3.8s" },
    { top: "42%", left: "74%", size: 14, delay: "2.1s", duration: "4.8s" },
    { top: "56%", left: "12%", size: 10, delay: "1.7s", duration: "4.4s" },
    { top: "68%", left: "88%", size: 14, delay: "0.4s", duration: "5.5s" },
    { top: "78%", left: "34%", size: 11, delay: "2.6s", duration: "4.0s" },
    { top: "86%", left: "64%", size: 9, delay: "1.2s", duration: "4.6s" },
    { top: "22%", left: "50%", size: 10, delay: "3.1s", duration: "5.0s" },
    { top: "62%", left: "45%", size: 8, delay: "1.9s", duration: "3.9s" },
    { top: "92%", left: "18%", size: 12, delay: "0.2s", duration: "4.7s" },
    { top: "12%", left: "68%", size: 10, delay: "2.4s", duration: "4.3s" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* ========================================================
          DARK MODE BACKGROUND LAYER (assets/stardust.png + gold stars)
          Cross-fades in 0.5s
         ======================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#05060A",
          backgroundImage: "url('/assets/stardust.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[0.5px]" />

        {/* Slowly twinkling gold stars */}
        {goldStars.map((star, idx) => (
          <div
            key={`gold-star-${idx}`}
            className="absolute animate-twinkle-gold"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full text-[#E6B84C] drop-shadow-[0_0_6px_rgba(230,184,76,0.8)] fill-current"
            >
              <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* ========================================================
          LIGHT MODE BACKGROUND LAYER (Grainy lavender to dusty pink + line art)
          Cross-fades in 0.5s
         ======================================================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          !isDark ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(135deg, #C8B0EC 0%, #D4BFE8 35%, #DCB7D2 70%, #E0B4C0 100%)",
        }}
      >
        {/* SVG Grain Texture for soft tactile journal feel */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35 mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="celestial-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#celestial-grain)" />
        </svg>

        {/* Subtle grid lines matching reference */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(30, 22, 80, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 22, 80, 0.25) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Floating line-art 4-point stars in light mode */}
        <div className="absolute top-[12%] left-[8%] text-[#1E1650]/30 w-5 h-5 animate-pulse">
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
          </svg>
        </div>
        <div className="absolute top-[35%] left-[88%] text-[#1E1650]/25 w-7 h-7 animate-pulse" style={{ animationDelay: "1.5s" }}>
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
          </svg>
        </div>
        <div className="absolute bottom-[20%] left-[14%] text-[#1E1650]/20 w-4 h-4 animate-pulse" style={{ animationDelay: "2.8s" }}>
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
          </svg>
        </div>
        <div className="absolute bottom-[10%] right-[22%] text-[#1E1650]/25 w-6 h-6 animate-pulse" style={{ animationDelay: "0.7s" }}>
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
