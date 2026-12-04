import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import type {
  AchievementItem,
  CareerTrack,
  ExperienceItem,
  PortfolioBundle,
  ProjectItem,
} from '../types/portfolio';

const REPO_OWNER = 'rahulcse129';
const REPO_NAME = 'My_Portfolio';
const DATA_PATH = 'src/data/portfolio.json';

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const clean = b64.replace(/\s/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

interface OwnerStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolio: PortfolioBundle;
  onUpdatePortfolio: (next: PortfolioBundle) => void;
}

type StudioTab = 'projects' | 'experiences' | 'achievements';

export function OwnerStudioModal({
  isOpen,
  onClose,
  portfolio,
  onUpdatePortfolio,
}: OwnerStudioModalProps) {
  const [tokenInput, setTokenInput] = useState('');
  const [activeToken, setActiveToken] = useState<string | null>(null);
  const [fileSha, setFileSha] = useState<string | null>(null);
  const [ownerLogin, setOwnerLogin] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [publishLoading, setPublishLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [tab, setTab] = useState<StudioTab>('projects');

  // Project form
  const [projTitle, setProjTitle] = useState('');
  const [projSubtitle, setProjSubtitle] = useState('');
  const [projYear, setProjYear] = useState('2026');
  const [projTrack, setProjTrack] = useState<Exclude<CareerTrack, 'all'>>('backend');
  const [projTech, setProjTech] = useState('');
  const [projMetric, setProjMetric] = useState('');
  const [projSummary, setProjSummary] = useState('');
  const [projHighlights, setProjHighlights] = useState('');
  const [projGithub, setProjGithub] = useState('https://github.com/rahulcse129');

  // Experience form
  const [expCompany, setExpCompany] = useState('');
  const [expRole, setExpRole] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expTrack, setExpTrack] = useState<Exclude<CareerTrack, 'all'>>('backend');
  const [expSummary, setExpSummary] = useState('');
  const [expHighlights, setExpHighlights] = useState('');
  const [expTags, setExpTags] = useState('');

  // Achievement form
  const [achTitle, setAchTitle] = useState('');
  const [achIssuer, setAchIssuer] = useState('');
  const [achYear, setAchYear] = useState('2026');
  const [achCategory, setAchCategory] = useState<AchievementItem['category']>('hackathon');
  const [achReward, setAchReward] = useState('');
  const [achDesc, setAchDesc] = useState('');

  if (!isOpen) return null;

  const verifyAndConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = tokenInput.trim();
    if (!token) return;
    setAuthLoading(true);
    setStatusMsg(null);

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      };

      const repoRes = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`,
        { headers },
      );
      if (!repoRes.ok) {
        throw new Error('Invalid token or repository access denied.');
      }
      const repoJson = (await repoRes.json()) as {
        permissions?: { push?: boolean };
      };
      if (!repoJson.permissions?.push) {
        throw new Error('This token does not have push/write permission on My_Portfolio.');
      }

      const userRes = await fetch('https://api.github.com/user', { headers });
      const userJson = userRes.ok ? ((await userRes.json()) as { login?: string }) : {};

      const fileRes = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${DATA_PATH}?ref=main`,
        { headers },
      );
      if (!fileRes.ok) {
        throw new Error(`Could not load ${DATA_PATH} from main branch.`);
      }
      const fileJson = (await fileRes.json()) as { sha: string; content: string };
      const remoteBundle = JSON.parse(base64ToUtf8(fileJson.content)) as PortfolioBundle;

      setActiveToken(token);
      setTokenInput('');
      setFileSha(fileJson.sha);
      setOwnerLogin(userJson.login ?? REPO_OWNER);
      onUpdatePortfolio(remoteBundle);
      setHasUnsavedChanges(false);
      setStatusMsg({
        type: 'ok',
        text: `Authenticated as @${userJson.login ?? REPO_OWNER}. Loaded live portfolio.json from main.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'GitHub verification failed.',
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const publishToGitHub = async () => {
    if (!activeToken || !fileSha) return;
    setPublishLoading(true);
    setStatusMsg(null);

    try {
      const jsonText = JSON.stringify(portfolio, null, 2) + '\n';
      const res = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${DATA_PATH}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${activeToken}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'chore: update portfolio details via Owner Studio',
            content: utf8ToBase64(jsonText),
            sha: fileSha,
            branch: 'main',
          }),
        },
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || `GitHub commit failed (${res.status}).`);
      }

      const data = (await res.json()) as { content?: { sha?: string } };
      if (data.content?.sha) {
        setFileSha(data.content.sha);
      }
      setHasUnsavedChanges(false);
      setStatusMsg({
        type: 'ok',
        text: 'Published to main! GitHub Actions is rebuilding the live site (~45s).',
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to publish to GitHub.',
      });
    } finally {
      setPublishLoading(false);
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projSummary.trim()) return;
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: projTitle.trim(),
      subtitle: projSubtitle.trim() || 'Featured Project',
      year: projYear.trim() || '2026',
      tracks: [projTrack],
      tech: projTech
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary: projSummary.trim(),
      impactMetric: projMetric.trim() || 'Production Build',
      highlights: projHighlights
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      architectureSteps: [],
      metrics: projMetric.trim() ? [{ label: 'Key Impact', value: projMetric.trim() }] : [],
      githubUrl: projGithub.trim() || undefined,
    };
    onUpdatePortfolio({ ...portfolio, projects: [newProj, ...portfolio.projects] });
    setHasUnsavedChanges(true);
    setProjTitle('');
    setProjSubtitle('');
    setProjTech('');
    setProjMetric('');
    setProjSummary('');
    setProjHighlights('');
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expCompany.trim() || !expRole.trim()) return;
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: expCompany.trim(),
      role: expRole.trim(),
      location: expLocation.trim() || 'Remote',
      type: 'Experience',
      period: expPeriod.trim() || '2026',
      tracks: [expTrack],
      summary: expSummary.trim() || `${expRole.trim()} at ${expCompany.trim()}.`,
      highlights: expHighlights
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      tags: expTags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onUpdatePortfolio({ ...portfolio, experiences: [newExp, ...portfolio.experiences] });
    setHasUnsavedChanges(true);
    setExpCompany('');
    setExpRole('');
    setExpLocation('');
    setExpPeriod('');
    setExpSummary('');
    setExpHighlights('');
    setExpTags('');
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim() || !achIssuer.trim()) return;
    const newAch: AchievementItem = {
      id: `ach-${Date.now()}`,
      title: achTitle.trim(),
      issuer: achIssuer.trim(),
      year: achYear.trim() || '2026',
      category: achCategory,
      reward: achReward.trim() || 'Recognition',
      description: achDesc.trim() || `${achTitle.trim()} awarded by ${achIssuer.trim()}.`,
    };
    onUpdatePortfolio({ ...portfolio, achievements: [newAch, ...portfolio.achievements] });
    setHasUnsavedChanges(true);
    setAchTitle('');
    setAchIssuer('');
    setAchReward('');
    setAchDesc('');
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(portfolio, null, 2) + '\n'], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputClass =
    'w-full rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-medium outline-none focus:bg-[var(--bg-surface)]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="brutal-card max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b-2 border-[var(--border-ink)] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded border border-[#18181B] bg-[#F6D860] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#18181B]">
              <Lock className="h-3 w-3" />
              Owner-Only Live Studio
            </div>
            <h3 className="mt-1.5 font-display text-xl font-black uppercase">
              Publish Updates to {REPO_OWNER}/{REPO_NAME}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Changes commit directly to <code className="font-mono">{DATA_PATH}</code> on{' '}
              <code className="font-mono">main</code> via your GitHub token—visitors never see edit controls.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="brutal-btn cursor-pointer rounded-lg bg-[var(--bg-elevated)] p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {statusMsg && (
          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#18181B] px-3.5 py-2.5 text-xs font-bold text-[#18181B] ${
              statusMsg.type === 'ok' ? 'bg-[#74E39A]' : 'bg-[#FECACA]'
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {statusMsg.text}
            </span>
            {statusMsg.type === 'ok' && (
              <a
                href={`https://github.com/${REPO_OWNER}/${REPO_NAME}/actions`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                View Deploy <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}

        {!activeToken ? (
          <form onSubmit={verifyAndConnect} className="mt-5 space-y-4">
            <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <div className="font-bold text-[var(--text-primary)]">
                One-time GitHub Fine-Grained Token setup:
              </div>
              <ol className="mt-1.5 list-inside list-decimal space-y-1">
                <li>
                  Create a Fine-Grained PAT on GitHub scoped <strong>only</strong> to{' '}
                  <code className="font-mono">{REPO_OWNER}/{REPO_NAME}</code>.
                </li>
                <li>
                  Grant <strong>Repository permissions → Contents: Read and write</strong>.
                </li>
                <li>Paste the token below—it stays only in memory for this session.</li>
              </ol>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-bold uppercase">
                GitHub Personal Access Token
              </label>
              <input
                type="password"
                required
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="github_pat_..."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="brutal-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#18181B] py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              {authLoading ? 'Verifying Repository Access...' : 'Verify Ownership & Unlock Studio'}
            </button>
          </form>
        ) : (
          <>
            {/* Connected Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs">
              <span className="font-mono font-bold">
                Signed in as @{ownerLogin} · {hasUnsavedChanges ? 'Unsaved changes ready' : 'In sync with main'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={downloadJson}
                  className="brutal-btn inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-bold"
                >
                  <Download className="h-3.5 w-3.5" />
                  JSON
                </button>
                <button
                  type="button"
                  onClick={publishToGitHub}
                  disabled={publishLoading || !hasUnsavedChanges}
                  className="brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#74E39A] px-3 py-1 text-xs font-bold text-[#18181B] disabled:opacity-50"
                >
                  <UploadCloud className="h-3.5 w-3.5" />
                  {publishLoading ? 'Publishing...' : 'Publish Live'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveToken(null);
                    setFileSha(null);
                    setOwnerLogin(null);
                    setStatusMsg(null);
                  }}
                  title="Sign out"
                  className="brutal-btn cursor-pointer rounded-lg bg-[#FECACA] p-1.5 text-[#18181B]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] p-1">
              {(['projects', 'experiences', 'achievements'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold capitalize transition-colors ${
                    tab === t
                      ? 'border-2 border-[#18181B] bg-[#F6D860] text-[#18181B]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t} ({portfolio[t].length})
                </button>
              ))}
            </div>

            {/* Existing Items List (Delete) */}
            <div className="mt-4 space-y-2">
              {tab === 'projects' &&
                portfolio.projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-bold">{p.title}</span>{' '}
                      <span className="text-[var(--text-secondary)]">— {p.subtitle}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdatePortfolio({
                          ...portfolio,
                          projects: portfolio.projects.filter((x) => x.id !== p.id),
                        });
                        setHasUnsavedChanges(true);
                      }}
                      className="brutal-btn cursor-pointer rounded bg-[#FECACA] p-1 text-[#18181B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

              {tab === 'experiences' &&
                portfolio.experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-2 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-bold">{exp.company}</span>{' '}
                      <span className="text-[var(--text-secondary)]">— {exp.role}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdatePortfolio({
                          ...portfolio,
                          experiences: portfolio.experiences.filter((x) => x.id !== exp.id),
                        });
                        setHasUnsavedChanges(true);
                      }}
                      className="brutal-btn cursor-pointer rounded bg-[#FECACA] p-1 text-[#18181B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

              {tab === 'achievements' &&
                portfolio.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="flex items-center justify-between gap-2 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-bold">{ach.title}</span>{' '}
                      <span className="text-[var(--text-secondary)]">· {ach.reward}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdatePortfolio({
                          ...portfolio,
                          achievements: portfolio.achievements.filter((x) => x.id !== ach.id),
                        });
                        setHasUnsavedChanges(true);
                      }}
                      className="brutal-btn cursor-pointer rounded bg-[#FECACA] p-1 text-[#18181B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
            </div>

            {/* Add New Form */}
            {tab === 'projects' && (
              <form onSubmit={handleAddProject} className="mt-5 space-y-3 border-t-2 border-[var(--border-ink)] pt-4">
                <div className="font-mono text-xs font-bold uppercase">Add New Project</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required value={projTitle} onChange={(e) => setProjTitle(e.target.value)} placeholder="Project title *" className={inputClass} />
                  <input value={projSubtitle} onChange={(e) => setProjSubtitle(e.target.value)} placeholder="Subtitle" className={inputClass} />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input value={projYear} onChange={(e) => setProjYear(e.target.value)} placeholder="Year" className={inputClass} />
                  <select value={projTrack} onChange={(e) => setProjTrack(e.target.value as Exclude<CareerTrack, 'all'>)} className={inputClass}>
                    <option value="backend">Backend &amp; Cloud</option>
                    <option value="ai">AI &amp; LLM</option>
                    <option value="product">Product &amp; Strategy</option>
                  </select>
                  <input value={projMetric} onChange={(e) => setProjMetric(e.target.value)} placeholder="Impact metric" className={inputClass} />
                </div>
                <input value={projTech} onChange={(e) => setProjTech(e.target.value)} placeholder="Tech stack (comma-separated)" className={inputClass} />
                <textarea required rows={2} value={projSummary} onChange={(e) => setProjSummary(e.target.value)} placeholder="Summary *" className={inputClass} />
                <textarea rows={2} value={projHighlights} onChange={(e) => setProjHighlights(e.target.value)} placeholder="Highlights (one per line)" className={inputClass} />
                <input value={projGithub} onChange={(e) => setProjGithub(e.target.value)} placeholder="GitHub URL" className={inputClass} />
                <button type="submit" className="brutal-btn inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#F6D860] py-2 text-xs font-bold text-[#18181B]">
                  <Plus className="h-4 w-4" /> Stage Project (Click Publish Live above to save)
                </button>
              </form>
            )}

            {tab === 'experiences' && (
              <form onSubmit={handleAddExperience} className="mt-5 space-y-3 border-t-2 border-[var(--border-ink)] pt-4">
                <div className="font-mono text-xs font-bold uppercase">Add New Experience</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required value={expCompany} onChange={(e) => setExpCompany(e.target.value)} placeholder="Company *" className={inputClass} />
                  <input required value={expRole} onChange={(e) => setExpRole(e.target.value)} placeholder="Role *" className={inputClass} />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input value={expPeriod} onChange={(e) => setExpPeriod(e.target.value)} placeholder="Period" className={inputClass} />
                  <input value={expLocation} onChange={(e) => setExpLocation(e.target.value)} placeholder="Location" className={inputClass} />
                  <select value={expTrack} onChange={(e) => setExpTrack(e.target.value as Exclude<CareerTrack, 'all'>)} className={inputClass}>
                    <option value="backend">Backend &amp; Cloud</option>
                    <option value="ai">AI &amp; LLM</option>
                    <option value="product">Product &amp; Strategy</option>
                  </select>
                </div>
                <textarea rows={2} value={expSummary} onChange={(e) => setExpSummary(e.target.value)} placeholder="Summary" className={inputClass} />
                <textarea rows={2} value={expHighlights} onChange={(e) => setExpHighlights(e.target.value)} placeholder="Highlights (one per line)" className={inputClass} />
                <input value={expTags} onChange={(e) => setExpTags(e.target.value)} placeholder="Tags (comma-separated)" className={inputClass} />
                <button type="submit" className="brutal-btn inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#F6D860] py-2 text-xs font-bold text-[#18181B]">
                  <Plus className="h-4 w-4" /> Stage Experience (Click Publish Live above to save)
                </button>
              </form>
            )}

            {tab === 'achievements' && (
              <form onSubmit={handleAddAchievement} className="mt-5 space-y-3 border-t-2 border-[var(--border-ink)] pt-4">
                <div className="font-mono text-xs font-bold uppercase">Add New Achievement</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required value={achTitle} onChange={(e) => setAchTitle(e.target.value)} placeholder="Title *" className={inputClass} />
                  <input required value={achIssuer} onChange={(e) => setAchIssuer(e.target.value)} placeholder="Issuer *" className={inputClass} />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input value={achYear} onChange={(e) => setAchYear(e.target.value)} placeholder="Year" className={inputClass} />
                  <select value={achCategory} onChange={(e) => setAchCategory(e.target.value as AchievementItem['category'])} className={inputClass}>
                    <option value="hackathon">Hackathon</option>
                    <option value="competitive">Competitive</option>
                    <option value="fellowship">Fellowship</option>
                    <option value="award">Award</option>
                  </select>
                  <input value={achReward} onChange={(e) => setAchReward(e.target.value)} placeholder="Prize / Reward" className={inputClass} />
                </div>
                <textarea rows={2} value={achDesc} onChange={(e) => setAchDesc(e.target.value)} placeholder="Description" className={inputClass} />
                <button type="submit" className="brutal-btn inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#F6D860] py-2 text-xs font-bold text-[#18181B]">
                  <Plus className="h-4 w-4" /> Stage Achievement (Click Publish Live above to save)
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
