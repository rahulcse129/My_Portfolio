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
      className="border-b-2 border-[var(--border-ink)] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#18181B] bg-[#F6D860] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]">
              <Trophy className="h-3.5 w-3.5" />
              <span>Wins, Ratings &amp; Credentials</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Achievements &amp; Certifications
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Two-time hackathon winner, Amazon ML apprentice, competitive programmer, and certified builder.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="brutal-card-sm flex items-center rounded-lg p-0.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                    categoryFilter === cat.id
                      ? 'bg-[#18181B] text-white dark:bg-[#F5F3ED] dark:text-[#18181B]'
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
              className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F6D860] px-3 py-1.5 text-xs font-bold text-[#18181B]"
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
              className="brutal-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FEF08A] text-[#18181B]">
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
                        <span className="font-mono text-xs font-bold">{item.year}</span>
                        <span className="text-xs text-[var(--text-secondary)]">· {item.issuer}</span>
                        {item.isCustom && (
                          <span className="rounded border border-[#18181B] bg-[#DDD6FE] px-1.5 py-0.2 font-mono text-[10px] font-bold text-[#18181B]">
                            CUSTOM
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 font-display text-base font-black">{item.title}</h3>
                    </div>
                  </div>

                  {item.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustomAchievement(item.id)}
                      title="Remove custom achievement"
                      className="brutal-btn cursor-pointer rounded-lg bg-[#FECACA] p-1.5 text-[#18181B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-subtle)] pt-3">
                <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#F6D860] px-2.5 py-1 font-mono text-xs font-bold text-[#18181B]">
                  {item.reward}
                </span>
                {item.metricBadge && (
                  <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                    {item.metricBadge}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Education + Competitive Coding + Certifications */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="brutal-card rounded-2xl p-5">
              <div className="inline-flex items-center gap-1.5 rounded border border-[#18181B] bg-[#BAE6FD] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#18181B]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-black">
                {PROFILE.education.institution}
              </h3>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {PROFILE.education.degree}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-subtle)] pt-3 font-mono text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">
                  {PROFILE.education.graduation}
                </span>
                <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#74E39A] px-2 py-0.5 font-bold text-[#18181B]">
                  CGPA {PROFILE.education.cgpa}
                </span>
              </div>
            </div>

            <div className="brutal-card rounded-2xl p-5">
              <div className="inline-flex items-center gap-1.5 rounded border border-[#18181B] bg-[#DDD6FE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#18181B]">
                <Code2 className="h-3.5 w-3.5" />
                <span>Competitive Programming</span>
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span>Codeforces (Specialist)</span>
                    <span className="font-mono">1507</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)]">
                    <div className="h-full w-[76%] bg-[#74E39A]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span>LeetCode Contest Rating</span>
                    <span className="font-mono">1570</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)]">
                    <div className="h-full w-[78%] bg-[#F6D860]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="brutal-card rounded-2xl p-5 lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded border border-[#18181B] bg-[#BBF7D0] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#18181B]">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>Certifications &amp; Executive Training</span>
            </div>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-black">{cert.title}</h4>
                    <span className="rounded border border-[#18181B] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-bold">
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
      </div>
    </section>
  );
}
