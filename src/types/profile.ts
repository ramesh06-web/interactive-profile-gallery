export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlight: string;
}

export interface AchievementItem {
  title: string;
  year: string;
  detail: string;
}

export interface SocialLinks {
  email: string;
  website: string;
  linkedin: string;
  secondaryLabel: string;
  secondaryUrl: string;
}

export interface ProfileTheme {
  primary: string;
  secondary: string;
  accent: string;
  onPrimary: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  surface: string;
  surfaceElevated: string;
  heading: string;
  text: string;
  muted: string;
  border: string;
  borderStrong: string;
  pillBg: string;
  pillText: string;
  glowSoft: string;
  glowAccent: string;
  colorName: string;
  extractedFromPhoto: boolean;
}

export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
  shortIntro: string;
  personalQuote: string;
  about: string[];
  photoUrl: string;
  photoAlt: string;
  photoCredit: string;
  skills: string[];
  expertiseAreas: { label: string; level: number }[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  contact: SocialLinks;
  fallbackThemeSeeds: {
    primary: string;
    secondary: string;
    accent: string;
  };
}
