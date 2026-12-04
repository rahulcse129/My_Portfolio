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

const CARD_BADGE_COLORS = [
  'bg-[#BAE6FD]',
  'bg-[#DDD6FE]',
  'bg-[#BBF7D0]',
  'bg-[#FEF08A]',
  'bg-[#FBCFE8]',
];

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
      className="border-b-2 border-[var(--border-ink)] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#18181B] bg-[#BAE6FD] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Engineering &amp; AI Builds</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Interactive Projects
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Click any card to inspect its 4-stage architecture pipeline and run the live simulator.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tech or project..."
                className="brutal-card-sm w-52 rounded-lg py-1.5 pl-8 pr-3 text-xs font-medium outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onOpenAddProject}
              className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F6D860] px-3 py-1.5 text-xs font-bold text-[#18181B]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </button>
          </div>
        </div>

        {selectedSkill && (
          <div className="brutal-card-sm mb-5 flex items-center justify-between rounded-xl bg-[#FEF08A] px-4 py-2 text-xs font-semibold text-[#18181B]">
            <span>
              Filtering projects by skill: <strong>{selectedSkill}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="cursor-pointer font-mono font-bold underline"
            >
              Clear filter
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="brutal-card rounded-2xl p-10 text-center">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              No projects match the active filter. Try clearing your search or selecting All Tracks.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const badgeColor = CARD_BADGE_COLORS[index % CARD_BADGE_COLORS.length];
              return (
                <article
                  key={project.id}
                  onClick={() => onInspectProject(project)}
                  className="brutal-interactive group flex cursor-pointer flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] font-mono text-xs font-black text-[#18181B] ${badgeColor}`}
                        >
                          0{index + 1}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[var(--text-secondary)]">
                              {project.year}
                            </span>
                            {project.demoType && (
                              <span className="inline-flex items-center gap-1 rounded-md border-[1.5px] border-[#18181B] bg-[#74E39A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                                <Sparkles className="h-2.5 w-2.5" />
                                LIVE DEMO
                              </span>
                            )}
                            {project.isCustom && (
                              <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#DDD6FE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                                CUSTOM
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-xl font-black tracking-tight">
                            {project.title}
                          </h3>
                          <p className="text-xs font-semibold text-[var(--text-secondary)]">
                            {project.subtitle}
                          </p>
                        </div>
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
                            className="brutal-btn cursor-pointer rounded-lg bg-[#FECACA] p-1.5 text-[#18181B]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] transition-colors group-hover:bg-[#F6D860] group-hover:text-[#18181B]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5 inline-flex rounded-md border-[1.5px] border-[#18181B] bg-[#FEF08A] px-2.5 py-1 font-mono text-[11px] font-bold text-[#18181B]">
                      {project.impactMetric}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 border-t-2 border-[var(--border-subtle)] pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 6 && (
                        <span className="px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--text-secondary)]">
                          +{project.tech.length - 6}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
