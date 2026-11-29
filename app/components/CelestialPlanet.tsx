"use client";

import { useTheme } from "../context/ThemeContext";

interface CelestialPlanetProps {
  className?: string;
}

export default function CelestialPlanet({ className = "" }: CelestialPlanetProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color theme: deep indigo in light mode, gold in dark mode
  const strokeColor = isDark ? "#E6B84C" : "#1E1650";
  const glowColor = isDark ? "rgba(230, 184, 76, 0.4)" : "rgba(30, 22, 80, 0.25)";

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Outer wrapper with subtle float */}
      <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px]">
        {/* SVG containing the celestial sphere, orbit rings, dots, and stars */}
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="planetGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={isDark ? "rgba(230,184,76,0.15)" : "rgba(200,176,236,0.5)"} />
              <stop offset="80%" stopColor={isDark ? "rgba(230,184,76,0.03)" : "rgba(224,180,192,0.1)"} />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="celestialShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={strokeColor} floodOpacity={isDark ? 0.4 : 0.2} />
            </filter>
          </defs>

          {/* Background Ambient Glow */}
          <circle cx="250" cy="250" r="140" fill="url(#planetGlow)" />

          {/* ========================================================
              SLOWLY ROTATING ORBIT GROUP
             ======================================================== */}
          <g className="animate-spin-celestial" style={{ transformOrigin: "250px 250px" }}>
            {/* Solid Elliptical Orbit Ring */}
            <ellipse
              cx="250"
              cy="250"
              rx="210"
              ry="75"
              transform="rotate(-28 250 250)"
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeOpacity={isDark ? "0.6" : "0.55"}
              filter="url(#celestialShadow)"
            />

            {/* Dashed Elliptical Orbit Ring */}
            <ellipse
              cx="250"
              cy="250"
              rx="185"
              ry="65"
              transform="rotate(32 250 250)"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeDasharray="6 6"
              strokeOpacity={isDark ? "0.75" : "0.7"}
            />

            {/* Satellite Node 1 (on solid orbit) */}
            <g transform="rotate(-28 250 250)">
              <circle
                cx="460"
                cy="250"
                r="7"
                fill={isDark ? "#FFFDF5" : "#1E1650"}
                stroke={strokeColor}
                strokeWidth="2"
              />
              <circle
                cx="460"
                cy="250"
                r="12"
                stroke={strokeColor}
                strokeWidth="0.75"
                strokeOpacity="0.4"
              />
            </g>

            {/* Satellite Node 2 (on dashed orbit) */}
            <g transform="rotate(32 250 250)">
              <circle
                cx="65"
                cy="250"
                r="5"
                fill={isDark ? "#E6B84C" : "#FAF8F5"}
                stroke={strokeColor}
                strokeWidth="1.8"
              />
              <circle
                cx="390"
                cy="275"
                r="3.5"
                fill={strokeColor}
              />
            </g>

            {/* Small Orbit Dot 3 */}
            <circle
              cx="110"
              cy="180"
              r="2.5"
              fill={strokeColor}
              opacity="0.8"
            />
          </g>

          {/* ========================================================
              CENTRAL PLANET SPHERE (with thin latitude / meridian lines)
             ======================================================== */}
          {/* Planet Outline */}
          <circle
            cx="250"
            cy="250"
            r="82"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeOpacity={isDark ? "0.85" : "0.8"}
            fill={isDark ? "rgba(10, 12, 22, 0.6)" : "rgba(250, 245, 255, 0.4)"}
          />

          {/* Planet Inner Latitude / Meridian Curved Lines */}
          <ellipse
            cx="250"
            cy="250"
            rx="42"
            ry="82"
            stroke={strokeColor}
            strokeWidth="1.0"
            strokeOpacity={isDark ? "0.4" : "0.35"}
          />
          <ellipse
            cx="250"
            cy="250"
            rx="82"
            ry="34"
            stroke={strokeColor}
            strokeWidth="1.0"
            strokeOpacity={isDark ? "0.4" : "0.35"}
          />
          <line
            x1="250"
            y1="168"
            x2="250"
            y2="332"
            stroke={strokeColor}
            strokeWidth="0.8"
            strokeDasharray="3 3"
            strokeOpacity={isDark ? "0.5" : "0.4"}
          />

          {/* ========================================================
              FOUR-POINT CELESTIAL SPARKLE STARS
             ======================================================== */}
          {/* Top-Right Star */}
          <g transform="translate(410, 120)">
            <path
              d="M0 -14 C0 -4 4 0 14 0 C4 0 0 4 0 14 C0 4 -4 0 -14 0 C-4 0 0 -4 0 -14 Z"
              fill={strokeColor}
              opacity={isDark ? "0.85" : "0.75"}
            />
          </g>

          {/* Bottom-Left Star Pair */}
          <g transform="translate(85, 360)">
            <path
              d="M0 -10 C0 -3 3 0 10 0 C3 0 0 3 0 10 C0 3 -3 0 -10 0 C-3 0 0 -3 0 -10 Z"
              fill={strokeColor}
              opacity={isDark ? "0.9" : "0.8"}
            />
          </g>
          <g transform="translate(115, 375)">
            <path
              d="M0 -6 C0 -2 2 0 6 0 C2 0 0 2 0 6 C0 2 -2 0 -6 0 C-2 0 0 -2 0 -6 Z"
              fill={strokeColor}
              opacity={isDark ? "0.7" : "0.6"}
            />
          </g>

          {/* Diamond Accent */}
          <g transform="translate(425, 290)">
            <polygon
              points="0,-6 6,0 0,6 -6,0"
              stroke={strokeColor}
              strokeWidth="1.2"
              fill="none"
              opacity={isDark ? "0.7" : "0.6"}
            />
          </g>

          {/* Celestial Coordinate Labels matching reference */}
          <text
            x="320"
            y="95"
            fill={strokeColor}
            fontSize="10"
            fontFamily="monospace"
            letterSpacing="1.5"
            opacity={isDark ? "0.6" : "0.55"}
          >
            → 51.11010
          </text>
          <text
            x="360"
            y="410"
            fill={strokeColor}
            fontSize="10"
            fontFamily="monospace"
            letterSpacing="1.5"
            opacity={isDark ? "0.6" : "0.55"}
          >
            → 17.03345
          </text>
        </svg>
      </div>
    </div>
  );
}
