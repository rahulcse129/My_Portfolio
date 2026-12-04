import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Code2,
  GraduationCap,
  Plus,
  Trash2,
  Trophy,
} from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolio';
import type { AchievementItem } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  onOpenAddAchievement: () => void;
  onDeleteCustomAchievement: (id: string) => void;
}

export function AchievementsSection({
  achievements,
  onOpenAddAchievement,
  onDeleteCustomAchievement,
}: AchievementsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | AchievementItem['category']>('all');

  const filtered = achievements.filter(
    (a) => categoryFilter === 'all' || a.category === categoryFilter,
  );

  const categories: { id: 'all' | AchievementItem['category']; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'competitive', label: 'Competitive' },
    { id: 'fellowship', label: 'Fellowships' },
    { id: 'award', label: 'Awards' },
  ];

  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl border-b border-[var(--border-subtle)] px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
            <Trophy className="h-3.5 w-3.5" />
            <span>Wins, Ratings & Credentials</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Achievements & Certifications
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Two-time hackathon winner, selective ML apprentice, competitive programmer, and certified builder.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  categoryFilter === cat.id
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenAddAchievement}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3 py-1.5 text-xs font-medium text-amber-400 transition-colors hover:bg-amber-500/20"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Achievement
          </button>
        </div>
      </div>

      {/* Achievements Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-amber-500/40"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                    {item.category === 'competitive' ? (
                      <Code2 className="h-4 w-4" />
                    ) : item.category === 'fellowship' ? (
                      <Award className="h-4 w-4" />
                    ) : (
                      <Trophy className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-amber-400">{item.year}</span>
                      <span className="text-xs text-[var(--text-secondary)]">· {item.issuer}</span>
                      {item.isCustom && (
                        <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-400">
                          Custom
                        </span>
                      )}
                    </div>
                    <h3 className="mt-0.5 text-base font-bold">{item.title}</h3>
                  </div>
                </div>

                {item.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomAchievement(item.id)}
                    title="Remove custom achievement"
                    className="cursor-pointer rounded-lg border border-rose-500/30 p-1.5 text-rose-400 hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <span className="rounded-lg bg-amber-500/12 px-2.5 py-1 font-mono text-xs font-semibold text-amber-400">
                {item.reward}
              </span>
              {item.metricBadge && (
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {item.metricBadge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Education + Competitive Coding Rating Widget + Certifications */}
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        {/* Education & Competitive Profile */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <h3 className="mt-2 text-base font-bold">{PROFILE.education.institution}</h3>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              {PROFILE.education.degree}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs">
              <span className="text-[var(--text-secondary)]">{PROFILE.education.graduation}</span>
              <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 font-semibold text-emerald-400">
                CGPA {PROFILE.education.cgpa}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
              <Code2 className="h-4 w-4" />
              <span>Competitive Programming</span>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">Codeforces (Specialist)</span>
                  <span className="font-mono text-cyan-400">1507</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-cyan-500 to-teal-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">LeetCode Contest Rating</span>
                  <span className="font-mono text-amber-400">1570</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
            <BadgeCheck className="h-4 w-4" />
            <span>Certifications & Executive Training</span>
          </div>
          <div className="space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold">{cert.title}</h4>
                  <span className="font-mono text-xs text-cyan-400">
                    {cert.issuer} · {cert.year}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cert.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
