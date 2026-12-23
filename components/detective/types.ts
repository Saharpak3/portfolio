export type Language = 'fa' | 'en';

export interface LocalizedString {
  fa: string;
  en: string;
}

export interface LocalizedStringArray {
  fa: string[];
  en: string[];
}

export interface EvidenceNode {
  id: string;
  index: number;
  title: LocalizedString;
  subtitle: LocalizedString;
  category: 'case_file' | 'profile' | 'weapons' | 'velaryn' | 'enterprise' | 'clients' | 'experience' | 'education' | 'contact';
  clueCode: string;
  stampText: LocalizedString;
  stampColor: 'red' | 'green' | 'amber';
  x: number;
  y: number;
  rotation?: number; // degrees for natural pin tilt
  pinnedBy?: 'red-pin' | 'brass-pin' | 'tape' | 'clip';
  arrowToNext?: {
    label: LocalizedString;
    direction: 'right' | 'down' | 'left' | 'up' | 'down-right' | 'down-left';
  };
}

export interface ProjectEvidence {
  id: string;
  title: LocalizedString;
  category: LocalizedString;
  description: LocalizedString;
  longDescription: LocalizedString;
  image?: string;
  tags: string[];
  link?: string;
  linkLabel?: LocalizedString;
  isConfidential?: boolean;
  confidentialNote?: LocalizedString;
  caseBadge: string;
  metrics?: LocalizedString[];
}

export interface ExperienceEvidence {
  role: LocalizedString;
  company: LocalizedString;
  period: LocalizedString;
  summary: LocalizedString;
  details: LocalizedStringArray;
  badge: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  category: string;
  isCore?: boolean;
}
