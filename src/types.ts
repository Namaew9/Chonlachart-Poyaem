export type TabId = 'home' | 'problems' | 'learn' | 'showcase' | 'submit-work' | 'login';

export type ProblemStatus = 'open' | 'progress' | 'solved';

export type ProblemCategory =
  | 'สิ่งแวดล้อม'
  | 'สุขภาพ/ผู้สูงอายุ'
  | 'เกษตรอัจฉริยะ'
  | 'ความปลอดภัย';

export interface ProblemItem {
  id: number;
  title: string;
  category: ProblemCategory;
  location: string;
  status: ProblemStatus;
  urgency: string;
  desc: string;
  affected: string;
  recommendedLearnId: number;
  challengeCount: number;
}

export type LearnCategory =
  | 'Design Thinking'
  | 'IoT & Coding'
  | 'AI & Digital'
  | 'Prototyping';

export interface LearningModule {
  id: number;
  title: string;
  category: LearnCategory;
  level: string;
  duration: string;
  color: string;
  summary: string;
  steps: string[];
}

export interface ShowcaseItem {
  id: number;
  title: string;
  team: string;
  year: string;
  problemId: number;
  problemTitle: string;
  tags: string[];
  color: string;
  likes: number;
  concept: string;
  impact: string;
  mediaUrl: string;
  imageUrl?: string;
}

export type UserRole = 'นักเรียน' | 'คุณครู' | 'ชุมชน';

export interface UserRecord {
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
}

export interface SessionUser {
  email: string;
  name: string;
  role: UserRole;
}

export interface ColorThemeOption {
  id: string;
  label: string;
  gradientClass: string;
  previewBg: string;
}
