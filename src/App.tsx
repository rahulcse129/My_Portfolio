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
import { Sidebar } from './components/Sidebar';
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
  theme: 'rahul_portfolio_theme_v2',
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
  const [activeSection, setActiveSection] = useState<string>('top');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [addModalState, setAddModalState] = useState<{
    open: boolean;
    tab: 'project' | 'experience' | 'achievement';
  }>({ open: false, tab: 'project' });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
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
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setAddModalState({ open: true, tab: 'project' });
      } else if (e.key === 'Escape') {
        setIsCommandOpen(false);
        setInspectedProject(null);
        setMobileMenuOpen(false);
        setAddModalState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const ids = ['top', 'projects', 'experience', 'achievements', 'skills'];
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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

  const counts = useMemo(
    () => ({
      projects: allProjects.length,
      experiences: allExperiences.length,
      achievements: allAchievements.length,
      allTracks: allProjects.length + allExperiences.length,
      ai:
        allProjects.filter((p) => p.tracks.includes('ai')).length +
        allExperiences.filter((e) => e.tracks.includes('ai')).length,
      backend:
        allProjects.filter((p) => p.tracks.includes('backend')).length +
        allExperiences.filter((e) => e.tracks.includes('backend')).length,
      product:
        allProjects.filter((p) => p.tracks.includes('product')).length +
        allExperiences.filter((e) => e.tracks.includes('product')).length,
      custom: customCount,
    }),
    [allProjects, allExperiences, allAchievements, customCount],
  );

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
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Sidebar
        activeSection={activeSection}
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        onOpenCommandPalette={() => setIsCommandOpen(true)}
        onOpenAddModal={(tab = 'project') => setAddModalState({ open: true, tab })}
        onExportJson={handleExportJson}
        counts={counts}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenCommandPalette={() => setIsCommandOpen(true)}
          onOpenAddModal={(tab = 'project') => setAddModalState({ open: true, tab })}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          customCount={customCount}
        />

        <main className="flex-1">
          <Hero
            activeTrack={activeTrack}
            onSelectTrack={setActiveTrack}
            projects={allProjects}
            onInspectProject={setInspectedProject}
            onOpenAddModal={(tab = 'project') => setAddModalState({ open: true, tab })}
          />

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

        <footer className="border-t-2 border-[var(--border-ink)] bg-[var(--bg-surface)] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display text-sm font-black uppercase">
                {PROFILE.name} · {PROFILE.location}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Built with React, TypeScript &amp; Tailwind CSS · Press{' '}
                <kbd className="kbd-key">Ctrl</kbd> <kbd className="kbd-key">K</kbd> to search
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <a
                href={`mailto:${PROFILE.email}`}
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F6D860] px-2.5 py-1.5 text-[#18181B]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[#BAE6FD] px-2.5 py-1.5 text-[#18181B]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      {addModalState.open && (
        <AddEntryModal
          key={addModalState.tab}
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
