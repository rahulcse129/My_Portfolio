import { useState } from 'react';
import {
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Plus,
  Trash2,
} from 'lucide-react';
import type { CareerTrack, ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  activeTrack: CareerTrack;
  onOpenAddExperience: () => void;
  onDeleteCustomExperience: (id: string) => void;
}

export function ExperienceSection({
  experiences,
  activeTrack,
  onOpenAddExperience,
  onDeleteCustomExperience,
}: ExperienceSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    solvay5: true,
    fusionpact: true,
    dinevibe: true,
    'amazon-ml': true,
  });

  const filtered = experiences.filter(
    (exp) => activeTrack === 'all' || exp.tracks.includes(activeTrack),
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-b border-[var(--border-subtle)] px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Roles & Leadership</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Experience Timeline
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Product execution, DevOps automation, startup founding, and machine learning training.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddExperience}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 text-xs font-medium text-cyan-400 transition-colors hover:bg-cyan-500/20"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Experience
        </button>
      </div>

      <div className="relative space-y-5 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border-subtle)] sm:before:left-[19px]">
        {filtered.map((exp) => {
          const isExpanded = expandedIds[exp.id] ?? true;
          return (
            <div key={exp.id} className="relative pl-10 sm:pl-12">
              <span
                className={`absolute left-2 top-6 h-3.5 w-3.5 rounded-full border-2 sm:left-3 ${
                  exp.current
                    ? 'border-emerald-400 bg-emerald-400/30 shadow-[0_0_12px_rgba(52,211,153,0.6)]'
                    : 'border-cyan-400 bg-[var(--bg-primary)]'
                }`}
              />

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-cyan-500/35">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-base font-bold sm:text-lg">
                        <Building2 className="h-4 w-4 text-cyan-400" />
                        {exp.company}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        {exp.type}
                      </span>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                          Current
                        </span>
                      )}
                      {exp.isCustom && (
                        <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-400">
                          Custom Entry
                        </span>
                      )}
                    </div>

                    <div className="mt-1 text-sm font-semibold text-cyan-400">
                      {exp.role}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="font-mono text-xs font-medium">{exp.period}</div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </div>
                    </div>

                    {exp.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomExperience(exp.id)}
                        title="Remove custom experience"
                        className="cursor-pointer rounded-lg border border-rose-500/30 p-1.5 text-rose-400 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-label="Toggle details"
                      className="cursor-pointer rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm text-[var(--text-secondary)]">{exp.summary}</p>

                {isExpanded && exp.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {exp.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
