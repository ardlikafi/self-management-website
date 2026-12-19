import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, supabaseConfigured, SYNC_TABLE } from "../lib/supabaseClient";
import { decideInitialSync, hashState } from "../lib/syncLogic";
import { AppState, TimeHorizon, SintaStatus, ApplicationStatus, JobApplication, JobPortal, CaptureKind, CaptureItem, PortalPipelineStatus, PortalVerification, ProjectItem, ProjectStatus, KnowledgeSite, IncomeExperiment, IncomeTransaction, ReviewEntry, CustomQuote, UserPreferences, DirectoryProgress, MilestoneProgress, MilestoneReview, LanguageProgress } from "../types";
import { initialData } from "../data/defaultData";
import { NEW_CAREER_TRACKS, NEW_PORTALS } from "../data/opportunities";

const STORAGE_KEY = "ardli_career_os_v1";
const SYNC_META_KEY = "creative-opportunity-os:sync-meta";
const CAPTURE_IMAGE_BUCKET = "capture-images";

export type SyncStatus = "not-configured" | "signed-out" | "syncing" | "synced" | "conflict" | "error" | "offline";

export interface SyncInfo {
  configured: boolean;
  status: SyncStatus;
  email: string | null;
  lastSyncedAt: string | null;
  error: string | null;
  conflict: { cloudUpdatedAt: string | null; localUpdatedAt: string | null } | null;
}

interface SyncMeta {
  userId: string;
  lastSyncedHash: string | null;
  lastSyncedAt: string | null;
  localUpdatedAt: string | null;
}

function normalizeState(parsed: Record<string, unknown>): AppState {
  const parsedPortals = Array.isArray(parsed.portals) ? (parsed.portals as AppState["portals"]) : [];
  const parsedTracks = Array.isArray(parsed.careerTracks) ? (parsed.careerTracks as AppState["careerTracks"]) : [];
  return {
    ...initialData,
    ...(parsed as Partial<AppState>),
    roadmaps: { ...initialData.roadmaps, ...((parsed.roadmaps as object) || {}) },
    portals: [...NEW_PORTALS.filter((portal) => !parsedPortals.some((item) => item.id === portal.id)), ...parsedPortals],
    careerTracks: [...NEW_CAREER_TRACKS.filter((track) => !parsedTracks.some((item) => item.id === track.id)), ...parsedTracks],
    activeOps: { ...initialData.activeOps, ...((parsed.activeOps as object) || {}) },
    captures: Array.isArray(parsed.captures) ? parsed.captures : [],
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    knowledgeSites: Array.isArray(parsed.knowledgeSites) ? parsed.knowledgeSites : [],
    savedCareerTrackIds: Array.isArray(parsed.savedCareerTrackIds) ? parsed.savedCareerTrackIds : [],
    incomeExperiments: Array.isArray(parsed.incomeExperiments) ? parsed.incomeExperiments : [],
    reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    customQuotes: Array.isArray(parsed.customQuotes) ? parsed.customQuotes : [],
    favoriteQuotes: Array.isArray(parsed.favoriteQuotes) ? parsed.favoriteQuotes : [],
    preferences: parsed.preferences && typeof parsed.preferences === "object" ? (parsed.preferences as UserPreferences) : {},
    knowledgeProgress: parsed.knowledgeProgress && typeof parsed.knowledgeProgress === "object" ? parsed.knowledgeProgress : {},
    milestoneProgress: parsed.milestoneProgress && typeof parsed.milestoneProgress === "object" ? parsed.milestoneProgress : {},
    milestoneReviews: Array.isArray(parsed.milestoneReviews) ? parsed.milestoneReviews : [],
    languageProgress: parsed.languageProgress && typeof parsed.languageProgress === "object" ? parsed.languageProgress : {},
  } as AppState;
}

function syncHash(state: AppState): string {
  return hashState({ ...state, captures: (state.captures ?? []).map(({ image, ...capture }) => ({
    ...capture,
    ...(image ? { image: { ...image, dataUrl: undefined, storagePath: undefined } } : {}),
  })) });
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, encoded] = dataUrl.split(",");
  const contentType = header.match(/^data:([^;]+)/)?.[1] ?? "application/octet-stream";
  const binary = atob(encoded ?? "");
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new Blob([bytes], { type: contentType });
}

function loadSyncMeta(): SyncMeta | null {
  try {
    const raw = localStorage.getItem(SYNC_META_KEY);
    return raw ? (JSON.parse(raw) as SyncMeta) : null;
  } catch { return null; }
}

interface AppContextType {
  state: AppState;
  updateRoadmapFocus: (horizon: TimeHorizon, statement: string) => void;
  toggleChecklistItem: (horizon: TimeHorizon, itemId: string) => void;
  addChecklistItem: (horizon: TimeHorizon, text: string, priority?: "p0" | "p1" | "p2", tag?: string) => void;
  deleteChecklistItem: (horizon: TimeHorizon, itemId: string) => void;
  updateChecklistItem: (horizon: TimeHorizon, itemId: string, patch: { text?: string; priority?: "p0" | "p1" | "p2"; tag?: string }) => void;
  addProject: (project: Omit<ProjectItem, "id" | "createdAt">) => void;
  updateProject: (projectId: string, patch: Partial<Omit<ProjectItem, "id" | "createdAt">>) => void;
  deleteProject: (projectId: string) => void;
  setBuiltinProjectStatus: (which: "academic" | "freelance", status: ProjectStatus) => void;
  addKnowledgeSite: (site: Omit<KnowledgeSite, "id" | "createdAt">) => void;
  deleteKnowledgeSite: (siteId: string) => void;
  updateDirectoryProgress: (entryId: string, patch: Partial<DirectoryProgress>) => void;
  updateMilestoneProgress: (milestoneId: string, patch: Partial<MilestoneProgress>) => void;
  addMilestoneReview: (review: Omit<MilestoneReview, "id" | "createdAt">) => void;
  updateLanguageProgress: (patch: Partial<LanguageProgress>) => void;
  setPortalExpiry: (portalId: string, expiresAt: string | undefined) => void;
  toggleSavedCareerTrack: (trackId: string) => void;
  addIncomeExperiment: (exp: Omit<IncomeExperiment, "id" | "createdAt" | "transactions">) => void;
  updateIncomeExperiment: (id: string, patch: Partial<Omit<IncomeExperiment, "id" | "createdAt" | "transactions">>) => void;
  deleteIncomeExperiment: (id: string) => void;
  addIncomeTransaction: (experimentId: string, tx: Omit<IncomeTransaction, "id">) => void;
  deleteIncomeTransaction: (experimentId: string, txId: string) => void;
  updateAcademic: (patch: Partial<AppState["activeOps"]["academic"]>) => void;
  updateFreelance: (patch: Partial<AppState["activeOps"]["freelance"]>) => void;
  
  togglePortalBookmark: (portalId: string) => void;
  markPortalChecked: (portalId: string) => void;
  addCustomPortal: (portal: Omit<JobPortal, "id" | "checkCount">) => void;
  
  updateTaProgress: (progress: number) => void;
  updateSintaStatus: (status: SintaStatus) => void;
  updateFreelanceProgress: (progress: number, milestone?: string) => void;
  
  addApplication: (app: Omit<JobApplication, "id">) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  deleteApplication: (id: string) => void;

  addCapture: (kind: CaptureKind, text: string, image?: CaptureItem["image"]) => boolean;
  deleteCapture: (captureId: string) => void;
  updateCapture: (captureId: string, patch: Partial<Pick<CaptureItem, "kind" | "status" | "text">>) => void;
  convertCaptureToTask: (captureId: string) => void;
  setPortalPipeline: (portalId: string, status: PortalPipelineStatus | undefined) => void;
  setPortalVerification: (portalId: string, verification: PortalVerification) => void;

  addReview: (review: Omit<ReviewEntry, "id" | "createdAt">) => void;
  deleteReview: (reviewId: string) => void;
  addCustomQuote: (quote: Omit<CustomQuote, "id" | "createdAt">) => void;
  deleteCustomQuote: (quoteId: string) => void;
  toggleFavoriteQuote: (text: string) => void;
  updatePreferences: (patch: UserPreferences) => void;
  exportBackupJson: () => void;
  importBackupJson: (jsonString: string) => boolean;
  resetToDefaults: () => void;
  sync: SyncInfo;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  signUp: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
  syncNow: () => Promise<void>;
  resolveSyncConflict: (choice: "cloud" | "local") => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeState(JSON.parse(saved));
    } catch (e) {
      console.warn("Failed to load state from localStorage:", e);
    }
    return initialData;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state to localStorage:", e);
    }
  }, [state]);

  /* --- Sinkronisasi Supabase (Modul 6) ---
     Snapshot state yang sama dengan localStorage, satu baris per pengguna.
     Lokal tetap sumber cadangan; status tersinkron hanya setelah respons sukses. */
  const [sync, setSync] = useState<SyncInfo>(() => ({
    configured: supabaseConfigured,
    status: supabaseConfigured ? "signed-out" : "not-configured",
    email: null,
    lastSyncedAt: loadSyncMeta()?.lastSyncedAt ?? null,
    error: null,
    conflict: null,
  }));
  const stateRef = useRef(state);
  stateRef.current = state;
  const userRef = useRef<User | null>(null);
  const syncReadyRef = useRef(false);
  const applyingRemoteRef = useRef(false);
  const initializedForRef = useRef<string | null>(null);
  const conflictCloudRef = useRef<{ state: AppState; updatedAt: string | null } | null>(null);
  const metaRef = useRef<SyncMeta | null>(loadSyncMeta());

  const saveMeta = useCallback((meta: SyncMeta) => {
    metaRef.current = meta;
    try { localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta)); } catch { /* abaikan */ }
  }, []);

  const metaFor = useCallback((userId: string): SyncMeta => {
    const meta = metaRef.current;
    if (meta && meta.userId === userId) return meta;
    return { userId, lastSyncedHash: null, lastSyncedAt: null, localUpdatedAt: null };
  }, []);

  const uploadSnapshot = useCallback(async (snapshot: AppState): Promise<boolean> => {
    const user = userRef.current;
    if (!supabase || !user) return false;
    if (!navigator.onLine) {
      setSync((prev) => ({ ...prev, status: "offline", error: "Perangkat sedang offline. Perubahan tetap tersimpan lokal." }));
      return false;
    }
    setSync((prev) => ({ ...prev, status: "syncing", error: null }));
    let syncedState: AppState;
    try {
      syncedState = {
        ...snapshot,
        captures: await Promise.all((snapshot.captures ?? []).map(async (capture) => {
        const image = capture.image;
        if (!image?.dataUrl) return capture;
        const blob = dataUrlToBlob(image.dataUrl);
        const extension = image.contentType === "image/gif" ? "gif" : image.contentType === "image/png" ? "png" : "webp";
        const path = `${user.id}/${capture.id}.${extension}`;
        const { error: imageError } = await supabase!.storage.from(CAPTURE_IMAGE_BUCKET).upload(path, blob, {
          contentType: image.contentType ?? blob.type,
          upsert: true,
        });
        if (imageError) throw imageError;
        return { ...capture, image: { ...image, storagePath: path, dataUrl: undefined, size: blob.size } };
        })),
      };
    } catch (imageError) {
      setSync((prev) => ({ ...prev, status: "error", error: imageError instanceof Error ? imageError.message : "Gagal mengunggah gambar." }));
      return false;
    }
    let { data, error } = await supabase
      .from(SYNC_TABLE)
      .upsert({ user_id: user.id, state: syncedState, updated_at: new Date().toISOString() }, { onConflict: "user_id" })
      .select("updated_at")
      .single();
    if (error) {
      setSync((prev) => ({ ...prev, status: "error", error: error.message }));
      return false;
    }
    const syncedAt = (data?.updated_at as string) ?? new Date().toISOString();
    saveMeta({ ...metaFor(user.id), lastSyncedHash: syncHash(snapshot), lastSyncedAt: syncedAt });
    conflictCloudRef.current = null;
    setSync((prev) => ({ ...prev, status: "synced", lastSyncedAt: syncedAt, error: null, conflict: null }));
    return true;
  }, [metaFor, saveMeta]);

  const downloadSnapshot = useCallback((cloudState: AppState, updatedAt: string | null) => {
    const user = userRef.current;
    const normalized = normalizeState(cloudState as unknown as Record<string, unknown>);
    applyingRemoteRef.current = true;
    setState(normalized);
    if (user) {
      saveMeta({ ...metaFor(user.id), lastSyncedHash: syncHash(normalized), lastSyncedAt: updatedAt });
    }
    conflictCloudRef.current = null;
    setSync((prev) => ({ ...prev, status: "synced", lastSyncedAt: updatedAt, error: null, conflict: null }));
    window.setTimeout(() => { applyingRemoteRef.current = false; }, 0);
  }, [metaFor, saveMeta]);

  const runInitialSync = useCallback(async () => {
    const user = userRef.current;
    if (!supabase || !user) return;
    if (!navigator.onLine) {
      setSync((prev) => ({ ...prev, status: "offline", error: "Perangkat sedang offline. Data lokal tetap bisa dipakai." }));
      return;
    }
    setSync((prev) => ({ ...prev, status: "syncing", error: null, conflict: null }));
    const { data, error } = await supabase
      .from(SYNC_TABLE)
      .select("state, updated_at")
      .eq("user_id", user.id)
      .maybeSingle();
    if (error) {
      setSync((prev) => ({ ...prev, status: "error", error: error.message }));
      return;
    }
    const local = stateRef.current;
    const meta = metaFor(user.id);
    const decision = decideInitialSync({
      cloudExists: Boolean(data),
      localHash: syncHash(local),
      cloudHash: data ? hashState(normalizeState(data.state as Record<string, unknown>)) : null,
      lastSyncedHash: meta.lastSyncedHash,
      localIsDefault: syncHash(local) === syncHash(initialData),
    });
    syncReadyRef.current = true;
    if (decision === "upload") {
      await uploadSnapshot(local);
    } else if (decision === "download" && data) {
      downloadSnapshot(data.state as AppState, (data.updated_at as string) ?? null);
    } else if (decision === "synced" && data) {
      const syncedAt = (data.updated_at as string) ?? meta.lastSyncedAt;
      saveMeta({ ...meta, lastSyncedHash: syncHash(local), lastSyncedAt: syncedAt });
      setSync((prev) => ({ ...prev, status: "synced", lastSyncedAt: syncedAt, error: null, conflict: null }));
    } else if (decision === "conflict" && data) {
      conflictCloudRef.current = {
        state: data.state as AppState,
        updatedAt: (data.updated_at as string) ?? null,
      };
      setSync((prev) => ({
        ...prev,
        status: "conflict",
        error: null,
        conflict: { cloudUpdatedAt: (data.updated_at as string) ?? null, localUpdatedAt: meta.localUpdatedAt },
      }));
    }
  }, [downloadSnapshot, metaFor, saveMeta, uploadSnapshot]);

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    const handleUser = (user: User | null) => {
      userRef.current = user;
      if (!user) {
        syncReadyRef.current = false;
        initializedForRef.current = null;
        setSync((prev) => ({ ...prev, status: "signed-out", email: null, error: null, conflict: null }));
        return;
      }
      setSync((prev) => ({ ...prev, email: user.email ?? null }));
      if (initializedForRef.current !== user.id) {
        initializedForRef.current = user.id;
        void runInitialSync();
      }
    };
    void supabase.auth.getSession().then(({ data }) => {
      if (!cancelled) handleUser(data.session?.user ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      handleUser(session?.user ?? null);
    });
    return () => { cancelled = true; listener.subscription.unsubscribe(); };
  }, [runInitialSync]);

  // Perubahan lokal diunggah dengan debounce setelah sinkronisasi awal beres.
  useEffect(() => {
    const user = userRef.current;
    if (!supabase || !user || !syncReadyRef.current || applyingRemoteRef.current) return;
    const meta = metaFor(user.id);
    if (syncHash(state) === meta.lastSyncedHash) return;
    saveMeta({ ...meta, localUpdatedAt: new Date().toISOString() });
    if (sync.status === "conflict") return;
    const timer = window.setTimeout(() => { void uploadSnapshot(stateRef.current); }, 1200);
    return () => window.clearTimeout(timer);
    // sync.status sengaja tidak jadi dependensi agar timer tidak reset tiap status berubah.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, metaFor, saveMeta, uploadSnapshot]);

  useEffect(() => {
    const onOnline = () => {
      if (userRef.current && (sync.status === "offline" || sync.status === "error")) void runInitialSync();
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [runInitialSync, sync.status]);

  const signIn: AppContextType["signIn"] = async (email, password) => {
    if (!supabase) return { ok: false, message: "Sinkronisasi belum dikonfigurasi di perangkat ini." };
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    return error
      ? { ok: false, message: error.message }
      : { ok: true, message: "Berhasil masuk. Menyinkronkan data…" };
  };

  const signUp: AppContextType["signUp"] = async (email, password) => {
    if (!supabase) return { ok: false, message: "Sinkronisasi belum dikonfigurasi di perangkat ini." };
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
    if (error) return { ok: false, message: error.message };
    return data.session
      ? { ok: true, message: "Akun berhasil dibuat dan sesi telah dimulai. Sinkronisasi data sedang berlangsung." }
      : { ok: true, message: "Akun dibuat. Periksa emailmu untuk konfirmasi, lalu masuk di sini." };
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    userRef.current = null;
    syncReadyRef.current = false;
    initializedForRef.current = null;
    setSync((prev) => ({ ...prev, status: supabaseConfigured ? "signed-out" : "not-configured", email: null, error: null, conflict: null }));
  };

  const syncNow = async () => { await runInitialSync(); };

  const resolveSyncConflict: AppContextType["resolveSyncConflict"] = async (choice) => {
    if (choice === "cloud" && conflictCloudRef.current) {
      downloadSnapshot(conflictCloudRef.current.state, conflictCloudRef.current.updatedAt);
    } else if (choice === "local") {
      await uploadSnapshot(stateRef.current);
    }
  };

  const updateRoadmapFocus = (horizon: TimeHorizon, statement: string) => {
    setState((prev) => ({
      ...prev,
      roadmaps: {
        ...prev.roadmaps,
        [horizon]: {
          ...prev.roadmaps[horizon],
          focusStatement: statement,
        },
      },
    }));
  };

  const toggleChecklistItem = (horizon: TimeHorizon, itemId: string) => {
    setState((prev) => {
      const currentList = prev.roadmaps[horizon].checklist;
      const updatedList = currentList.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      );
      return {
        ...prev,
        roadmaps: {
          ...prev.roadmaps,
          [horizon]: {
            ...prev.roadmaps[horizon],
            checklist: updatedList,
          },
        },
      };
    });
  };

  const addChecklistItem = (
    horizon: TimeHorizon,
    text: string,
    priority: "p0" | "p1" | "p2" = "p1",
    tag = "Tugas"
  ) => {
    if (!text.trim()) return;
    setState((prev) => {
      const newItem = {
        id: "item-" + Date.now(),
        text: text.trim(),
        completed: false,
        priority,
        tag,
      };
      return {
        ...prev,
        roadmaps: {
          ...prev.roadmaps,
          [horizon]: {
            ...prev.roadmaps[horizon],
            checklist: [newItem, ...prev.roadmaps[horizon].checklist],
          },
        },
      };
    });
  };

  const deleteChecklistItem = (horizon: TimeHorizon, itemId: string) => {
    setState((prev) => ({
      ...prev,
      roadmaps: {
        ...prev.roadmaps,
        [horizon]: {
          ...prev.roadmaps[horizon],
          checklist: prev.roadmaps[horizon].checklist.filter((i) => i.id !== itemId),
        },
      },
    }));
  };

  const updateChecklistItem: AppContextType["updateChecklistItem"] = (horizon, itemId, patch) => {
    setState((prev) => ({
      ...prev,
      roadmaps: {
        ...prev.roadmaps,
        [horizon]: {
          ...prev.roadmaps[horizon],
          checklist: prev.roadmaps[horizon].checklist.map((i) => (i.id === itemId ? { ...i, ...patch } : i)),
        },
      },
    }));
  };

  const addProject: AppContextType["addProject"] = (project) => {
    if (!project.title.trim()) return;
    setState((prev) => ({
      ...prev,
      projects: [
        { ...project, title: project.title.trim(), id: "project-" + Date.now(), createdAt: new Date().toISOString() },
        ...(prev.projects ?? []),
      ],
    }));
  };

  const updateProject: AppContextType["updateProject"] = (projectId, patch) => {
    setState((prev) => ({
      ...prev,
      projects: (prev.projects ?? []).map((pr) =>
        pr.id === projectId
          ? { ...pr, ...patch, progress: Math.min(100, Math.max(0, patch.progress ?? pr.progress)) }
          : pr
      ),
    }));
  };

  const deleteProject = (projectId: string) => {
    setState((prev) => ({ ...prev, projects: (prev.projects ?? []).filter((pr) => pr.id !== projectId) }));
  };

  const setBuiltinProjectStatus: AppContextType["setBuiltinProjectStatus"] = (which, status) => {
    setState((prev) => ({
      ...prev,
      builtinProjectStatus: { ...(prev.builtinProjectStatus ?? {}), [which]: status },
    }));
  };

  const addKnowledgeSite: AppContextType["addKnowledgeSite"] = (site) => {
    if (!site.name.trim() || !site.url.trim()) return;
    setState((prev) => ({
      ...prev,
      knowledgeSites: [
        { ...site, name: site.name.trim(), url: site.url.trim(), description: site.description.trim(), id: "knowledge-" + Date.now(), createdAt: new Date().toISOString() },
        ...(prev.knowledgeSites ?? []),
      ],
    }));
  };

  const deleteKnowledgeSite = (siteId: string) => {
    setState((prev) => ({ ...prev, knowledgeSites: (prev.knowledgeSites ?? []).filter((site) => site.id !== siteId) }));
  };

  const updateDirectoryProgress: AppContextType["updateDirectoryProgress"] = (entryId, patch) => {
    setState((prev) => ({
      ...prev,
      knowledgeProgress: {
        ...(prev.knowledgeProgress ?? {}),
        [entryId]: { ...(prev.knowledgeProgress?.[entryId] ?? {}), ...patch },
      },
    }));
  };

  const updateMilestoneProgress: AppContextType["updateMilestoneProgress"] = (milestoneId, patch) => {
    setState((prev) => {
      const current = prev.milestoneProgress?.[milestoneId] ?? { status: "belum" as const };
      const next = { ...current, ...patch };
      if (patch.status === "selesai" && current.status !== "selesai") next.completedAt = new Date().toISOString();
      if (patch.status && patch.status !== "selesai") next.completedAt = undefined;
      return { ...prev, milestoneProgress: { ...(prev.milestoneProgress ?? {}), [milestoneId]: next } };
    });
  };

  const addMilestoneReview: AppContextType["addMilestoneReview"] = (review) => {
    if (!review.month.trim()) return;
    setState((prev) => ({
      ...prev,
      milestoneReviews: [
        { ...review, id: "milestone-review-" + Date.now(), createdAt: new Date().toISOString() },
        ...(prev.milestoneReviews ?? []),
      ],
    }));
  };

  const updateLanguageProgress: AppContextType["updateLanguageProgress"] = (patch) => {
    setState((prev) => ({ ...prev, languageProgress: { ...(prev.languageProgress ?? {}), ...patch } }));
  };

  const setPortalExpiry: AppContextType["setPortalExpiry"] = (portalId, expiresAt) => {
    setState((prev) => ({
      ...prev,
      portals: prev.portals.map((portal) => portal.id === portalId ? { ...portal, expiresAt } : portal),
    }));
  };

  const toggleSavedCareerTrack = (trackId: string) => {
    setState((prev) => {
      const saved = prev.savedCareerTrackIds ?? [];
      return { ...prev, savedCareerTrackIds: saved.includes(trackId) ? saved.filter((id) => id !== trackId) : [...saved, trackId] };
    });
  };

  const addIncomeExperiment: AppContextType["addIncomeExperiment"] = (exp) => {
    if (!exp.title.trim()) return;
    setState((prev) => ({
      ...prev,
      incomeExperiments: [
        { ...exp, title: exp.title.trim(), id: "income-" + Date.now(), createdAt: new Date().toISOString(), transactions: [] },
        ...(prev.incomeExperiments ?? []),
      ],
    }));
  };

  const updateIncomeExperiment: AppContextType["updateIncomeExperiment"] = (id, patch) => {
    setState((prev) => ({
      ...prev,
      incomeExperiments: (prev.incomeExperiments ?? []).map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const deleteIncomeExperiment = (id: string) => {
    setState((prev) => ({ ...prev, incomeExperiments: (prev.incomeExperiments ?? []).filter((e) => e.id !== id) }));
  };

  const addIncomeTransaction: AppContextType["addIncomeTransaction"] = (experimentId, tx) => {
    if (!Number.isFinite(tx.amount) || tx.amount <= 0) return;
    setState((prev) => ({
      ...prev,
      incomeExperiments: (prev.incomeExperiments ?? []).map((e) =>
        e.id === experimentId
          ? { ...e, transactions: [{ ...tx, id: "tx-" + Date.now() }, ...(e.transactions ?? [])] }
          : e
      ),
    }));
  };

  const deleteIncomeTransaction = (experimentId: string, txId: string) => {
    setState((prev) => ({
      ...prev,
      incomeExperiments: (prev.incomeExperiments ?? []).map((e) =>
        e.id === experimentId ? { ...e, transactions: (e.transactions ?? []).filter((t) => t.id !== txId) } : e
      ),
    }));
  };

  const updateAcademic: AppContextType["updateAcademic"] = (patch) => {
    setState((prev) => ({
      ...prev,
      activeOps: { ...prev.activeOps, academic: { ...prev.activeOps.academic, ...patch } },
    }));
  };

  const updateFreelance: AppContextType["updateFreelance"] = (patch) => {
    setState((prev) => ({
      ...prev,
      activeOps: { ...prev.activeOps, freelance: { ...prev.activeOps.freelance, ...patch } },
    }));
  };

  const togglePortalBookmark = (portalId: string) => {
    setState((prev) => ({
      ...prev,
      portals: prev.portals.map((p) =>
        p.id === portalId ? { ...p, isBookmarked: !p.isBookmarked } : p
      ),
    }));
  };

  const markPortalChecked = (portalId: string) => {
    setState((prev) => ({
      ...prev,
      portals: prev.portals.map((p) =>
        p.id === portalId
          ? {
              ...p,
              checkCount: p.checkCount + 1,
              lastCheckedAt: new Date().toISOString(),
            }
          : p
      ),
    }));
  };

  const addCustomPortal = (portalData: Omit<JobPortal, "id" | "checkCount">) => {
    const newPortal: JobPortal = {
      ...portalData,
      id: "portal-custom-" + Date.now(),
      checkCount: 0,
      discoveredAt: portalData.discoveredAt ?? new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      portals: [newPortal, ...prev.portals],
    }));
  };

  const updateTaProgress = (progress: number) => {
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        academic: {
          ...prev.activeOps.academic,
          taProgress: Math.min(100, Math.max(0, progress)),
        },
      },
    }));
  };

  const updateSintaStatus = (status: SintaStatus) => {
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        academic: {
          ...prev.activeOps.academic,
          sintaStatus: status,
        },
      },
    }));
  };

  const updateFreelanceProgress = (progress: number, milestone?: string) => {
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        freelance: {
          ...prev.activeOps.freelance,
          progress: Math.min(100, Math.max(0, progress)),
          nextMilestone: milestone ?? prev.activeOps.freelance.nextMilestone,
        },
      },
    }));
  };

  const addApplication = (appData: Omit<JobApplication, "id">) => {
    const newApp: JobApplication = {
      ...appData,
      id: "app-" + Date.now(),
    };
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        applications: [newApp, ...prev.activeOps.applications],
      },
    }));
  };

  const updateApplicationStatus = (id: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        applications: prev.activeOps.applications.map((app) =>
          app.id === id ? { ...app, status } : app
        ),
      },
    }));
  };

  const deleteApplication = (id: string) => {
    setState((prev) => ({
      ...prev,
      activeOps: {
        ...prev.activeOps,
        applications: prev.activeOps.applications.filter((app) => app.id !== id),
      },
    }));
  };

  const addCapture = (kind: CaptureKind, text: string, image?: CaptureItem["image"]): boolean => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    const capture: CaptureItem = {
      id: "capture-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9),
      kind, text: trimmed, createdAt: new Date().toISOString(),
      ...(image ? { image } : {}),
    };
    if (image) {
      const next = { ...state, captures: [capture, ...(state.captures ?? [])] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        return false;
      }
      setState(next);
    } else {
      setState((prev) => ({ ...prev, captures: [capture, ...(prev.captures ?? [])] }));
    }
    return true;
  };

  const deleteCapture = (captureId: string) => {
    const capture = stateRef.current.captures?.find((item) => item.id === captureId);
    if (capture?.image?.storagePath && supabase && userRef.current) {
      void supabase.storage.from(CAPTURE_IMAGE_BUCKET).remove([capture.image.storagePath]);
    }
    setState((prev) => ({
      ...prev,
      captures: (prev.captures ?? []).filter((c) => c.id !== captureId),
    }));
  };

  const updateCapture = (
    captureId: string,
    patch: Partial<Pick<CaptureItem, "kind" | "status" | "text">>
  ) => {
    setState((prev) => ({
      ...prev,
      captures: (prev.captures ?? []).map((c) =>
        c.id === captureId
          ? {
              ...c,
              ...patch,
              processedAt:
                patch.status && patch.status !== "aktif"
                  ? new Date().toISOString()
                  : patch.status === "aktif"
                    ? undefined
                    : c.processedAt,
            }
          : c
      ),
    }));
  };

  const convertCaptureToTask = (captureId: string) => {
    setState((prev) => {
      const capture = (prev.captures ?? []).find((c) => c.id === captureId);
      if (!capture) return prev;
      const alreadyTask = prev.roadmaps["minggu-ini"].checklist.some(
        (item) => item.text === capture.text
      );
      return {
        ...prev,
        roadmaps: alreadyTask
          ? prev.roadmaps
          : {
              ...prev.roadmaps,
              "minggu-ini": {
                ...prev.roadmaps["minggu-ini"],
                checklist: [
                  {
                    id: "item-" + Date.now(),
                    text: capture.text,
                    completed: false,
                    priority: "p1" as const,
                    tag: "Inbox",
                  },
                  ...prev.roadmaps["minggu-ini"].checklist,
                ],
              },
            },
        captures: (prev.captures ?? []).map((c) =>
          c.id === captureId
            ? { ...c, kind: "tugas" as CaptureKind, status: "selesai" as const, processedAt: new Date().toISOString() }
            : c
        ),
      };
    });
  };

  const setPortalPipeline = (portalId: string, status: PortalPipelineStatus | undefined) => {
    setState((prev) => ({
      ...prev,
      portals: prev.portals.map((p) =>
        p.id === portalId ? { ...p, pipelineStatus: status } : p
      ),
    }));
  };

  const setPortalVerification = (portalId: string, verification: PortalVerification) => {
    setState((prev) => ({
      ...prev,
      portals: prev.portals.map((p) =>
        p.id === portalId
          ? {
              ...p,
              verification,
              verifiedAt: verification === "belum" ? undefined : new Date().toISOString(),
            }
          : p
      ),
    }));
  };

  const addReview: AppContextType["addReview"] = (review) => {
    if (!review.worked.trim() && !review.focus.trim()) return;
    setState((prev) => ({
      ...prev,
      reviews: [{ ...review, id: "review-" + Date.now(), createdAt: new Date().toISOString() }, ...(prev.reviews ?? [])],
    }));
  };

  const deleteReview = (reviewId: string) => {
    setState((prev) => ({ ...prev, reviews: (prev.reviews ?? []).filter((r) => r.id !== reviewId) }));
  };

  const addCustomQuote: AppContextType["addCustomQuote"] = (quote) => {
    if (!quote.text.trim()) return;
    setState((prev) => ({
      ...prev,
      customQuotes: [
        { text: quote.text.trim(), author: quote.author.trim() || "Catatan sendiri", id: "quote-" + Date.now(), createdAt: new Date().toISOString() },
        ...(prev.customQuotes ?? []),
      ],
    }));
  };

  const deleteCustomQuote = (quoteId: string) => {
    setState((prev) => ({ ...prev, customQuotes: (prev.customQuotes ?? []).filter((q) => q.id !== quoteId) }));
  };

  const toggleFavoriteQuote = (text: string) => {
    setState((prev) => {
      const favs = prev.favoriteQuotes ?? [];
      return { ...prev, favoriteQuotes: favs.includes(text) ? favs.filter((t) => t !== text) : [...favs, text] };
    });
  };

  const updatePreferences: AppContextType["updatePreferences"] = (patch) => {
    setState((prev) => ({ ...prev, preferences: { ...(prev.preferences ?? {}), ...patch } }));
  };

  const exportBackupJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ardli-career-os-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setState((prev) => ({ ...prev, lastBackupDate: new Date().toISOString() }));
  };

  const importBackupJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.roadmaps && parsed.portals) {
        setState({ ...normalizeState(parsed), lastBackupDate: new Date().toISOString() });
        return true;
      }
    } catch (e) {
      console.error("Invalid JSON:", e);
    }
    return false;
  };

  const resetToDefaults = () => {
    if (window.confirm("Kembalikan seluruh data ke konfigurasi awal?")) {
      setState(initialData);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        updateRoadmapFocus,
        toggleChecklistItem,
        addChecklistItem,
        deleteChecklistItem,
        updateChecklistItem,
        addProject,
        updateProject,
        deleteProject,
        setBuiltinProjectStatus,
        addKnowledgeSite,
        deleteKnowledgeSite,
        updateDirectoryProgress,
        updateMilestoneProgress,
        addMilestoneReview,
        updateLanguageProgress,
        setPortalExpiry,
        toggleSavedCareerTrack,
        addIncomeExperiment,
        updateIncomeExperiment,
        deleteIncomeExperiment,
        addIncomeTransaction,
        deleteIncomeTransaction,
        updateAcademic,
        updateFreelance,
        togglePortalBookmark,
        markPortalChecked,
        addCustomPortal,
        updateTaProgress,
        updateSintaStatus,
        updateFreelanceProgress,
        addApplication,
        updateApplicationStatus,
        deleteApplication,
        addCapture,
        deleteCapture,
        updateCapture,
        convertCaptureToTask,
        setPortalPipeline,
        setPortalVerification,
        addReview,
        deleteReview,
        addCustomQuote,
        deleteCustomQuote,
        toggleFavoriteQuote,
        updatePreferences,
        exportBackupJson,
        importBackupJson,
        resetToDefaults,
        sync,
        signIn,
        signUp,
        signOut,
        syncNow,
        resolveSyncConflict,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
