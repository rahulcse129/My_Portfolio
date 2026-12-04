import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  FolderGit2,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { CareerTrack, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeTrack: CareerTrack;
  selectedSkill: string | null;
  onClearSkill: () => void;
  onInspectProject: (project: ProjectItem) => void;
  onOpenAddProject: () => void;
  onDeleteCustomProject: (id: string) => void;
}

export function ProjectsSection({
  projects,
  activeTrack,
  selectedSkill,
  onClearSkill,
  onInspectProject,
  onOpenAddProject,
  onDeleteCustomProject,
}: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTrack =
        activeTrack === 'all' || project.tracks.includes(activeTrack);

      const matchesSkill =
        !selectedSkill ||
        project.tech.some((t) =>
          t.toLowerCase().includes(selectedSkill.toLowerCase().split(' ')[0]),
        ) ||
        project.summary.toLowerCase().includes(selectedSkill.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));

      return matchesTrack && matchesSkill && matchesQuery;
    });
  }, [projects, activeTrack, selectedSkill, searchQuery]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-b border-[var(--border-subtle)] px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Featured Engineering & AI Builds</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Interactive Projects
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Click any project card to inspect its system architecture and run the interactive simulator.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech or project..."
              className="w-52 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pl-8 pr-3 text-xs outline-none transition-colors focus:border-cyan-500/50"
            />
          </div>

          <button
            type="button"
            onClick={onOpenAddProject}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 text-xs font-medium text-cyan-400 transition-colors hover:bg-cyan-500/20"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Project
          </button>
        </div>
      </div>

      {selectedSkill && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs">
          <span>
            Showing projects matching skill: <strong className="text-cyan-400">{selectedSkill}</strong>
          </span>
          <button
            type="button"
            onClick={onClearSkill}
            className="cursor-pointer font-mono text-cyan-400 underline"
          >
            Clear filter
          </button>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects match the active filter. Try clearing the search or switching to All Tracks.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onInspectProject(project)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all hover:-translate-y-0.5 hover:border-cyan-500/45 hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-cyan-400">{project.year}</span>
                      {project.demoType && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                          <Sparkles className="h-2.5 w-2.5" />
                          Interactive Demo
                        </span>
                      )}
                      {project.isCustom && (
                        <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-400">
                          Custom Entry
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {project.isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCustomProject(project.id);
                        }}
                        title="Remove custom project"
                        className="cursor-pointer rounded-lg border border-rose-500/30 p-1.5 text-rose-400 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors group-hover:border-cyan-500/40 group-hover:text-cyan-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-3 inline-flex rounded-lg border border-emerald-500/25 bg-emerald-500/8 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                  {project.impactMetric}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 6 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      +{project.tech.length - 6} more
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
