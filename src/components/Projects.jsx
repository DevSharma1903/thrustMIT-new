import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { archivedProjects, currentProject } from '../data/projects.js';

const Projects = ({ onNavigateToProject }) => (
  <section id="projects" className="bg-[#07080B] px-5 py-24 text-[#F3F5F8]">
    <div className="mx-auto max-w-7xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-blue-400">03 / Project archive</p>
      <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">Projects</h2>

      <article className="mb-16 grid gap-8 border-y border-white/10 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#9AA3B2]">Current project</p>
          <h3 className="mb-4 text-2xl font-semibold sm:text-3xl">{currentProject.displayStatus}</h3>
          <p className="max-w-[65ch] leading-relaxed text-[#9AA3B2]">
            The current-season project will be introduced here when its approved details are ready.
          </p>
        </div>
        <p className="font-mono text-sm text-blue-300">
          {currentProject.payload.displayName} payload / {currentProject.payload.displayStatus}
        </p>
      </article>

      <div className="grid gap-x-10 md:grid-cols-2">
        {archivedProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onNavigateToProject?.(project.id)}
            className="group flex min-h-24 items-center justify-between border-b border-white/10 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span className="flex items-baseline gap-5">
              <span className="font-mono text-xs tabular-nums text-[#636C7E]">{String(index + 1).padStart(2, '0')}</span>
              <span>
                <span className="block text-xl font-medium transition-colors group-hover:text-blue-300">{project.name}</span>
                <span className="mt-1 block text-sm text-[#9AA3B2]">
                  {project.seasonLabel || 'Archived project'} · details under review
                </span>
              </span>
            </span>
            <ArrowUpRight aria-hidden="true" className="text-[#636C7E] transition-colors group-hover:text-blue-300" size={20} />
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
