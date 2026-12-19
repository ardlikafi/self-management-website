export type TimeHorizon = "minggu-ini" | "bulan-depan" | "3-6-bulan" | "1-tahun" | "visi-karir";

export interface RoadmapTarget {
  id: string;
  horizon: TimeHorizon;
  title: string;
  focusStatement: string;
  checklist: {
    id: string;
    text: string;
    completed: boolean;
    priority?: "p0" | "p1" | "p2";
    tag?: string;
  }[];
}

export type CareerCategory = 
  | "Semua"
  | "Corporate Industri"
  | "High-Value Freelance"
  | "Community & Web3"
  | "AI & Data"
  | "Quick Cash";

export interface CareerTrack {
  id: string;
  title: string;
  category: Exclude<CareerCategory, "Semua">;
  matchScore: number; // e.g. 95
  incomeTier: string; // e.g. "Rp 7M - 12M / bln" or "$15 - $35 / jam"
  targetEntities: string[]; // e.g. ["JIIPE Gresik", "PT Interbat", "Japfa"]
  frontSummary: string;
  highlightPortfolio: string[];
  entryTactics: string[];
  warningRedFlags?: string;
  urgencyLevel: "High" | "Medium" | "Strategic";
  discoveredAt?: string;
  expiresAt?: string;
  kind?: "portal" | "program" | "lowongan";
  url?: string;
  verification?: PortalVerification;
}

export type PortalCategory =
  | "Semua"
  | "Mainstream Indo"
  | "Corporate Jatim & ATS"
  | "Freelance Lokal"
  | "Freelance Global"
  | "AI & Remote Tech"
  | "Web3"
  | "Underground & Komunitas";

export interface JobPortal {
  id: string;
  name: string;
  url: string;
  category: Exclude<PortalCategory, "Semua">;
  strategicNote: string;
  tags: string[];
  isBookmarked: boolean;
  lastCheckedAt?: string; // ISO string
  checkCount: number;
  // Optional Module 2 fields; old backups stay valid without them.
  pipelineStatus?: PortalPipelineStatus;
  verification?: PortalVerification;
  verifiedAt?: string; // ISO string, set only when the user marks a check
  personalNote?: string;
  discoveredAt?: string;
  expiresAt?: string;
  kind?: "portal" | "program" | "lowongan";
}

export type PortalPipelineStatus = "dievaluasi" | "aktif" | "arsip";
export type PortalVerification = "belum" | "diperiksa" | "berisiko";

export type ApplicationStatus = "Wishlist" | "Applied" | "Interview" | "Offer" | "Rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  portalOrChannel: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes: string;
  rateOrSalary?: string;
  discoveredAt?: string;
  expiresAt?: string;
}

export type SintaStatus = "Hunting Jurnal" | "Formatting" | "Submitted" | "Under Review" | "LoA / Accepted";

export interface ActiveOpsState {
  academic: {
    taProgress: number; // 0 - 100
    taTitle: string;
    sintaStatus: SintaStatus;
    targetJournalName: string;
    targetSubmitDeadline: string;
    notes: string;
  };
  freelance: {
    projectName: string;
    client: string;
    progress: number; // 0 - 100
    payoutEstimation: string;
    nextMilestone: string;
    deadline: string;
  };
  applications: JobApplication[];
}

export type CaptureKind = "ide" | "tugas" | "peluang" | "refleksi";

export type CaptureStatus = "aktif" | "selesai" | "arsip";

export interface CaptureItem {
  id: string;
  kind: CaptureKind;
  text: string;
  createdAt: string; // ISO string
  image?: { dataUrl?: string; storagePath?: string; name: string; contentType?: string; size?: number };
  // Optional Module 2 triage fields; old backups stay valid without them.
  status?: CaptureStatus;
  processedAt?: string; // ISO string
}

export type ProjectStatus = "ide" | "direncanakan" | "berjalan" | "ditunda" | "selesai" | "arsip";

export type ProjectArtwork =
  | "project-thesis"
  | "project-freelance"
  | "project-creative"
  | "project-income"
  | "project-study"
  | "project-launch"
  // Nilai lama tetap valid untuk backup sebelumnya.
  | "hero-creator"
  | "career-growth"
  | "creative-assets"
  | "income-experiments";

export interface ProjectItem {
  id: string;
  title: string;
  purpose?: string;
  status: ProjectStatus;
  progress: number; // 0 - 100, diisi pengguna
  nextAction: string;
  deadline?: string; // yyyy-mm-dd, opsional
  artwork?: ProjectArtwork;
  createdAt: string;
}

export type KnowledgeCategory =
  | "psikologi" | "sains" | "sejarah" | "teknologi" | "desain" | "bisnis" | "diri" | "unik"
  | "uiux" | "components" | "coding" | "umum";
export type ResourceCategory =
  | "tools-desain" | "coding-belajar" | "seo-konten" | "data-peta" | "microstock" | "komunitas";
export type DirectorySection = "knowledge" | "resources";
export type DirectoryLevel = "Pemula" | "Menengah" | "Lanjutan" | "Semua";
export type DirectoryCost = "Gratis" | "Freemium" | "Berbayar";

export interface KnowledgeSite {
  id: string;
  name: string;
  url: string;
  category: KnowledgeCategory | ResourceCategory;
  description: string;
  access: "gratis" | "sebagian-berbayar";
  createdAt: string;
  section?: DirectorySection;
  level?: DirectoryLevel;
  cost?: DirectoryCost;
  minutes?: number;
  language?: string;
}

export interface DirectoryProgress {
  saved?: boolean;
  exploredAt?: string;
  note?: string;
}

export type ReadinessArea = "portofolio" | "skill" | "pengalaman" | "inggris" | "lamaran" | "kebiasaan";
export type MilestoneStatus = "belum" | "berjalan" | "selesai";

export interface MilestoneProgress {
  status: MilestoneStatus;
  evidenceUrl?: string;
  note?: string;
  completedAt?: string;
}

export interface MilestoneReview {
  id: string;
  month: string;
  done: string;
  late: string;
  focus: string;
  createdAt: string;
}

export interface LanguageProgress {
  englishInitialLevel?: string;
  englishTarget6Months?: string;
  englishTarget12Months?: string;
  minutesByDate?: Record<string, number>;
  dailySkillsByDate?: Record<string, string[]>;
  vocabularyMastered?: number;
  completedThemes?: string[];
  recordingUrl?: string;
  selectedLanguages?: string[];
  note?: string;
  knownVocabIds?: string[];
  quizBestScore?: number;
  quizAnswered?: number;
  readingDoneIds?: string[];
  listeningDoneIds?: string[];
  speakingDoneIds?: string[];
  writingDrafts?: Record<string, string>;
}

export type IncomeTrack = "Affiliate" | "Microstock" | "Freelance" | "Survei & Riset Pengguna" | "User Testing" | "Microtask" | "Produk Digital" | "Lainnya";
export type IncomeStage = "ide" | "riset" | "uji" | "validasi" | "aktif" | "jeda" | "arsip";
export type IncomeTxType = "pemasukan" | "pengeluaran" | "pending";

export interface IncomeTransaction {
  id: string;
  date: string; // yyyy-mm-dd
  type: IncomeTxType;
  amount: number; // rupiah, diisi pengguna dari bukti nyata
  note: string;
}

export interface IncomeExperiment {
  id: string;
  title: string;
  track: IncomeTrack;
  platform: string;
  hypothesis: string;
  stage: IncomeStage;
  nextAction: string;
  timeBudget?: string;
  createdAt: string;
  transactions: IncomeTransaction[];
}

// Modul 5: refleksi mingguan, kutipan sendiri, dan preferensi profil.
// Semua opsional agar backup lama tetap valid.
export interface ReviewEntry {
  id: string;
  createdAt: string; // ISO string
  worked: string;
  drained: string;
  followUp: string;
  drop: string;
  focus: string;
}

export interface CustomQuote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface UserPreferences {
  displayName?: string;
}

export interface AppState {
  roadmaps: Record<TimeHorizon, RoadmapTarget>;
  careerTracks: CareerTrack[];
  portals: JobPortal[];
  activeOps: ActiveOpsState;
  // Optional so backups/localStorage from before Phase 1 stay valid.
  captures?: CaptureItem[];
  // Optional Module 3 field; old backups stay valid without it.
  projects?: ProjectItem[];
  // Status Kanban proyek bawaan (akademik/freelance); kosong berarti diturunkan dari data Active Ops.
  builtinProjectStatus?: { academic?: ProjectStatus; freelance?: ProjectStatus };
  // Situs Knowledge Corner tambahan pengguna; kosong berarti hanya daftar bawaan.
  knowledgeSites?: KnowledgeSite[];
  // Modul 4, opsional agar backup lama tetap valid.
  savedCareerTrackIds?: string[];
  incomeExperiments?: IncomeExperiment[];
  // Modul 5, opsional agar backup lama tetap valid.
  reviews?: ReviewEntry[];
  customQuotes?: CustomQuote[];
  favoriteQuotes?: string[]; // teks kutipan yang difavoritkan
  preferences?: UserPreferences;
  knowledgeProgress?: Record<string, DirectoryProgress>;
  milestoneProgress?: Record<string, MilestoneProgress>;
  milestoneReviews?: MilestoneReview[];
  languageProgress?: LanguageProgress;
  lastBackupDate?: string;
}
