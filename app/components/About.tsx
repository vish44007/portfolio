"use client";

import React from "react";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 sm:px-6 py-20 z-10">
      <div className="mx-auto max-w-6xl">
        {/* ========================================================
            SECTION HEADER
           ======================================================== */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold)] shadow-xs backdrop-blur-md">
            <span>✦</span>
            <span>Field Notes &amp; Technical Log</span>
            <span>✦</span>
          </div>

          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight font-serif-celestial drop-shadow-sm">
            About Me &amp; Technical Skills
          </h2>

          <div className="mx-auto mt-3 h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent" />

          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[var(--text-secondary)] font-light">
            Handwritten observations, academic roots, and the software craft I cultivate daily.
          </p>
        </div>

        {/* ========================================================
            1. LARGE SPIRAL-BOUND NOTEPAD (About Me)
            Text sits neatly on ruled lines
           ======================================================== */}
        <div className="mx-auto max-w-4xl mb-16">
          <div
            className="sticky-note-card relative rounded-2xl sm:rounded-3xl p-6 sm:p-10 pt-12 sm:pt-14 ruled-paper-pattern border border-[#D6C4B4]/60"
            style={{
              transform: "rotate(-0.8deg)",
              color: "#362215",
            }}
          >
            {/* Spiral Rings Header across the top */}
            <div className="absolute -top-5 left-0 right-0 flex justify-around px-8 sm:px-14 pointer-events-none select-none">
              {[...Array(7)].map((_, i) => (
                <div key={`spiral-ring-${i}`} className="relative flex flex-col items-center">
                  {/* Punch Hole */}
                  <div
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#20150D]/85 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]"
                    style={{ marginTop: "14px" }}
                  />

                  {/* Wire Coil SVG */}
                  <svg
                    className="absolute -top-1 w-5 sm:w-6 h-10 sm:h-11 drop-shadow-[0_3px_2px_rgba(30,15,5,0.4)]"
                    viewBox="0 0 24 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id={`wireGrad-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D8B190" />
                        <stop offset="35%" stopColor="#8C6344" />
                        <stop offset="70%" stopColor="#4A311F" />
                        <stop offset="100%" stopColor="#9C7352" />
                      </linearGradient>
                    </defs>
                    {/* Elliptical metallic spiral loop */}
                    <path
                      d="M12 42 C6 38 4 24 5 12 C6 4 10 2 13 2 C16 2 20 5 19 14 C18 24 16 38 12 42 Z"
                      stroke={`url(#wireGrad-${i})`}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {/* Metallic wire highlight */}
                    <path
                      d="M8 10 C9 5 12 4 14 5"
                      stroke="#FFF0E0"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </div>
              ))}
            </div>

            {/* Note Header Title & Entry Stamp */}
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#C7AF9A]/40 pb-3 mb-6">
              <div>
                <h3 className="font-handwritten text-3xl sm:text-4xl font-bold tracking-tight text-[#301C0F]">
                  Field Notes: About Me
                </h3>
                <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#7A583E] mt-0.5">
                  Bangalore Institute of Technology (BIT) &bull; Computer Science &amp; Engineering
                </p>
              </div>

              {/* Journal Date Stamp */}
              <div className="inline-flex items-center gap-1.5 rounded-md border border-[#BFA48E]/50 bg-[#F4E8DC]/80 px-2.5 py-1 text-xs font-mono font-bold text-[#5C3D26] shadow-2xs">
                <span>✦</span>
                <span>ENTRY: 2026</span>
              </div>
            </div>

            {/* Ruled Lines Content Block - calibrated so text baselines sit on ruled lines */}
            <div
              className="space-y-0 text-base sm:text-lg font-normal text-[#382315]"
              style={{
                lineHeight: "32px",
                paddingTop: "2px",
              }}
            >
              <p style={{ lineHeight: "32px", margin: 0, marginBottom: "32px" }}>
                I am a Computer Science &amp; Engineering student at Bangalore Institute of Technology (BIT) exploring to discover my niche across modern software systems.
              </p>

              {/* Highlight Quote sitting on the lines */}
              <div
                className="rounded-xl border border-[#D5B8A2] bg-[#F7EFE6]/90 p-4 font-medium text-[#2E180B] shadow-2xs"
                style={{
                  lineHeight: "32px",
                  marginBottom: "32px",
                }}
              >
                ✨ <strong className="font-semibold text-[#201006]">Design &amp; Architecture:</strong> I like designing things in general — whether it&apos;s crafting thoughtful user interfaces, visual layouts, or finding elegant solutions to complex coding challenges.
              </div>

              <p style={{ lineHeight: "32px", margin: 0, marginBottom: "32px" }}>
                My technical focus spans modern React architectures, Next.js App Router, responsive styling with Tailwind CSS, and algorithmic problem solving in Python.
              </p>

              <p style={{ lineHeight: "32px", margin: 0 }}>
                Driven by curiosity, I enjoy bridging intuitive visual design with clean, scalable full-stack web engineering.
              </p>
            </div>

            {/* Quick Details Badges */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[#C7AF9A]/50 pt-6">
              <div className="rounded-xl bg-[#F6ECE0]/90 p-3 border border-[#DEC4AE]">
                <span className="block text-[11px] uppercase font-bold tracking-wider text-[#7A5B44]">
                  College
                </span>
                <span className="font-bold text-[#2A170B] text-sm sm:text-base">BIT Bangalore</span>
              </div>

              <div className="rounded-xl bg-[#F6ECE0]/90 p-3 border border-[#DEC4AE]">
                <span className="block text-[11px] uppercase font-bold tracking-wider text-[#7A5B44]">
                  Discipline
                </span>
                <span className="font-bold text-[#8C4E20] text-sm sm:text-base">CSE</span>
              </div>

              <div className="rounded-xl bg-[#F6ECE0]/90 p-3 border border-[#DEC4AE]">
                <span className="block text-[11px] uppercase font-bold tracking-wider text-[#7A5B44]">
                  Location
                </span>
                <span className="font-bold text-[#2A170B] text-sm sm:text-base">Bangalore, IN</span>
              </div>

              <div className="rounded-xl bg-[#F6ECE0]/90 p-3 border border-[#DEC4AE]">
                <span className="block text-[11px] uppercase font-bold tracking-wider text-[#7A5B44]">
                  Status
                </span>
                <span className="font-bold text-[#2E6B3E] text-sm sm:text-base flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  Active Coder
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            2. TECHNICAL SKILLS SECTION
            Three Distinct Sticky Notes alternating:
            (a) Grid paper held by tape
            (b) Torn spiral page with dot grid
            (c) Layered note with a paperclip
           ======================================================== */}
        <div className="mb-8 text-center">
          <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[var(--accent-gold)]">
            Technical Arsenal
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif-celestial">
            Skills by Category
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-start">
          {/* ----------------------------------------------------
              NOTE (a): Grid paper held by washi tape
              (Category 1: Frontend & UI Design)
             ---------------------------------------------------- */}
          <div
            className="sticky-note-card relative rounded-2xl p-6 sm:p-7 pt-10 grid-paper-pattern border border-[#D8C7B7]/70"
            style={{
              transform: "rotate(1.2deg)",
              color: "#362215",
            }}
          >
            {/* Washi Tape Strip at top center */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-7 pointer-events-none select-none z-20">
              <svg
                viewBox="0 0 130 30"
                className="w-full h-full drop-shadow-[0_2px_3px_rgba(40,20,10,0.25)]"
                preserveAspectRatio="none"
              >
                {/* Washi tape with serrated jagged edges */}
                <path
                  d="M 6 0 
                     L 124 0 
                     L 128 5 L 124 10 L 129 15 L 124 20 L 128 25 L 124 30
                     L 6 30 
                     L 2 25 L 6 20 L 1 15 L 6 10 L 2 5 Z"
                  fill="rgba(224, 186, 170, 0.88)"
                  stroke="rgba(195, 155, 138, 0.5)"
                  strokeWidth="0.8"
                />
                {/* Subtle washi tape fiber texture line */}
                <line x1="8" y1="15" x2="122" y2="15" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>

            {/* Note Title */}
            <div className="border-b border-[#C8AF99]/40 pb-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8C5228] uppercase tracking-wider">
                  Category #01
                </span>
                <span className="text-[#A26D45] text-xs">✦ ✦ ✦</span>
              </div>
              <h4 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#321C0E]">
                Frontend &amp; UI Design
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-[#664630] mb-5 leading-relaxed font-sans">
              Modern client-side engineering with responsive architectures and refined interactions.
            </p>

            {/* Skills List as Journal Stamps */}
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "HTML5",
                "CSS3",
                "JavaScript (ES6+)",
                "Responsive Layouts",
              ].map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D2B9A4] bg-[#FFFBF4] px-2.5 py-1 text-xs font-bold text-[#3C2415] shadow-2xs transition-all hover:bg-[#F5E6D8] hover:border-[#B58C6D]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8C5228]" />
                  {skill}
                </span>
              ))}
            </div>

            {/* Note Footer */}
            <div className="mt-6 border-t border-[#C8AF99]/40 pt-3 flex items-center justify-between text-[11px] font-mono text-[#7A5B44]">
              <span>Grid Paper 20x20</span>
              <span>Pinned with Tape</span>
            </div>
          </div>

          {/* ----------------------------------------------------
              NOTE (b): Torn spiral page with dot grid
              (Category 2: Backend & Systems)
             ---------------------------------------------------- */}
          <div
            className="sticky-note-card relative rounded-b-2xl p-6 sm:p-7 pt-10 dot-paper-pattern border-x border-b border-[#D8C7B7]/70"
            style={{
              transform: "rotate(-1.4deg)",
              color: "#362215",
            }}
          >
            {/* Torn Spiral Perforations at Top Edge */}
            <div className="absolute -top-3 left-0 right-0 h-6 pointer-events-none select-none overflow-hidden z-20">
              <svg
                viewBox="0 0 320 24"
                className="w-full h-full drop-shadow-[0_2px_2px_rgba(40,20,10,0.18)]"
                preserveAspectRatio="none"
              >
                {/* Perforated torn paper edge with teardrop holes */}
                <path
                  d="M 0,24 
                     L 0,14 
                     C 6,14 10,10 10,5 C 10,0 16,0 16,5 C 16,10 20,14 26,14
                     C 32,14 36,10 36,5 C 36,0 42,0 42,5 C 42,10 46,14 52,14
                     C 58,14 62,10 62,5 C 62,0 68,0 68,5 C 68,10 72,14 78,14
                     C 84,14 88,10 88,5 C 88,0 94,0 94,5 C 94,10 98,14 104,14
                     C 110,14 114,10 114,5 C 114,0 120,0 120,5 C 120,10 124,14 130,14
                     C 136,14 140,10 140,5 C 140,0 146,0 146,5 C 146,10 150,14 156,14
                     C 162,14 166,10 166,5 C 166,0 172,0 172,5 C 172,10 176,14 182,14
                     C 188,14 192,10 192,5 C 192,0 198,0 198,5 C 198,10 202,14 208,14
                     C 214,14 218,10 218,5 C 218,0 224,0 224,5 C 224,10 228,14 234,14
                     C 240,14 244,10 244,5 C 244,0 250,0 250,5 C 250,10 254,14 260,14
                     C 266,14 270,10 270,5 C 270,0 276,0 276,5 C 276,10 280,14 286,14
                     C 292,14 296,10 296,5 C 296,0 302,0 302,5 C 302,10 306,14 312,14
                     L 320,14 L 320,24 Z"
                  fill="#FBF2EA"
                />
              </svg>
            </div>

            {/* Note Title */}
            <div className="border-b border-[#C8AF99]/40 pb-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8C5228] uppercase tracking-wider">
                  Category #02
                </span>
                <span className="text-[#A26D45] text-xs">✦ ✦ ✦</span>
              </div>
              <h4 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#321C0E]">
                Backend &amp; Systems
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-[#664630] mb-5 leading-relaxed font-sans">
              Algorithmic foundations, data persistence, and API logic powering web solutions.
            </p>

            {/* Skills List */}
            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "Node.js",
                "REST APIs",
                "SQL",
                "Algorithms",
                "Data Structures",
                "Object-Oriented Design",
              ].map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D2B9A4] bg-[#FFFDF8] px-2.5 py-1 text-xs font-bold text-[#3C2415] shadow-2xs transition-all hover:bg-[#F5E6D8] hover:border-[#B58C6D]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#356B48]" />
                  {skill}
                </span>
              ))}
            </div>

            {/* Note Footer */}
            <div className="mt-6 border-t border-[#C8AF99]/40 pt-3 flex items-center justify-between text-[11px] font-mono text-[#7A5B44]">
              <span>Dot Matrix 18x18</span>
              <span>Torn Spiral Sheet</span>
            </div>
          </div>

          {/* ----------------------------------------------------
              NOTE (c): Layered note with a paperclip
              (Category 3: Workflow & Tooling)
             ---------------------------------------------------- */}
          <div className="relative">
            {/* Underneath Backing Sheet (Kraft tone, offset rotation) */}
            <div
              className="absolute inset-0 rounded-2xl bg-[#E2CDBE] border border-[#CCAFA0] shadow-md pointer-events-none"
              style={{
                transform: "rotate(3.2deg) translate(4px, 4px)",
              }}
            />

            {/* Top Front Note */}
            <div
              className="sticky-note-card relative rounded-2xl p-6 sm:p-7 pt-10 ruled-paper-pattern border border-[#D8C7B7]/70"
              style={{
                transform: "rotate(-0.9deg)",
                color: "#362215",
              }}
            >
              {/* Paperclip clipping the top edge */}
              <div className="absolute -top-4 left-7 w-6 h-12 pointer-events-none select-none z-30">
                <svg
                  viewBox="0 0 28 54"
                  className="w-full h-full drop-shadow-[0_2px_3px_rgba(20,10,5,0.45)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="clipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C49B75" />
                      <stop offset="40%" stopColor="#7E5536" />
                      <stop offset="80%" stopColor="#412716" />
                      <stop offset="100%" stopColor="#8C6344" />
                    </linearGradient>
                  </defs>

                  {/* Outer paperclip loop */}
                  <path
                    d="M 6 18 L 6 42 C 6 49 22 49 22 42 L 22 8 C 22 2 12 2 12 8 L 12 36 C 12 40 18 40 18 36 L 18 16"
                    stroke="url(#clipGradient)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Clip metallic highlight */}
                  <path
                    d="M 7 24 L 7 40 C 7 44 14 44 14 41"
                    stroke="#FFF0DF"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </div>

              {/* Note Title */}
              <div className="border-b border-[#C8AF99]/40 pb-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#8C5228] uppercase tracking-wider">
                    Category #03
                  </span>
                  <span className="text-[#A26D45] text-xs">✦ ✦ ✦</span>
                </div>
                <h4 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#321C0E]">
                  Tools &amp; Workflow
                </h4>
              </div>

              <p className="text-xs sm:text-sm text-[#664630] mb-5 leading-relaxed font-sans">
                Version control, development tooling, and modern workflow practices.
              </p>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {[
                  "Git & GitHub",
                  "VS Code",
                  "UI/UX Design",
                  "Component Design",
                  "Web Performance",
                  "Vercel",
                  "Testing & Debugging",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D2B9A4] bg-[#FFFBF4] px-2.5 py-1 text-xs font-bold text-[#3C2415] shadow-2xs transition-all hover:bg-[#F5E6D8] hover:border-[#B58C6D]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6B3B8A]" />
                    {skill}
                  </span>
                ))}
              </div>

              {/* Note Footer */}
              <div className="mt-6 border-t border-[#C8AF99]/40 pt-3 flex items-center justify-between text-[11px] font-mono text-[#7A5B44]">
                <span>Layered Sheets</span>
                <span>Bronze Paperclip</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
