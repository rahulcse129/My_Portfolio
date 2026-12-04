import { useState } from 'react';
import { Download, Plus, RotateCcw, X } from 'lucide-react';
import type {
  AchievementItem,
  CareerTrack,
  ExperienceItem,
  ProjectItem,
} from '../types/portfolio';

type EntryTab = 'project' | 'experience' | 'achievement';

interface AddEntryModalProps {
  isOpen: boolean;
  initialTab: EntryTab;
  onClose: () => void;
  onAddProject: (project: ProjectItem) => void;
  onAddExperience: (experience: ExperienceItem) => void;
  onAddAchievement: (achievement: AchievementItem) => void;
  onExportJson: () => void;
  onResetDefaults: () => void;
  customCount: number;
}

export function AddEntryModal({
  isOpen,
  initialTab,
  onClose,
  onAddProject,
  onAddExperience,
  onAddAchievement,
  onExportJson,
  onResetDefaults,
  customCount,
}: AddEntryModalProps) {
  const [tab, setTab] = useState<EntryTab>(initialTab);

  // Project fields
  const [projTitle, setProjTitle] = useState('');
  const [projSubtitle, setProjSubtitle] = useState('');
  const [projYear, setProjYear] = useState('2026');
  const [projTrack, setProjTrack] = useState<Exclude<CareerTrack, 'all'>>('backend');
  const [projTech, setProjTech] = useState('');
  const [projMetric, setProjMetric] = useState('');
  const [projSummary, setProjSummary] = useState('');
  const [projHighlights, setProjHighlights] = useState('');
  const [projGithub, setProjGithub] = useState('https://github.com/rahulcse129');

  // Experience fields
  const [expCompany, setExpCompany] = useState('');
  const [expRole, setExpRole] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expTrack, setExpTrack] = useState<Exclude<CareerTrack, 'all'>>('backend');
  const [expSummary, setExpSummary] = useState('');
  const [expHighlights, setExpHighlights] = useState('');
  const [expTags, setExpTags] = useState('');

  // Achievement fields
  const [achTitle, setAchTitle] = useState('');
  const [achIssuer, setAchIssuer] = useState('');
  const [achYear, setAchYear] = useState('2026');
  const [achCategory, setAchCategory] = useState<AchievementItem['category']>('hackathon');
  const [achReward, setAchReward] = useState('');
  const [achDesc, setAchDesc] = useState('');

  if (!isOpen) return null;

  const submitProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projSummary.trim()) return;
    const techList = projTech
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const bullets = projHighlights
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddProject({
      id: `custom-proj-${Date.now()}`,
      title: projTitle.trim(),
      subtitle: projSubtitle.trim() || 'Custom Portfolio Project',
      year: projYear.trim() || '2026',
      tracks: [projTrack],
      tech: techList.length > 0 ? techList : ['TypeScript'],
      summary: projSummary.trim(),
      impactMetric: projMetric.trim() || 'Featured Build',
      highlights: bullets.length > 0 ? bullets : [projSummary.trim()],
      architectureSteps: [],
      metrics: projMetric.trim()
        ? [{ label: 'Key Impact', value: projMetric.trim() }]
        : [],
      githubUrl: projGithub.trim() || undefined,
      isCustom: true,
    });
    setProjTitle('');
    setProjSubtitle('');
    setProjTech('');
    setProjMetric('');
    setProjSummary('');
    setProjHighlights('');
    onClose();
  };

  const submitExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expCompany.trim() || !expRole.trim()) return;
    const bullets = expHighlights
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const tags = expTags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddExperience({
      id: `custom-exp-${Date.now()}`,
      company: expCompany.trim(),
      role: expRole.trim(),
      location: expLocation.trim() || 'Remote',
      type: 'Experience',
      period: expPeriod.trim() || '2026',
      tracks: [expTrack],
      summary: expSummary.trim() || `${expRole.trim()} at ${expCompany.trim()}.`,
      highlights: bullets,
      tags: tags.length > 0 ? tags : [expTrack.toUpperCase()],
      isCustom: true,
    });
    setExpCompany('');
    setExpRole('');
    setExpLocation('');
    setExpPeriod('');
    setExpSummary('');
    setExpHighlights('');
    setExpTags('');
    onClose();
  };

  const submitAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim() || !achIssuer.trim()) return;
    onAddAchievement({
      id: `custom-ach-${Date.now()}`,
      title: achTitle.trim(),
      issuer: achIssuer.trim(),
      year: achYear.trim() || '2026',
      category: achCategory,
      reward: achReward.trim() || 'Recognition',
      description: achDesc.trim() || `${achTitle.trim()} awarded by ${achIssuer.trim()}.`,
      isCustom: true,
    });
    setAchTitle('');
    setAchIssuer('');
    setAchReward('');
    setAchDesc('');
    onClose();
  };

  const inputClass =
    'w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm outline-none transition-colors focus:border-cyan-500/60';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h3 className="text-lg font-bold">Portfolio Studio — Add & Manage Entries</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Add new projects, experiences, or achievements directly (auto-saved in browser storage).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
          {(['project', 'experience', 'achievement'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold capitalize transition-colors ${
                tab === t
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              + {t}
            </button>
          ))}
        </div>

        {tab === 'project' && (
          <form onSubmit={submitProject} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project title *"
                className={inputClass}
              />
              <input
                value={projSubtitle}
                onChange={(e) => setProjSubtitle(e.target.value)}
                placeholder="Subtitle (e.g. Distributed Cache)"
                className={inputClass}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={projYear}
                onChange={(e) => setProjYear(e.target.value)}
                placeholder="Year"
                className={inputClass}
              />
              <select
                value={projTrack}
                onChange={(e) => setProjTrack(e.target.value as Exclude<CareerTrack, 'all'>)}
                className={inputClass}
              >
                <option value="backend">Backend & Cloud</option>
                <option value="ai">AI & LLM</option>
                <option value="product">Product</option>
              </select>
              <input
                value={projMetric}
                onChange={(e) => setProjMetric(e.target.value)}
                placeholder="Impact metric (e.g. 40ms p99)"
                className={inputClass}
              />
            </div>
            <input
              value={projTech}
              onChange={(e) => setProjTech(e.target.value)}
              placeholder="Tech stack (comma-separated: Go, Redis, Docker)"
              className={inputClass}
            />
            <textarea
              required
              rows={2}
              value={projSummary}
              onChange={(e) => setProjSummary(e.target.value)}
              placeholder="Short summary *"
              className={inputClass}
            />
            <textarea
              rows={2}
              value={projHighlights}
              onChange={(e) => setProjHighlights(e.target.value)}
              placeholder="Key bullet highlights (one per line)"
              className={inputClass}
            />
            <input
              value={projGithub}
              onChange={(e) => setProjGithub(e.target.value)}
              placeholder="GitHub URL"
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-cyan-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              <Plus className="h-4 w-4" />
              Save Project to Portfolio
            </button>
          </form>
        )}

        {tab === 'experience' && (
          <form onSubmit={submitExperience} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={expCompany}
                onChange={(e) => setExpCompany(e.target.value)}
                placeholder="Company / Organization *"
                className={inputClass}
              />
              <input
                required
                value={expRole}
                onChange={(e) => setExpRole(e.target.value)}
                placeholder="Role / Title *"
                className={inputClass}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={expPeriod}
                onChange={(e) => setExpPeriod(e.target.value)}
                placeholder="Period (e.g. Jun 2026 – Present)"
                className={inputClass}
              />
              <input
                value={expLocation}
                onChange={(e) => setExpLocation(e.target.value)}
                placeholder="Location"
                className={inputClass}
              />
              <select
                value={expTrack}
                onChange={(e) => setExpTrack(e.target.value as Exclude<CareerTrack, 'all'>)}
                className={inputClass}
              >
                <option value="backend">Backend & Cloud</option>
                <option value="ai">AI & LLM</option>
                <option value="product">Product</option>
              </select>
            </div>
            <textarea
              rows={2}
              value={expSummary}
              onChange={(e) => setExpSummary(e.target.value)}
              placeholder="Role summary"
              className={inputClass}
            />
            <textarea
              rows={2}
              value={expHighlights}
              onChange={(e) => setExpHighlights(e.target.value)}
              placeholder="Impact bullets (one per line)"
              className={inputClass}
            />
            <input
              value={expTags}
              onChange={(e) => setExpTags(e.target.value)}
              placeholder="Tags (comma-separated: AWS, FastAPI, Leadership)"
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-cyan-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              <Plus className="h-4 w-4" />
              Save Experience to Portfolio
            </button>
          </form>
        )}

        {tab === 'achievement' && (
          <form onSubmit={submitAchievement} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={achTitle}
                onChange={(e) => setAchTitle(e.target.value)}
                placeholder="Achievement title *"
                className={inputClass}
              />
              <input
                required
                value={achIssuer}
                onChange={(e) => setAchIssuer(e.target.value)}
                placeholder="Issuer / Event *"
                className={inputClass}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={achYear}
                onChange={(e) => setAchYear(e.target.value)}
                placeholder="Year"
                className={inputClass}
              />
              <select
                value={achCategory}
                onChange={(e) => setAchCategory(e.target.value as AchievementItem['category'])}
                className={inputClass}
              >
                <option value="hackathon">Hackathon</option>
                <option value="competitive">Competitive Coding</option>
                <option value="fellowship">Fellowship</option>
                <option value="award">Award</option>
              </select>
              <input
                value={achReward}
                onChange={(e) => setAchReward(e.target.value)}
                placeholder="Prize / Rank"
                className={inputClass}
              />
            </div>
            <textarea
              rows={3}
              value={achDesc}
              onChange={(e) => setAchDesc(e.target.value)}
              placeholder="Describe what you achieved"
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              <Plus className="h-4 w-4" />
              Save Achievement to Portfolio
            </button>
          </form>
        )}

        {/* Export & Reset Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Download className="h-3.5 w-3.5" />
            Export Portfolio JSON
          </button>

          {customCount > 0 && (
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-medium text-rose-400 hover:bg-rose-500/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear {customCount} Custom Entry(s)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
