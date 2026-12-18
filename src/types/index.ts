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
}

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

export interface InboxItem {
  id: string;
  text: string;
  tag?: string;
  createdAt: string;
}

export interface TodayFocusItem {
  id: string;
  text: string;
  completed: boolean;
  tag?: string;
  sourceHorizon?: TimeHorizon;
}

export interface AppState {
  version: number;
  inboxItems: InboxItem[];
  todayFocus: TodayFocusItem[];
  nextAction: string;
  roadmaps: Record<TimeHorizon, RoadmapTarget>;
  careerTracks: CareerTrack[];
  portals: JobPortal[];
  activeOps: ActiveOpsState;
  lastBackupDate?: string;
}
