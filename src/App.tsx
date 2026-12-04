import { useEffect, useMemo, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { AchievementsSection } from './components/AchievementsSection';
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons';
import { CommandPalette } from './components/CommandPalette';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { Sidebar } from './components/Sidebar';
import { SkillsSection } from './components/SkillsSection';
import { PORTFOLIO_DATA } from './data/portfolio';
import type {
  CareerTrack,
  PortfolioBundle,
  ProjectItem,
} from './types/portfolio';

const THEME_STORAGE_KEY = 'rahul_portfolio_theme_v2';

function hasOwnerQueryFlag(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('owner') === '1' || window.location.hash === '#owner';
  } catch {
    return false;
  }
}

export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioBundle>(PORTFOLIO_DATA);
  const [activeTrack, setActiveTrack] = useState<CareerTrack>('all');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isOwnerMode] = useState<boolean>(() => hasOwnerQueryFlag());
  const [ownerStudioOpen, setOwnerStudioOpen] = useState<boolean>(() => hasOwnerQueryFlag());

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsCommandOpen(false);
        setInspectedProject(null);
        setMobileMenuOpen(false);
        setOwnerStudioOpen(false);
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

  const counts = useMemo(
    () => ({
      projects: portfolio.projects.length,
      experiences: portfolio.experiences.length,
      achievements: portfolio.achievements.length,
      allTracks: portfolio.projects.length + portfolio.experiences.length,
      ai:
        portfolio.projects.filter((p) => p.tracks.includes('ai')).length +
        portfolio.experiences.filter((e) => e.tracks.includes('ai')).length,
      backend:
        portfolio.projects.filter((p) => p.tracks.includes('backend')).length +
        portfolio.experiences.filter((e) => e.tracks.includes('backend')).length,
      product:
        portfolio.projects.filter((p) => p.tracks.includes('product')).length +
        portfolio.experiences.filter((e) => e.tracks.includes('product')).length,
    }),
    [portfolio],
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Sidebar
        activeSection={activeSection}
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        onOpenCommandPalette={() => setIsCommandOpen(true)}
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
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          isOwnerMode={isOwnerMode}
          onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
        />

        <main className="flex-1">
          <Hero
            activeTrack={activeTrack}
            onSelectTrack={setActiveTrack}
            projects={portfolio.projects}
            onInspectProject={setInspectedProject}
          />

          <ProjectsSection
            projects={portfolio.projects}
            activeTrack={activeTrack}
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
            onInspectProject={setInspectedProject}
          />

          <ExperienceSection
            experiences={portfolio.experiences}
            activeTrack={activeTrack}
          />

          <AchievementsSection achievements={portfolio.achievements} />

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
                {portfolio.profile.name} · {portfolio.profile.location}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Built with React, TypeScript &amp; Tailwind CSS · Press{' '}
                <kbd className="kbd-key">Ctrl</kbd> <kbd className="kbd-key">K</kbd> to search
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <a
                href={`mailto:${portfolio.profile.email}`}
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5"
              >
                <Mail className="h-3.5 w-3.5" />
                {portfolio.profile.email}
              </a>
              <a
                href={`tel:${portfolio.profile.phone}`}
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5"
              >
                <Phone className="h-3.5 w-3.5" />
                {portfolio.profile.phone}
              </a>
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F6D860] px-2.5 py-1.5 text-[#18181B]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={portfolio.profile.linkedin}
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

      {isOwnerMode && (
        <OwnerStudioModal
          isOpen={ownerStudioOpen}
          onClose={() => setOwnerStudioOpen(false)}
          portfolio={portfolio}
          onUpdatePortfolio={setPortfolio}
        />
      )}

      {isCommandOpen && (
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          projects={portfolio.projects}
          onSelectTrack={setActiveTrack}
          onInspectProject={setInspectedProject}
        />
      )}
    </div>
  );
}

export default App;
