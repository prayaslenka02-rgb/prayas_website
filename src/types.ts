export type ThemeStance = 'shadow' | 'crimson' | 'jade';

export type SkillCategory = 
  | 'Programming Languages'
  | 'Artificial Intelligence & ML'
  | 'Data Science'
  | 'Computer Vision'
  | 'Development Tools'
  | 'Creative Technology';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  jutsuName: string;
  iconName: string;
  description: string;
  status: 'Mastered' | 'Active Practice' | 'Learning';
}

export interface ProjectItem {
  id: string;
  title: string;
  japaneseTitle?: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  category: 'AI / ML' | 'Web Dev' | 'Computer Vision';
  ninjaRank: 'S-Rank Jutsu' | 'A-Rank Scroll' | 'B-Rank Prototype';
  githubUrl?: string;
  demoUrl?: string;
  hasInteractiveDemo?: boolean;
}

export interface EducationItem {
  institution: string;
  japaneseTitle?: string;
  degree: string;
  department: string;
  period: string;
  location: string;
  cgpa: string;
  highlights: string[];
}

export interface ContactInfo {
  email: string;
  location: string;
  linkedin: string;
  github: string;
}
