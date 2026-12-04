import { Command, Moon, Plus, Sun, Terminal } from 'lucide-react';
import type { CareerTrack } from '../types/portfolio';

interface NavbarProps {
  activeTrack: CareerTrack;
  onSelectTrack: (track: CareerTrack) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenAddModal: (tab?: 'project' | 'experience' | 'achievement') => void;
  customCount: number;
}

export function Navbar({
  activeTrack,
  onSelectTrack,
  isDark,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenAddModal,
  customCount,
}: NavbarProps) {
  const tracks: { id: CareerTrack; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI / LLM' },
    { id: 'backend', label: 'Backend' },
    { id: 'product', label: 'Product' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 transition-transform group-hover:scale-105">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm">
            rahul<span className="text-cyan-400">.dev</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm text-[var(--text-secondary)] md:flex">
          <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
            Projects
          </a>
          <a href="#experience" className="transition-colors hover:text-[var(--text-primary)]">
            Experience
          </a>
          <a href="#achievements" className="transition-colors hover:text-[var(--text-primary)]">
            Achievements
          </a>
          <a href="#skills" className="transition-colors hover:text-[var(--text-primary)]">
            Skills
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Compact Lens Pill on lg */}
          <div className="hidden items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 lg:flex">
            {tracks.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  activeTrack === t.id
                    ? 'bg-cyan-500/15 text-cyan-400 shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="font-mono">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAddModal('project')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 text-xs font-medium text-cyan-400 transition-all hover:bg-cyan-500/20"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Entry</span>
            {customCount > 0 && (
              <span className="rounded-full bg-cyan-500/25 px-1.5 py-0.2 font-mono text-[10px]">
                {customCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
