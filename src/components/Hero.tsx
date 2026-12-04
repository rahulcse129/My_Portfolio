import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  Copy,
  Cpu,
  DollarSign,
  FileText,
  Mail,
  Plus,
  Rocket,
  Server,
  Trophy,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { CareerTrack, ProjectItem } from '../types/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  activeTrack: CareerTrack;
  onSelectTrack: (track: CareerTrack) => void;
  projects: ProjectItem[];
  onInspectProject: (project: ProjectItem) => void;
  onOpenAddModal: (tab?: 'project' | 'experience' | 'achievement') => void;
}

const HEADLINE_BY_TRACK: Record<
  CareerTrack,
  { line1: string; line2: string; line3Prefix: string; highlight: string }
> = {
  all: {
    line1: 'SYSTEMS YOU',
    line2: 'CAN RELY ON.',
    line3Prefix: 'SHIPPED IN',
    highlight: 'PRODUCTION.',
  },
  ai: {
    line1: 'GROUNDED LLM',
    line2: 'AGENTS & RAG.',
    line3Prefix: 'BUILT FOR',
    highlight: 'ACCURACY.',
  },
  backend: {
    line1: 'CRASH-SAFE',
    line2: 'CLOUD & APIS.',
    line3Prefix: 'RECONCILED',
    highlight: 'TO THE CENT.',
  },
  product: {
    line1: '0-TO-1 SPECS.',
    line2: 'FAST SHIPPING.',
    line3Prefix: 'OWNED BY',
    highlight: 'OUTCOMES.',
  },
};

export function Hero({
  activeTrack,
  onSelectTrack,
  projects,
  onInspectProject,
  onOpenAddModal,
}: HeroProps) {
  const [copied, setCopied] = useState(false);
  const lens = PROFILE.lenses[activeTrack];
  const headline = HEADLINE_BY_TRACK[activeTrack];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restriction
    }
  };

  const findProject = (id: string) => projects.find((p) => p.id === id);

  const highlightCards = [
    {
      title: 'Margin Engine',
      desc: '$1.47 run reconciled to the cent · 0 violations',
      icon: DollarSign,
      iconBg: 'bg-[#BAE6FD]',
      onClick: () => {
        const p = findProject('margin-payments');
        if (p) onInspectProject(p);
      },
    },
    {
      title: 'OpsPilot AI',
      desc: '92% RCA accuracy on 135 AWS incidents',
      icon: Bot,
      iconBg: 'bg-[#DDD6FE]',
      onClick: () => {
        const p = findProject('opspilot-aws');
        if (p) onInspectProject(p);
      },
    },
    {
      title: 'Solvay5 (LA)',
      desc: '12 shipped features across 13 PRDs',
      icon: Rocket,
      iconBg: 'bg-[#FEF08A]',
      onClick: () =>
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      title: 'Fusionpact Inc.',
      desc: '269 vulns caught · -23% deploy time',
      icon: Server,
      iconBg: 'bg-[#BBF7D0]',
      onClick: () =>
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      title: 'ExportSaathi',
      desc: '10/12 top-5 RAG compliance citations',
      icon: FileText,
      iconBg: 'bg-[#FED7AA]',
      onClick: () => {
        const p = findProject('exportsaathi-rag');
        if (p) onInspectProject(p);
      },
    },
    {
      title: 'Scoopify',
      desc: 'PDF maker, size reducer, word & music editor',
      icon: Briefcase,
      iconBg: 'bg-[#FBCFE8]',
      onClick: () => {
        const p = findProject('scoopify-toolkit');
        if (p) onInspectProject(p);
      },
    },
    {
      title: 'Enduraverse 2.0',
      desc: 'Hackathon Winner · Rs. 50,000 prize',
      icon: Trophy,
      iconBg: 'bg-[#FDE047]',
      onClick: () =>
        document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      title: 'Build for Good',
      desc: 'Hackathon Winner · MacBook M1 Pro',
      icon: Cpu,
      iconBg: 'bg-[#A7F3D0]',
      onClick: () =>
        document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }),
    },
  ];

  return (
    <section
      id="top"
      className="border-b-2 border-[var(--border-ink)] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Main Column */}
        <div className="lg:col-span-6">
          {/* Status + Badge Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
              <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#74E39A]" />
              {PROFILE.name} · {PROFILE.location}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#18181B] bg-[#F6D860] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)]">
              <Trophy className="h-3 w-3" />
              2× HACKATHON WINNER
            </span>
          </div>

          {/* Heavy Neo-Brutalist Display Headline */}
          <h1 className="mt-5 font-display text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-5xl">
            <span className="block">{headline.line1}</span>
            <span className="block">{headline.line2}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-2.5">
              <span>{headline.line3Prefix}</span>
              <span className="inline-block border-2 border-[#18181B] bg-[#F6D860] px-2.5 py-0.5 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
                {headline.highlight}
              </span>
            </span>
          </h1>

          {/* Summary */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {lens.summary}
          </p>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAddModal('project')}
              className="brutal-btn inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F6D860] px-4 py-2.5 text-sm font-bold text-[#18181B]"
            >
              <Plus className="h-4 w-4" />
              Add Project / Role
            </button>

            <button
              type="button"
              onClick={copyEmail}
              className="brutal-btn inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <span>{copied ? 'Copied Email!' : 'Contact'}</span>
              <Copy className="h-3 w-3 opacity-60" />
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2 rounded-lg bg-[#BAE6FD] px-3.5 py-2.5 text-sm font-bold text-[#18181B]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2 rounded-lg bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-bold"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>

          {/* Striped Yellow Workbench Card (Inspired by DROP ANYTHING) */}
          <div className="striped-yellow mt-6 rounded-2xl border-2 border-[#18181B] p-5 text-[#18181B] shadow-[4px_4px_0_var(--shadow-ink)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#18181B] bg-white shadow-[2px_2px_0_#18181B]">
                <Plus className="h-6 w-6 stroke-[2.5]" />
              </div>

              <span className="rounded-md border-2 border-[#18181B] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[2px_2px_0_#18181B]">
                Interactive Workbench
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-black uppercase tracking-tight">
              Launch Simulators or Add Work
            </h2>
            <p className="mt-1 text-xs font-medium text-[#27272A] sm:text-sm">
              Test live architecture demos for Margin &amp; OpsPilot, switch career lenses, or add your own entries.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const p = findProject('margin-payments');
                  if (p) onInspectProject(p);
                }}
                className="brutal-btn inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white"
              >
                Run Margin $1.47 Demo
              </button>

              <button
                type="button"
                onClick={() => {
                  const p = findProject('opspilot-aws');
                  if (p) onInspectProject(p);
                }}
                className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#18181B]"
              >
                OpsPilot 92% RCA
              </button>

              <button
                type="button"
                onClick={() => onSelectTrack(activeTrack === 'all' ? 'ai' : 'all')}
                className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-2 font-mono text-xs font-bold text-[#18181B]"
              >
                Lens: {lens.label}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Featured Banner + 2x4 Highlight Grid (Inspired by Sponsor Grid) */}
        <div className="lg:col-span-6">
          {/* Top Full-Width Credential Banner */}
          <a
            href="#achievements"
            className="brutal-interactive flex items-center gap-3 rounded-xl px-4 py-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-[#18181B] bg-[#18181B] font-mono text-xs font-bold text-[#F6D860]">
              RP
            </span>
            <div className="min-w-0 flex-1 text-xs sm:text-sm">
              <span className="font-mono font-bold uppercase tracking-wide">
                PDEU Gandhinagar
              </span>
              <span className="text-[var(--text-secondary)]">
                {' '}
                · B.Tech CS (Expected May 2027) · CGPA {PROFILE.education.cgpa}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>

          {/* Grid Header */}
          <div className="mt-5 mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              Featured Projects, Roles &amp; Wins
            </span>
            <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
              Click any card →
            </span>
          </div>

          {/* 2x4 Crisp White Neo-Brutalist Cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {highlightCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.onClick}
                  className="brutal-interactive group flex cursor-pointer items-center justify-between gap-3 rounded-xl p-3.5 text-left"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] text-[#18181B] ${card.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-display text-sm font-extrabold leading-tight">
                        {card.title}
                      </div>
                      <div className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                        {card.desc}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
                </button>
              );
            })}
          </div>

          {/* 4-Metric Strip Below Grid */}
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lens.metrics.map((m) => (
              <div key={m.label} className="brutal-card-sm rounded-xl p-3">
                <div className="font-mono text-lg font-extrabold">{m.value}</div>
                <div className="text-[11px] font-semibold leading-tight text-[var(--text-secondary)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
