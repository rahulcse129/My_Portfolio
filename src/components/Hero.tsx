import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { CareerTrack } from '../types/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  activeTrack: CareerTrack;
  onSelectTrack: (track: CareerTrack) => void;
}

const TRACK_OPTIONS: { id: CareerTrack; label: string; sub: string }[] = [
  { id: 'all', label: 'All Tracks', sub: 'Complete Overview' },
  { id: 'ai', label: 'AI & LLM Systems', sub: 'RAG · Agents · Bedrock' },
  { id: 'backend', label: 'Backend & Cloud', sub: 'AWS · CI/CD · Ledgers' },
  { id: 'product', label: 'Product & Founder', sub: 'PRDs · 0-to-1 · Metrics' },
];

export function Hero({ activeTrack, onSelectTrack }: HeroProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const lens = PROFILE.lenses[activeTrack];

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Top Metadata Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to 2027 SDE / AI / Product Roles</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
              PDEU B.Tech CS · CGPA {PROFILE.education.cgpa} ({PROFILE.education.graduation})
            </span>
          </div>
        </div>

        {/* Career Lens Switcher */}
        <div className="mb-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-2 backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between px-2 pt-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <Layers className="h-3.5 w-3.5 text-cyan-400" />
              Interactive Career Lens — Switch perspective
            </span>
            <span className="hidden font-mono text-[11px] text-cyan-400 sm:inline">
              {lens.badge}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {TRACK_OPTIONS.map((option) => {
              const active = activeTrack === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectTrack(option.id)}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all ${
                    active
                      ? 'border-cyan-500/50 bg-cyan-500/12 shadow-sm'
                      : 'border-transparent bg-[var(--bg-elevated)]/60 hover:border-[var(--border-subtle)]'
                  }`}
                >
                  <div
                    className={`text-xs font-semibold sm:text-sm ${
                      active ? 'text-cyan-400' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {option.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {option.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{PROFILE.name}</span>
              <span className="text-[var(--text-secondary)]">/</span>
              <span className="text-[var(--text-secondary)]">@{PROFILE.handle}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
              {lens.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {lens.summary}
            </p>

            {/* Primary Actions & Contacts */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-400"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-cyan-500/40"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-cyan-500/40"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-400" />
                LinkedIn
              </a>

              <button
                type="button"
                onClick={() => copyText(PROFILE.email, 'email')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
                <span className="font-mono text-xs">
                  {copiedField === 'email' ? 'Copied email!' : PROFILE.email}
                </span>
                <Copy className="h-3 w-3 opacity-60" />
              </button>

              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, 'phone')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Phone className="h-4 w-4" />
                )}
                <span className="font-mono text-xs">
                  {copiedField === 'phone' ? 'Copied!' : PROFILE.phone}
                </span>
              </button>
            </div>
          </div>

          {/* Dynamic KPI Grid */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            {lens.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-4 transition-colors hover:border-cyan-500/35"
              >
                <div className="font-mono text-2xl font-bold text-cyan-400 sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                  {metric.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                  {metric.hint}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
