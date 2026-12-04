import { useMemo, useState } from 'react';
import { ArrowRight, Command, Plus, Search, X } from 'lucide-react';
import type { CareerTrack, ProjectItem } from '../types/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  onSelectTrack: (track: CareerTrack) => void;
  onInspectProject: (project: ProjectItem) => void;
  onOpenAddModal: (tab: 'project' | 'experience' | 'achievement') => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  projects,
  onSelectTrack,
  onInspectProject,
  onOpenAddModal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  const actions = useMemo(() => {
    const base = [
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Jump to Projects',
        run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Jump to Experience Timeline',
        run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-achievements',
        group: 'Navigate',
        label: 'Jump to Achievements & Certifications',
        run: () => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Jump to Skills Matrix',
        run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'lens-all',
        group: 'Career Lens',
        label: 'Switch Lens: All Tracks',
        run: () => onSelectTrack('all'),
      },
      {
        id: 'lens-ai',
        group: 'Career Lens',
        label: 'Switch Lens: AI & LLM Systems',
        run: () => onSelectTrack('ai'),
      },
      {
        id: 'lens-backend',
        group: 'Career Lens',
        label: 'Switch Lens: Backend & Cloud',
        run: () => onSelectTrack('backend'),
      },
      {
        id: 'lens-product',
        group: 'Career Lens',
        label: 'Switch Lens: Product & Founder',
        run: () => onSelectTrack('product'),
      },
      {
        id: 'add-proj',
        group: 'Portfolio Studio',
        label: 'Add New Project',
        run: () => onOpenAddModal('project'),
      },
      {
        id: 'add-exp',
        group: 'Portfolio Studio',
        label: 'Add New Experience',
        run: () => onOpenAddModal('experience'),
      },
      {
        id: 'add-ach',
        group: 'Portfolio Studio',
        label: 'Add New Achievement',
        run: () => onOpenAddModal('achievement'),
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Inspect Project',
        label: `${p.title} — ${p.subtitle}`,
        run: () => onInspectProject(p),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query, projects, onSelectTrack, onInspectProject, onOpenAddModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, switch career lens, or add entry..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {actions.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--text-secondary)]">
              No matching commands.
            </div>
          ) : (
            actions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => {
                  action.run();
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-cyan-500/12"
              >
                <div className="flex items-center gap-2.5">
                  <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-cyan-400">
                    {action.group}
                  </span>
                  <span>{action.label}</span>
                </div>
                {action.group === 'Portfolio Studio' ? (
                  <Plus className="h-3.5 w-3.5 text-cyan-400" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1">
            <Command className="h-3 w-3" /> K to toggle
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
