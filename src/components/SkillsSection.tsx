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
    <section id="skills" className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#18181B] bg-[#FECACA] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]">
              <Cpu className="h-3.5 w-3.5" />
              <span>Technical Stack</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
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
              className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F6D860] px-3 py-1.5 text-xs font-bold text-[#18181B]"
            >
              <Filter className="h-3.5 w-3.5" />
              <span>Filtering: {selectedSkill}</span>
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
                className={`brutal-card rounded-2xl p-5 transition-opacity ${
                  matchesTrack ? 'opacity-100' : 'opacity-55'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-black uppercase">{group.label}</h3>
                  <span className="rounded border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] font-bold">
                    {group.skills.length}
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
                        className={`cursor-pointer rounded-md border-[1.5px] border-[var(--border-ink)] px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                          isSelected
                            ? 'bg-[#F6D860] text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]'
                            : 'bg-[var(--bg-elevated)] hover:bg-[#FEF08A] hover:text-[#18181B]'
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
      </div>
    </section>
  );
}
