"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--nav-border)] bg-[var(--nav-bg)] backdrop-blur-md transition-all duration-500 shadow-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
        {/* Brand Logo - Celestial Monogram */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] font-serif-celestial text-sm font-bold text-[var(--accent-gold)] shadow-xs transition-transform duration-200 group-hover:scale-105">
            VM
          </span>
          <span className="font-serif-celestial text-lg sm:text-xl font-bold tracking-wide">
            Vishwashree M
          </span>
          <span className="text-[var(--accent-gold)] text-xs opacity-70">✦</span>
        </a>

        {/* Right Section: Desktop Nav + Pill Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-gold)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] px-4 py-1.5 text-xs font-bold text-[var(--pill-text)] transition-all duration-200 hover:bg-[var(--pill-hover-bg)] hover:text-[var(--pill-hover-text)] active:scale-95 shadow-xs"
            >
              <span>Get In Touch</span>
              <span>→</span>
            </a>
          </nav>

          {/* Theme Toggle - Visible on ALL screen sizes at the far top-right! */}
          <div className="flex items-center">
            <ThemeToggle />
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-[var(--text-primary)] hover:bg-[var(--border-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-gold)] md:hidden"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="border-b border-[var(--nav-border)] bg-[var(--nav-bg)] px-6 py-4 backdrop-blur-xl md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--border-subtle)] hover:text-[var(--accent-gold)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 text-center rounded-full border border-[var(--pill-border)] bg-[var(--pill-hover-bg)] text-[var(--pill-hover-text)] px-4 py-2.5 text-sm font-semibold shadow-xs"
            >
              Get In Touch →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
