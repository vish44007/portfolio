"use client";

import ProjectCard, { Project } from "./ProjectCard";

export default function Projects() {
  const projects: Project[] = [
    {
      title: "DevConnect",
      description:
        "A modern developer platform enabling coders to showcase projects, share tech insights, and collaborate with peers.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/vishwashreem/devconnect",
      logId: "LOG // 01",
    },
    {
      title: "TaskFlow Kanban",
      description:
        "A streamlined workflow organizer featuring interactive drag-and-drop task boards, priority filtering, and state persistence.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/vishwashreem/taskflow",
      logId: "LOG // 02",
    },
    {
      title: "Algoverse Visualizer",
      description:
        "An educational web tool illustrating sorting, pathfinding, and tree traversal algorithms with step-by-step playback controls.",
      tags: ["JavaScript", "React", "Tailwind CSS", "Python"],
      githubUrl: "https://github.com/vishwashreem/algoverse",
      logId: "LOG // 03",
    },
  ];

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 sm:px-6 py-20 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold)] shadow-xs backdrop-blur-md">
            <span>✦</span>
            <span>Constellation Archive</span>
            <span>✦</span>
          </div>

          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight font-serif-celestial drop-shadow-sm">
            Featured Projects
          </h2>

          <div className="mx-auto mt-3 h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent" />

          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[var(--text-secondary)] font-light">
            A curated collection of web applications and algorithmic software tools built with modern frontend and backend architectures.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
