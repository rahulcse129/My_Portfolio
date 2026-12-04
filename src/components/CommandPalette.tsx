import { useMemo, useState } from 'react';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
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
        id: 'nav-top',
        group: 'Navigate',
        label: 'Jump to Overview',
        run: () => document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }),
      },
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
        label: 'Switch Lens: Product & Strategy',
        run: () => onSelectTrack('product'),
      },
      {
        id: 'add-proj',
        group: 'Studio',
        label: 'Add New Project',
        run: () => onOpenAddModal('project'),
      },
      {
        id: 'add-exp',
        group: 'Studio',
        label: 'Add New Experience',
        run: () => onOpenAddModal('experience'),
      },
      {
        id: 'add-ach',
        group: 'Studio',
        label: 'Add New Achievement',
        run: () => onOpenAddModal('achievement'),
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Inspect',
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="brutal-card w-full max-w-lg overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b-2 border-[var(--border-ink)] px-4 py-3">
          <Search className="h-4 w-4" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, switch career lens, or add entry..."
            className="w-full bg-transparent text-sm font-medium outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="brutal-btn cursor-pointer rounded-md bg-[var(--bg-elevated)] p-1"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {actions.length === 0 ? (
            <div className="p-6 text-center text-xs font-medium text-[var(--text-secondary)]">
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
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-[#F6D860] hover:text-[#18181B]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="rounded border border-[#18181B] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                    {action.group}
                  </span>
                  <span>{action.label}</span>
                </div>
                {action.group === 'Studio' ? (
                  <Plus className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-[11px] font-semibold">
          <span>Ctrl + K to toggle</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
