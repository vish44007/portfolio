"use client";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-[var(--nav-border)] bg-[var(--nav-bg)] py-10 px-4 sm:px-6 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Brand & Celestial Copyright */}
        <div className="flex flex-col items-center gap-1 md:items-start">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] font-serif-celestial text-xs font-bold text-[var(--accent-gold)] shadow-xs">
              VM
            </span>
            <span className="font-serif-celestial font-bold text-base text-[var(--text-primary)]">
              Vishwashree M
            </span>
            <span className="text-[var(--accent-gold)] text-xs">✦</span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">
            Curated with stardust &bull; © 2026 Vishwashree
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[var(--text-secondary)]">
          <a href="#about" className="hover:text-[var(--accent-gold)] transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-[var(--accent-gold)] transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-[var(--accent-gold)] transition-colors">
            Contact
          </a>
          <a
            href="https://github.com/vishwashreem"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-gold)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/vishwashreem"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-gold)] transition-colors"
          >
            LinkedIn
          </a>
        </div>

        {/* Back to top button */}
        <a
          href="#"
          className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] shadow-2xs hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-all active:scale-95"
        >
          <span>Back to top</span>
          <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
        </a>
      </div>
    </footer>
  );
}
