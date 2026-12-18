import React, { createContext, useContext, useEffect, useState } from "react";
import { AppState, TimeHorizon, SintaStatus, ApplicationStatus, JobApplication, JobPortal, CaptureKind, CaptureItem, PortalPipelineStatus, PortalVerification, ProjectItem, ProjectStatus, KnowledgeSite, IncomeExperiment, IncomeTransaction, ReviewEntry, CustomQuote, UserPreferences } from "../types";
import { initialData } from "../data/defaultData";

const STORAGE_KEY = "ardli_career_os_v1";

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

  addCapture: (kind: CaptureKind, text: string) => void;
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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure structure compatibility
        return {
          ...initialData,
          ...parsed,
          roadmaps: { ...initialData.roadmaps, ...(parsed.roadmaps || {}) },
          activeOps: { ...initialData.activeOps, ...(parsed.activeOps || {}) },
          captures: Array.isArray(parsed.captures) ? parsed.captures : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : [],
          knowledgeSites: Array.isArray(parsed.knowledgeSites) ? parsed.knowledgeSites : [],
          savedCareerTrackIds: Array.isArray(parsed.savedCareerTrackIds) ? parsed.savedCareerTrackIds : [],
          incomeExperiments: Array.isArray(parsed.incomeExperiments) ? parsed.incomeExperiments : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          customQuotes: Array.isArray(parsed.customQuotes) ? parsed.customQuotes : [],
          favoriteQuotes: Array.isArray(parsed.favoriteQuotes) ? parsed.favoriteQuotes : [],
          preferences: parsed.preferences && typeof parsed.preferences === "object" ? parsed.preferences : {},
        };
      }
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

  const addCapture = (kind: CaptureKind, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      captures: [
        {
          id: "capture-" + Date.now(),
          kind,
          text: trimmed,
          createdAt: new Date().toISOString(),
        },
        ...(prev.captures ?? []),
      ],
    }));
  };

  const deleteCapture = (captureId: string) => {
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
        setState({
          ...initialData,
          ...parsed,
          captures: Array.isArray(parsed.captures) ? parsed.captures : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : [],
          knowledgeSites: Array.isArray(parsed.knowledgeSites) ? parsed.knowledgeSites : [],
          savedCareerTrackIds: Array.isArray(parsed.savedCareerTrackIds) ? parsed.savedCareerTrackIds : [],
          incomeExperiments: Array.isArray(parsed.incomeExperiments) ? parsed.incomeExperiments : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          customQuotes: Array.isArray(parsed.customQuotes) ? parsed.customQuotes : [],
          favoriteQuotes: Array.isArray(parsed.favoriteQuotes) ? parsed.favoriteQuotes : [],
          preferences: parsed.preferences && typeof parsed.preferences === "object" ? parsed.preferences : {},
          lastBackupDate: new Date().toISOString(),
        });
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
