import rawPortfolio from './portfolio.json';
import type {
  AchievementItem,
  CertificationItem,
  ExperienceItem,
  PortfolioBundle,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const PORTFOLIO_DATA = rawPortfolio as PortfolioBundle;
export const PROFILE: ProfileInfo = PORTFOLIO_DATA.profile;
export const INITIAL_PROJECTS: ProjectItem[] = PORTFOLIO_DATA.projects;
export const INITIAL_EXPERIENCES: ExperienceItem[] = PORTFOLIO_DATA.experiences;
export const INITIAL_ACHIEVEMENTS: AchievementItem[] = PORTFOLIO_DATA.achievements;
export const CERTIFICATIONS: CertificationItem[] = PORTFOLIO_DATA.certifications;
export const SKILL_GROUPS: SkillGroup[] = PORTFOLIO_DATA.skillGroups;
