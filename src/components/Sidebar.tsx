import {
  Award,
  Bot,
  Briefcase,
  ChevronRight,
  Cpu,
  Download,
  FolderGit2,
  Home,
  Layers,
  Mail,
  PanelLeftClose,
  Plus,
  Rocket,
  Search,
  Server,
  Trophy,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { CareerTrack } from '../types/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface SidebarProps {
  activeSection: string;
  activeTrack: CareerTrack;
  onSelectTrack: (track: CareerTrack) => void;
  onOpenCommandPalette: () => void;
  onOpenAddModal: (tab?: 'project' | 'experience' | 'achievement') => void;
  onExportJson: () => void;
  counts: {
    projects: number;
    experiences: number;
    achievements: number;
    allTracks: number;
    ai: number;
    backend: number;
    product: number;
    custom: number;
  };
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({
  activeSection,
  activeTrack,
  onSelectTrack,
  onOpenCommandPalette,
  onOpenAddModal,
  onExportJson,
  counts,
  mobileOpen,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const navItems = [
    { id: 'top', label: 'Overview', icon: Home, count: null },
    { id: 'projects', label: 'Projects', icon: FolderGit2, count: counts.projects },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: counts.experiences },
    { id: 'achievements', label: 'Achievements', icon: Trophy, count: counts.achievements },
    { id: 'skills', label: 'Skills & Certs', icon: Cpu, count: 5 },
  ];

  const trackItems: {
    id: CareerTrack;
    label: string;
    count: number;
    icon: typeof Layers;
    badgeBg: string;
  }[] = [
    { id: 'all', label: 'All Tracks', count: counts.allTracks, icon: Layers, badgeBg: 'bg-[#BAE6FD]' },
    { id: 'ai', label: 'AI & LLM', count: counts.ai, icon: Bot, badgeBg: 'bg-[#DDD6FE]' },
    { id: 'backend', label: 'Backend & Cloud', count: counts.backend, icon: Server, badgeBg: 'bg-[#BBF7D0]' },
    { id: 'product', label: 'Product & Strategy', count: counts.product, icon: Rocket, badgeBg: 'bg-[#FEF08A]' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-sidebar)] text-[var(--text-primary)]">
      <div>
        {/* Brand Row */}
        <div className="flex items-center justify-between border-b-2 border-[var(--border-ink)] px-3.5 py-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('top');
            }}
            className="flex items-center gap-2.5"
          >
            <div className="grid h-7 w-7 grid-cols-2 gap-0.5 rounded-md border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] p-0.5 shadow-[1.5px_1.5px_0_var(--shadow-ink)]">
              <span className="rounded-[1px] bg-[#60A5FA]" />
              <span className="rounded-[1px] bg-[#F87171]" />
              <span className="rounded-[1px] bg-[#FACC15]" />
              <span className="rounded-[1px] bg-[#4ADE80]" />
            </div>
            {!collapsed && (
              <span className="font-display text-base font-black tracking-tight">
                RAHUL.DEV
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden cursor-pointer rounded-md border border-transparent p-1 text-[var(--text-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--text-primary)] lg:inline-flex"
          >
            <PanelLeftClose className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="cursor-pointer rounded-md p-1 text-[var(--text-secondary)] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Trigger */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onOpenCommandPalette();
              }}
              className="brutal-card-sm flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <Search className="h-3.5 w-3.5" />
                Search portfolio
              </span>
              <span className="flex items-center gap-1">
                <kbd className="kbd-key">Ctrl</kbd>
                <kbd className="kbd-key">K</kbd>
              </span>
            </button>
          </div>
        )}

        {/* Primary Section Navigation */}
        <nav className="space-y-1 px-3 pt-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                title={collapsed ? item.label : undefined}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-2 border-[var(--border-ink)] bg-[#18181B] text-white shadow-[2px_2px_0_var(--shadow-ink)] dark:bg-[#F5F3ED] dark:text-[#18181B]'
                    : 'border-2 border-transparent text-[var(--text-primary)] hover:border-[var(--border-ink)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </span>
                {!collapsed && item.count !== null && (
                  <span className="flex items-center gap-1 font-mono text-[11px] opacity-75">
                    {item.count}
                    <ChevronRight className="h-3 w-3" />
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Career Lenses (Like Tools Categories in Reference) */}
        <div className="mt-4 border-t border-[var(--border-subtle)] px-3 pt-3">
          {!collapsed && (
            <div className="mb-2 px-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              Career Lenses
            </div>
          )}
          <div className="space-y-1">
            {trackItems.map((t) => {
              const Icon = t.icon;
              const isSelected = activeTrack === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSelectTrack(t.id);
                    onCloseMobile();
                  }}
                  title={collapsed ? t.label : undefined}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] font-semibold shadow-[2px_2px_0_var(--shadow-ink)]'
                      : 'border-2 border-transparent hover:border-[var(--border-ink)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[#18181B] text-[#18181B] ${t.badgeBg}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {!collapsed && <span>{t.label}</span>}
                  </span>
                  {!collapsed && (
                    <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {t.count}
                      <ChevronRight className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Sticky Utilities */}
      <div className="border-t-2 border-[var(--border-ink)] p-3 space-y-1.5">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onOpenAddModal('project');
          }}
          title="Add Project, Experience or Achievement"
          className="brutal-btn flex w-full cursor-pointer items-center justify-between rounded-lg bg-[#F6D860] px-3 py-2 text-xs font-bold text-[#18181B]"
        >
          <span className="flex items-center gap-2">
            <Plus className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Add Entry</span>}
          </span>
          {!collapsed && counts.custom > 0 && (
            <span className="rounded border border-[#18181B] bg-white px-1.5 py-0.2 font-mono text-[10px]">
              {counts.custom}
            </span>
          )}
        </button>

        {!collapsed && (
          <div className="space-y-0.5 pt-1 text-xs font-medium text-[var(--text-primary)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-[var(--bg-surface)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </a>
            <button
              type="button"
              onClick={onExportJson}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left hover:bg-[var(--bg-surface)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <div className="flex items-center gap-1.5 px-2 pt-1.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="brutal-card-sm flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-semibold hover:bg-[#F6D860] hover:text-[#18181B]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="brutal-card-sm flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-semibold hover:bg-[#BAE6FD] hover:text-[#18181B]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-1.5 px-2 pt-2 font-mono text-[10px] text-[var(--text-secondary)]">
              <Award className="h-3 w-3 shrink-0" />
              <span>CF 1507 · LC 1570</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside
        className={`hidden shrink-0 border-r-2 border-[var(--border-ink)] lg:block ${
          collapsed ? 'w-[68px]' : 'w-[244px]'
        } sticky top-0 h-screen transition-[width] duration-150`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/60 lg:hidden"
          onClick={onCloseMobile}
        >
          <aside
            className="h-full w-[260px] border-r-2 border-[var(--border-ink)]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
