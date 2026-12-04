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
      className="border-b-2 border-[var(--border-ink)] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#18181B] bg-[#BBF7D0] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Roles &amp; Leadership</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Experience Timeline
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Product execution, DevOps automation, startup founding, and machine learning training.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddExperience}
            className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F6D860] px-3 py-1.5 text-xs font-bold text-[#18181B]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Experience
          </button>
        </div>

        <div className="relative space-y-5 before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[var(--border-ink)] sm:before:left-[19px]">
          {filtered.map((exp) => {
            const isExpanded = expandedIds[exp.id] ?? true;
            return (
              <div key={exp.id} className="relative pl-10 sm:pl-12">
                <span
                  className={`absolute left-[9px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#18181B] sm:left-[13px] ${
                    exp.current ? 'bg-[#74E39A]' : 'bg-[#F6D860]'
                  }`}
                />

                <div className="brutal-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-display text-lg font-black">
                          <Building2 className="h-4 w-4" />
                          {exp.company}
                        </span>
                        <span className="rounded-md border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-bold">
                          {exp.type}
                        </span>
                        {exp.current && (
                          <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#74E39A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                            CURRENT
                          </span>
                        )}
                        {exp.isCustom && (
                          <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#DDD6FE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                            CUSTOM
                          </span>
                        )}
                      </div>

                      <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <div className="font-mono text-xs font-bold">{exp.period}</div>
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
                          className="brutal-btn cursor-pointer rounded-lg bg-[#FECACA] p-1.5 text-[#18181B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-label="Toggle details"
                        className="brutal-btn cursor-pointer rounded-lg bg-[var(--bg-elevated)] p-1.5"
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
                    <ul className="mt-4 space-y-2 border-t-2 border-[var(--border-subtle)] pt-4">
                      {exp.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-xs border border-[#18181B] bg-[#F6D860]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold"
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
      </div>
    </section>
  );
}
