import { Cpu, Filter, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import type { CareerTrack } from '../types/portfolio';

interface SkillsSectionProps {
  activeTrack: CareerTrack;
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsSection({
  activeTrack,
  selectedSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical Stack</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Interactive Skills Matrix
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Click any skill chip to filter matching projects across the portfolio.
          </p>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/12 px-3 py-1.5 text-xs font-medium text-cyan-400"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>Filtering by: {selectedSkill}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => {
          const matchesTrack =
            activeTrack === 'all' || group.tracks.includes(activeTrack);
          return (
            <div
              key={group.id}
              className={`rounded-2xl border bg-[var(--bg-surface)] p-5 transition-all ${
                matchesTrack
                  ? 'border-[var(--border-subtle)]'
                  : 'border-[var(--border-subtle)] opacity-55'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">{group.label}</h3>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {group.skills.length} skills
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => {
                        const next = isSelected ? null : skill;
                        onSelectSkill(next);
                        if (next) {
                          document
                            .getElementById('projects')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] hover:border-cyan-500/40 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
