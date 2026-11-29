"use client";

import CelestialPlanet from "./CelestialPlanet";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden px-4 sm:px-6 py-16 sm:py-24 z-10">
      <div className="mx-auto max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Hero Typography & Actions (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status Pill Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--accent-gold)] shadow-xs backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]"></span>
              </span>
              <span>Computer Science &amp; Engineering &bull; BIT</span>
              <span className="text-[var(--text-muted)] text-[10px]">✦</span>
            </div>

            {/* Celestial Journal Headline:
                Large elegant serif paired with wide, light sans-serif */}
            <div className="space-y-1">
              <p className="font-sans-celestial text-xs sm:text-sm uppercase tracking-[0.25em] text-[var(--text-muted)] font-medium">
                Celestial Journal &bull; Folio 2026
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] font-serif-celestial text-[var(--text-primary)]">
                Hi, I&apos;m{" "}
                <span className="text-[var(--accent-gold)] italic font-normal">
                  Vishwashree M
                </span>
              </h1>
            </div>

            {/* Thin Divider Line matching reference */}
            <div className="my-5 flex items-center justify-center lg:justify-start gap-3">
              <div className="h-[1px] w-24 bg-[var(--border-subtle)]" />
              <span className="text-[var(--accent-gold)] text-xs">✦</span>
              <div className="h-[1px] w-12 bg-[var(--border-subtle)]" />
              <span className="text-[10px] font-mono tracking-wider text-[var(--text-muted)]">
                → 12.9716° N / 77.5946° E
              </span>
            </div>

            {/* Requested Introduction Change */}
            <p className="font-sans-celestial text-xl sm:text-2xl md:text-3xl font-light tracking-wide text-[var(--text-primary)]">
              CS student exploring to discover her niche
            </p>

            {/* Supporting description */}
            <p className="mt-4 max-w-xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light mx-auto lg:mx-0">
              Crafting responsive, clean, and intuitive web applications with modern
              frontend frameworks and thoughtful software design.
            </p>

            {/* Outlined Pill Buttons with Arrows */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 rounded-full border border-[var(--border-focus)] bg-[var(--card-bg)] px-7 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-xs backdrop-blur-md transition-all duration-300 hover:bg-[var(--pill-hover-bg)] hover:text-[var(--pill-hover-text)] hover:shadow-md hover:scale-102 active:scale-98"
              >
                <span>View my work</span>
                <span className="transition-transform duration-200 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-transparent px-7 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--border-focus)] hover:bg-[var(--card-bg)] hover:scale-102 active:scale-98"
              >
                <span>Contact me</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Tech Highlight Pills with delicate dots */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-medium text-[var(--text-secondary)]">
              <span className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"></span>
                React &amp; Next.js
              </span>
              <span className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7FA8FF]"></span>
                TypeScript
              </span>
              <span className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-celestial)]"></span>
                Tailwind CSS
              </span>
              <span className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                Python
              </span>
            </div>
          </div>

          {/* Right Column: Rotating Celestial Planet Line Art (5 cols) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <CelestialPlanet className="transform hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
