export type Gender = 'male' | 'female';

export type ListSectionId =
  | 'profile'
  | 'vision'
  | 'plans'
  | 'lessons'
  | 'certificates'
  | 'activities'
  | 'assessments'
  | 'visits'
  | 'achievements'
  | 'communication'
  | 'evidences'
  | 'reflection';

export type SectionId = 'dashboard' | 'cover' | ListSectionId | 'about';

export interface CoverData {
  name: string;
  email: string;
  subject: string;
  school: string;
  educationOffice: string;
  schoolYear: string;
  vision: string;
  principalName: string;
  customEmblem?: string;
}

export interface ProfileData {
  fullName: string;
  employeeId: string;
  specialization: string;
  degree: string;
  qualification: string;
  yearsOfExperience: string;
  school: string;
  educationOffice: string;
  email: string;
  phone: string;
  bio: string;
}

export interface VisionCoreData {
  vision: string;
  mission: string;
  values: string;
}

export interface PortfolioEntry {
  id: string;
  title: string;
  subject?: string;
  date?: string;
  image?: string;
  createdAt: number;
  updatedAt: number;
  // Section-specific flexible fields
  category?: string; // plan type, goal type, achievement type, comm method, profile entry type, visit type, activity type
  semester?: string;
  grade?: string;
  status?: string;
  objectives?: string;
  strategy?: string;
  tools?: string;
  assessment?: string;
  provider?: string;
  hours?: number | string;
  description?: string;
  outcomes?: string;
  studentCount?: number | string;
  successRate?: number | string;
  excellentCount?: number | string;
  remedialPlan?: string;
  visitor?: string;
  strengths?: string;
  recommendations?: string;
  actionTaken?: string;
  issuingBody?: string;
  feedback?: string;
  referenceNote?: string;
  wentWell?: string;
  challenges?: string;
  nextPlan?: string;
  notes?: string;
}

export interface PortfolioState {
  version: number;
  gender: Gender | null;
  lastSavedAt: string | null;
  cover: CoverData;
  profile: ProfileData;
  visionCore: VisionCoreData;
  sections: Record<ListSectionId, PortfolioEntry[]>;
  // Track whether default cover/vision/profile sample strings were edited by user
  customizedFlags?: {
    coverVision?: boolean;
    profileBio?: boolean;
    visionCore?: boolean;
    dashboardSubject?: boolean;
  };
}

export type FieldType = 'text' | 'textarea' | 'date' | 'number' | 'select' | 'image';

export interface FieldDefinition {
  key: keyof PortfolioEntry;
  label: string;
  placeholder?: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  min?: number;
  max?: number;
  fullWidth?: boolean;
  helper?: string;
}

export interface SectionDefinition {
  id: Exclude<SectionId, 'dashboard'>;
  number: string; // '01' .. '13'
  title: string;
  shortTitle: string;
  subtitle: string;
  emptyTitle: string;
  emptyDescription: string;
  addButtonLabel: string;
  fields: FieldDefinition[];
  supportsSubjectFilter?: boolean;
  supportsDateFilter?: boolean;
}

export interface PrintConfig {
  mode: 'full' | 'section';
  sectionId?: Exclude<SectionId, 'dashboard'>;
}
