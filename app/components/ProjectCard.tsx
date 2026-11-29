"use client";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  logId?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const logNumber = `LOG // 0${index + 1}`;

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 sm:p-7 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--card-border-hover)] hover:bg-[var(--card-bg-hover)] hover:shadow-2xl">
      <div>
        {/* Header: Celestial Log Indicator & Folder Icon */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold tracking-widest text-[var(--accent-gold)] uppercase">
            {project.logId || logNumber}
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] text-[var(--accent-gold)] transition-transform duration-200 group-hover:scale-110">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
              />
            </svg>
          </div>
        </div>

        {/* Project Title */}
        <h3 className="mt-4 font-serif-celestial text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)]">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed font-light">
          {project.description}
        </p>

        {/* Tech Stack Chips as outlined pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* GitHub Link as Outlined Pill Button with Arrow */}
      <div className="mt-8 border-t border-[var(--border-subtle)] pt-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] transition-all duration-200 hover:bg-[var(--pill-hover-bg)] hover:text-[var(--pill-hover-text)] hover:gap-2.5"
        >
          {/* GitHub SVG */}
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
          <span>View on GitHub</span>
          <span>↗</span>
        </a>
      </div>
    </article>
  );
}
