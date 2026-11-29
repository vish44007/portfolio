"use client";

import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch by rendering a stable placeholder until mounted
  if (!mounted) {
    return (
      <div
        className="relative inline-flex h-8 w-16 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-1 opacity-80"
        aria-hidden="true"
      >
        <span className="h-6 w-6 rounded-full bg-[var(--accent-gold)]" />
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} celestial mode`}
      onClick={toggleTheme}
      className={`group relative inline-flex h-8.5 w-16.5 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
        isDark
          ? "border-[#E6B84C]/40 bg-[#0c0f1d]/90 shadow-[0_0_12px_rgba(230,184,76,0.25)]"
          : "border-[#1E1650]/30 bg-white/70 shadow-[0_2px_8px_rgba(30,22,80,0.12)]"
      }`}
    >
      {/* Background Icons Container */}
      <div className="flex w-full items-center justify-between px-1.5 text-xs select-none">
        {/* Sun Icon (Light) */}
        <span
          className={`flex h-4 w-4 items-center justify-center transition-all duration-300 ${
            !isDark ? "opacity-0 scale-75" : "text-[#D9AC40]/70 opacity-80 hover:opacity-100"
          }`}
          aria-hidden="true"
        >
          <svg
            className="h-3.5 w-3.5 fill-current"
            viewBox="0 0 24 24"
            stroke="none"
          >
            <circle cx="12" cy="12" r="5" />
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </svg>
        </span>

        {/* Moon Icon (Dark) */}
        <span
          className={`flex h-4 w-4 items-center justify-center transition-all duration-300 ${
            isDark ? "opacity-0 scale-75" : "text-[#1E1650]/70 opacity-80 hover:opacity-100"
          }`}
          aria-hidden="true"
        >
          <svg
            className="h-3.5 w-3.5 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        </span>
      </div>

      {/* Animated Sliding Thumb */}
      <span
        className={`pointer-events-none absolute top-1 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "translate-x-9 bg-gradient-to-tr from-[#E6B84C] to-[#F5D88E] text-[#120e03] shadow-[0_0_10px_rgba(230,184,76,0.6)]"
            : "translate-x-1 bg-gradient-to-tr from-[#1E1650] to-[#392b87] text-[#FAF8F5] shadow-[0_2px_6px_rgba(30,22,80,0.35)]"
        }`}
      >
        {isDark ? (
          // Moon icon inside dark thumb
          <svg
            className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:rotate-12"
            viewBox="0 0 24 24"
          >
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        ) : (
          // Sun icon inside light thumb
          <svg
            className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:rotate-45"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4.5" />
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </svg>
        )}
      </span>
    </button>
  );
}
