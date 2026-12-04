import { useEffect, useMemo, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { AchievementsSection } from './components/AchievementsSection';
import { AddEntryModal } from './components/AddEntryModal';
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons';
import { CommandPalette } from './components/CommandPalette';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  INITIAL_ACHIEVEMENTS,
  INITIAL_EXPERIENCES,
  INITIAL_PROJECTS,
  PROFILE,
} from './data/portfolio';
import type {
  AchievementItem,
  CareerTrack,
  ExperienceItem,
  ProjectItem,
} from './types/portfolio';

const STORAGE_KEYS = {
  projects: 'rahul_portfolio_custom_projects_v1',
  experiences: 'rahul_portfolio_custom_experiences_v1',
  achievements: 'rahul_portfolio_custom_achievements_v1',
  theme: 'rahul_portfolio_theme_v1',
};

function readStoredList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [activeTrack, setActiveTrack] = useState<CareerTrack>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [addModalState, setAddModalState] = useState<{
    open: boolean;
    tab: 'project' | 'experience' | 'achievement';
  }>({ open: false, tab: 'project' });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [customProjects, setCustomProjects] = useState<ProjectItem[]>(() =>
    readStoredList<ProjectItem>(STORAGE_KEYS.projects),
  );
  const [customExperiences, setCustomExperiences] = useState<ExperienceItem[]>(() =>
    readStoredList<ExperienceItem>(STORAGE_KEYS.experiences),
  );
  const [customAchievements, setCustomAchievements] = useState<AchievementItem[]>(() =>
    readStoredList<AchievementItem>(STORAGE_KEYS.achievements),
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(customProjects));
    } catch {
      // ignore
    }
  }, [customProjects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.experiences, JSON.stringify(customExperiences));
    } catch {
      // ignore
    }
  }, [customExperiences]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(customAchievements));
    } catch {
      // ignore
    }
  }, [customAchievements]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsCommandOpen(false);
        setInspectedProject(null);
        setAddModalState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allProjects = useMemo(
    () => [...customProjects, ...INITIAL_PROJECTS],
    [customProjects],
  );
  const allExperiences = useMemo(
    () => [...customExperiences, ...INITIAL_EXPERIENCES],
    [customExperiences],
  );
  const allAchievements = useMemo(
    () => [...customAchievements, ...INITIAL_ACHIEVEMENTS],
    [customAchievements],
  );

  const customCount =
    customProjects.length + customExperiences.length + customAchievements.length;

  const handleExportJson = () => {
    const payload = {
      profile: PROFILE,
      projects: allProjects,
      experiences: allExperiences,
      achievements: allAchievements,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rahul-pal-portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetCustom = () => {
    setCustomProjects([]);
    setCustomExperiences([]);
    setCustomAchievements([]);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenCommandPalette={() => setIsCommandOpen(true)}
        onOpenAddModal={(tab = 'project') => setAddModalState({ open: true, tab })}
        customCount={customCount}
      />

      <main>
        <Hero activeTrack={activeTrack} onSelectTrack={setActiveTrack} />

        <ProjectsSection
          projects={allProjects}
          activeTrack={activeTrack}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
          onInspectProject={setInspectedProject}
          onOpenAddProject={() => setAddModalState({ open: true, tab: 'project' })}
          onDeleteCustomProject={(id) =>
            setCustomProjects((prev) => prev.filter((p) => p.id !== id))
          }
        />

        <ExperienceSection
          experiences={allExperiences}
          activeTrack={activeTrack}
          onOpenAddExperience={() => setAddModalState({ open: true, tab: 'experience' })}
          onDeleteCustomExperience={(id) =>
            setCustomExperiences((prev) => prev.filter((exp) => exp.id !== id))
          }
        />

        <AchievementsSection
          achievements={allAchievements}
          onOpenAddAchievement={() => setAddModalState({ open: true, tab: 'achievement' })}
          onDeleteCustomAchievement={(id) =>
            setCustomAchievements((prev) => prev.filter((a) => a.id !== id))
          }
        />

        <SkillsSection
          activeTrack={activeTrack}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
          <div>
            <div className="font-mono text-sm font-semibold">
              {PROFILE.name} <span className="text-cyan-400">·</span> {PROFILE.location}
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Built with React, TypeScript & Tailwind CSS · Press{' '}
              <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl + K
              </kbd>{' '}
              for quick actions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-cyan-400"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-cyan-400"
            >
              <Phone className="h-3.5 w-3.5" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-400"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-400"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      {addModalState.open && (
        <AddEntryModal
          isOpen={addModalState.open}
          initialTab={addModalState.tab}
          onClose={() => setAddModalState((prev) => ({ ...prev, open: false }))}
          onAddProject={(proj) => setCustomProjects((prev) => [proj, ...prev])}
          onAddExperience={(exp) => setCustomExperiences((prev) => [exp, ...prev])}
          onAddAchievement={(ach) => setCustomAchievements((prev) => [ach, ...prev])}
          onExportJson={handleExportJson}
          onResetDefaults={handleResetCustom}
          customCount={customCount}
        />
      )}

      {isCommandOpen && (
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          projects={allProjects}
          onSelectTrack={setActiveTrack}
          onInspectProject={setInspectedProject}
          onOpenAddModal={(tab) => setAddModalState({ open: true, tab })}
        />
      )}
    </div>
  );
}

export default App;
