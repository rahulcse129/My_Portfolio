export type CareerTrack = 'all' | 'ai' | 'backend' | 'product';

export interface ProfileInfo {
  name: string;
  handle: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  education: {
    institution: string;
    degree: string;
    graduation: string;
    cgpa: string;
  };
  lenses: Record<
    CareerTrack,
    {
      label: string;
      badge: string;
      headline: string;
      summary: string;
      metrics: { label: string; value: string; hint: string }[];
    }
  >;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  tracks: Exclude<CareerTrack, 'all'>[];
  tech: string[];
  summary: string;
  impactMetric: string;
  highlights: string[];
  architectureSteps: {
    step: string;
    component: string;
    detail: string;
  }[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoType?: 'margin' | 'opspilot' | 'exportsaathi' | 'apex' | 'scoopify';
  isCustom?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  period: string;
  current?: boolean;
  tracks: Exclude<CareerTrack, 'all'>[];
  summary: string;
  highlights: string[];
  tags: string[];
  isCustom?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'hackathon' | 'competitive' | 'fellowship' | 'award';
  reward: string;
  description: string;
  metricBadge?: string;
  isCustom?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  details: string;
  tracks: Exclude<CareerTrack, 'all'>[];
}

export interface SkillGroup {
  id: string;
  label: string;
  tracks: Exclude<CareerTrack, 'all'>[];
  skills: string[];
}

export interface PortfolioBundle {
  profile: ProfileInfo;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  skillGroups: SkillGroup[];
}
