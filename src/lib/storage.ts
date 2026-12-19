import { Gender, ListSectionId, PortfolioState } from '../types/portfolio';

// Versioned private on-device storage key (ensures every new device starts completely empty)
export const STORAGE_KEY = 'teacher_achievement_portfolio_private_v2';

export const LIST_SECTION_IDS: ListSectionId[] = [
  'profile',
  'vision',
  'plans',
  'lessons',
  'certificates',
  'activities',
  'assessments',
  'visits',
  'achievements',
  'communication',
  'evidences',
  'reflection',
];

export function createInitialState(gender: Gender | null = null): PortfolioState {
  return {
    version: 2,
    gender,
    lastSavedAt: null,
    cover: {
      name: '',
      email: '',
      subject: '',
      school: '',
      educationOffice: '',
      schoolYear: '',
      vision: '',
      principalName: '',
    },
    profile: {
      fullName: '',
      employeeId: '',
      specialization: '',
      degree: '',
      qualification: '',
      yearsOfExperience: '',
      school: '',
      educationOffice: '',
      email: '',
      phone: '',
      bio: '',
    },
    visionCore: {
      vision: '',
      mission: '',
      values: '',
    },
    sections: {
      profile: [],
      vision: [],
      plans: [],
      lessons: [],
      certificates: [],
      activities: [],
      assessments: [],
      visits: [],
      achievements: [],
      communication: [],
      evidences: [],
      reflection: [],
    },
    customizedFlags: {
      coverVision: false,
      profileBio: false,
      visionCore: false,
    },
  };
}

export function loadPortfolioState(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState(null);
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    const validGender: Gender | null =
      parsed.gender === 'male' || parsed.gender === 'female' ? parsed.gender : null;
    const base = createInitialState(validGender);

    const mergedSections = { ...base.sections };
    if (parsed.sections && typeof parsed.sections === 'object') {
      for (const id of LIST_SECTION_IDS) {
        const arr = parsed.sections[id];
        mergedSections[id] = Array.isArray(arr) ? arr : [];
      }
    }

    return {
      version: 2,
      gender: validGender,
      lastSavedAt: typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : null,
      cover: { ...base.cover, ...(parsed.cover || {}) },
      profile: { ...base.profile, ...(parsed.profile || {}) },
      visionCore: { ...base.visionCore, ...(parsed.visionCore || {}) },
      sections: mergedSections,
      customizedFlags: { ...base.customizedFlags, ...(parsed.customizedFlags || {}) },
    };
  } catch {
    return createInitialState(null);
  }
}

export function savePortfolioState(state: PortfolioState): { ok: boolean; error?: string } {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'QuotaExceededError') {
      return { ok: false, error: 'quota' };
    }
    return { ok: false, error: 'unknown' };
  }
}

export function calculateCompletion(state: PortfolioState): {
  completedCount: number;
  totalCount: number;
  percentage: number;
  sectionStatus: Record<string, boolean>;
} {
  const coverComplete = Boolean(
    state.cover.name.trim() && state.cover.subject.trim() && state.cover.school.trim()
  );
  const profileComplete =
    Boolean(
      state.profile.fullName.trim() ||
        state.profile.qualification.trim() ||
        state.profile.specialization.trim()
    ) || state.sections.profile.length > 0;
  const visionComplete =
    Boolean(state.visionCore.vision.trim() && state.visionCore.mission.trim()) ||
    state.sections.vision.length > 0;

  const sectionStatus: Record<string, boolean> = {
    cover: coverComplete,
    profile: profileComplete,
    vision: visionComplete,
  };

  for (const id of LIST_SECTION_IDS) {
    if (id === 'profile' || id === 'vision') continue;
    sectionStatus[id] = state.sections[id].length > 0;
  }

  const totalCount = 13;
  const completedCount = Object.values(sectionStatus).filter(Boolean).length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return { completedCount, totalCount, percentage, sectionStatus };
}

export function compressImageFile(file: File, maxWidth = 1200, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('invalid_type'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_error'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('read_error'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('image_load_error'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function validateImportedPortfolio(raw: unknown): PortfolioState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!obj.sections || typeof obj.sections !== 'object') return null;

  const gender: Gender = obj.gender === 'female' ? 'female' : 'male';
  const base = createInitialState(gender);
  const incomingSections = obj.sections as Record<string, unknown>;

  const mergedSections = { ...base.sections };
  for (const id of LIST_SECTION_IDS) {
    const candidate = incomingSections[id];
    mergedSections[id] = Array.isArray(candidate)
      ? candidate.filter((item): item is PortfolioState['sections'][ListSectionId][number] =>
          Boolean(item && typeof item === 'object' && 'id' in item && 'title' in item)
        )
      : [];
  }

  return {
    version: 2,
    gender,
    lastSavedAt: new Date().toISOString(),
    cover: {
      ...base.cover,
      ...(obj.cover && typeof obj.cover === 'object'
        ? (obj.cover as Partial<PortfolioState['cover']>)
        : {}),
    },
    profile: {
      ...base.profile,
      ...(obj.profile && typeof obj.profile === 'object'
        ? (obj.profile as Partial<PortfolioState['profile']>)
        : {}),
    },
    visionCore: {
      ...base.visionCore,
      ...(obj.visionCore && typeof obj.visionCore === 'object'
        ? (obj.visionCore as Partial<PortfolioState['visionCore']>)
        : {}),
    },
    sections: mergedSections,
    customizedFlags: {
      coverVision: true,
      profileBio: true,
      visionCore: true,
    },
  };
}

export function exportPortfolioJson(state: PortfolioState): void {
  const filenameDate = new Date().toISOString().slice(0, 10);
  const prefix = state.gender === 'female' ? 'female-teacher-portfolio' : 'male-teacher-portfolio';
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${prefix}-${filenameDate}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function formatArabicDate(dateStr?: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('ar-SA-u-nu-latn', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
