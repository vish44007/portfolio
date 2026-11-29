"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailAddress = "vishwa4484@gmail.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Simulate form submission
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 px-4 sm:px-6 py-20 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold)] shadow-xs backdrop-blur-md">
            <span>✦</span>
            <span>Celestial Correspondence</span>
            <span>✦</span>
          </div>

          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight font-serif-celestial drop-shadow-sm">
            Get In Touch
          </h2>

          <div className="mx-auto mt-3 h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent" />

          <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[var(--text-secondary)] font-light">
            Have a project, opportunity, or collaboration in mind? Write a dispatch below or connect directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
          {/* Left: Contact Info & Socials */}
          <div className="md:col-span-5 space-y-6">
            {/* Direct Email Card */}
            <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:border-[var(--card-border-hover)]">
              <h3 className="text-base font-bold font-serif-celestial text-[var(--text-primary)] flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] text-[var(--accent-gold)]">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                Direct Email Dispatch
              </h3>
              <p className="mt-2 text-xs text-[var(--text-secondary)] font-light">
                Click to copy or reach me directly anytime:
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={`mailto:${emailAddress}`}
                  className="truncate text-sm font-bold text-[var(--accent-gold)] hover:underline transition-colors"
                >
                  {emailAddress}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-2xs transition-all hover:border-[var(--accent-gold)] hover:bg-[var(--card-bg-hover)] active:scale-95"
                >
                  {copiedEmail ? (
                    <>
                      <svg className="h-3.5 w-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-emerald-500 font-bold">Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Socials Card */}
            <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:border-[var(--card-border-hover)]">
              <h3 className="text-base font-bold font-serif-celestial text-[var(--text-primary)]">
                Constellation Channels
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] font-light">
                Explore my repositories and professional profile:
              </p>

              <div className="mt-4 space-y-2.5">
                {/* GitHub */}
                <a
                  href="https://github.com/vishwashreem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-3 transition-all duration-200 hover:border-[var(--accent-gold)] hover:bg-[var(--card-bg-hover)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                        GitHub
                      </span>
                      <span className="block text-xs text-[var(--text-muted)] font-mono">
                        @vishwashreem
                      </span>
                    </div>
                  </div>
                  <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">
                    ↗
                  </span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/vishwashreem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-3 transition-all duration-200 hover:border-[var(--accent-gold)] hover:bg-[var(--card-bg-hover)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.37 9.74v-8.37H5.09v8.37h2.74z" />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                        LinkedIn
                      </span>
                      <span className="block text-xs text-[var(--text-muted)] font-mono">
                        Vishwashree M
                      </span>
                    </div>
                  </div>
                  <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="md:col-span-7">
            <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 sm:p-8 shadow-[var(--card-shadow)]">
              <h3 className="text-xl font-bold font-serif-celestial text-[var(--text-primary)]">
                Send a Dispatch
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)] font-light">
                Leave your details and message in the journal below:
              </p>

              {isSubmitted && (
                <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-3 backdrop-blur-sm animate-in fade-in">
                  <svg className="h-5 w-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold">
                    Thank you! Your dispatch has been recorded. I will get back to you shortly!
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-gold)] focus:ring-2 focus:ring-[var(--accent-gold)]/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ada@example.com"
                    className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-gold)] focus:ring-2 focus:ring-[var(--accent-gold)]/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                    Message Note
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, idea, or role..."
                    className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-gold)] focus:ring-2 focus:ring-[var(--accent-gold)]/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-focus)] bg-[var(--pill-hover-bg)] text-[var(--pill-hover-text)] px-6 py-3.5 text-sm font-bold shadow-md transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-95"
                >
                  <span>Send Dispatch</span>
                  <span>→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
