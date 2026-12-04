import { Menu, Moon, Plus, Settings, Sun } from 'lucide-react';
import type { CareerTrack } from '../types/portfolio';

interface NavbarProps {
  activeTrack: CareerTrack;
  onSelectTrack: (track: CareerTrack) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenAddModal: (tab?: 'project' | 'experience' | 'achievement') => void;
  onOpenMobileMenu: () => void;
  customCount: number;
}

export function Navbar({
  activeTrack,
  onSelectTrack,
  isDark,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenAddModal,
  onOpenMobileMenu,
  customCount,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-[var(--border-ink)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Mobile drawer trigger + Breadcrumb + Keyboard Hints */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="brutal-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[var(--bg-surface)] lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Dashboard
          </span>

          <span className="hidden h-4 w-[1.5px] bg-[var(--border-subtle)] md:inline-block" />

          <div className="hidden items-center gap-3 text-xs text-[var(--text-secondary)] md:flex">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <kbd className="kbd-key">Ctrl</kbd>
              <kbd className="kbd-key">K</kbd>
              <span>search</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAddModal('project')}
              className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <kbd className="kbd-key">Ctrl</kbd>
              <kbd className="kbd-key">E</kbd>
              <span>add entry</span>
            </button>
          </div>
        </div>

        {/* Right: Track Switcher + Mint Status Pill + Theme + Studio */}
        <div className="flex items-center gap-2">
          <select
            aria-label="Select career lens"
            value={activeTrack}
            onChange={(e) => onSelectTrack(e.target.value as CareerTrack)}
            className="brutal-btn cursor-pointer rounded-lg bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-semibold outline-none"
          >
            <option value="all">All Tracks</option>
            <option value="ai">AI & LLM</option>
            <option value="backend">Backend & Cloud</option>
            <option value="product">Product &amp; Strategy</option>
          </select>

          <div className="hidden items-center gap-1.5 rounded-lg border-2 border-[#18181B] bg-[#74E39A] px-2.5 py-1 font-mono text-xs font-bold text-[#18181B] shadow-[2px_2px_0_var(--shadow-ink)] sm:inline-flex">
            <span className="h-2 w-2 rounded-full border border-[#18181B] bg-[#18181B]" />
            <span>OPEN 2027</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={isDark ? 'Switch to warm paper light mode' : 'Switch to dark mode'}
            className="brutal-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[var(--bg-surface)]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenAddModal('project')}
            title="Portfolio Studio (Add / Export)"
            className="brutal-btn relative flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#F6D860] px-2.5 text-xs font-bold text-[#18181B]"
          >
            <Plus className="h-3.5 w-3.5" />
            <Settings className="hidden h-3.5 w-3.5 sm:inline" />
            {customCount > 0 && (
              <span className="rounded border border-[#18181B] bg-white px-1 font-mono text-[10px]">
                {customCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
