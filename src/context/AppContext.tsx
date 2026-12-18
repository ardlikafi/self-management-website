import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AppState,
  TimeHorizon,
  SintaStatus,
  ApplicationStatus,
  JobApplication,
  JobPortal,
  InboxItem,
  TodayFocusItem,
} from "../types";
import { initialData } from "../data/defaultData";

export const LEGACY_STORAGE_KEY = "ardli_career_os_v1";
export const STORAGE_KEY = "personal_life_os_v2";

interface AppContextType {
  state: AppState;
  hasLegacyBackup: boolean;
  exportLegacyBackupJson: () => void;

  // Inbox / Brain Dump actions
  addInboxItem: (text: string, tag?: string) => void;
  deleteInboxItem: (id: string) => void;
  promoteInboxToToday: (id: string) => void;
  promoteInboxToRoadmap: (id: string, horizon?: TimeHorizon) => void;

  // Today Focus & Next Action
  addTodayFocus: (text: string, tag?: string, sourceHorizon?: TimeHorizon) => void;
  toggleTodayFocus: (id: string) => void;
  deleteTodayFocus: (id: string) => void;
  updateNextAction: (text: string) => void;

  // Roadmap actions
  updateRoadmapFocus: (horizon: TimeHorizon, statement: string) => void;
  toggleChecklistItem: (horizon: TimeHorizon, itemId: string) => void;
  addChecklistItem: (horizon: TimeHorizon, text: string, priority?: "p0" | "p1" | "p2", tag?: string) => void;
  deleteChecklistItem: (horizon: TimeHorizon, itemId: string) => void;

  // Portal actions
  togglePortalBookmark: (portalId: string) => void;
  markPortalChecked: (portalId: string) => void;
  addCustomPortal: (portal: Omit<JobPortal, "id" | "checkCount">) => void;

  // Active Ops actions
  updateTaProgress: (progress: number) => void;
  updateSintaStatus: (status: SintaStatus) => void;
  updateFreelanceProgress: (progress: number, milestone?: string) => void;
  addApplication: (app: Omit<JobApplication, "id">) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  deleteApplication: (id: string) => void;

  // Backup & Migration
  exportBackupJson: () => void;
  importBackupJson: (jsonString: string) => boolean;
  resetToDefaults: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function migrateState(raw: Record<string, unknown>): AppState {
  return {
    ...initialData,
    ...(raw as Partial<AppState>),
    version: 2,
    inboxItems: Array.isArray(raw.inboxItems) ? (raw.inboxItems as InboxItem[]) : [],
    todayFocus: Array.isArray(raw.todayFocus) ? (raw.todayFocus as TodayFocusItem[]) : [],
    nextAction: typeof raw.nextAction === "string" ? raw.nextAction : "",
    roadmaps: {
      ...initialData.roadmaps,
      ...((raw.roadmaps as AppState["roadmaps"]) || {}),
    },
    activeOps: {
      ...initialData.activeOps,
      ...((raw.activeOps as AppState["activeOps"]) || {}),
    },
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasLegacyBackup, setHasLegacyBackup] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(LEGACY_STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [state, setState] = useState<AppState>(() => {
    try {
      const savedV2 = localStorage.getItem(STORAGE_KEY);
      if (savedV2) {
        return migrateState(JSON.parse(savedV2));
      }

      // Reversible migration: read v1 WITHOUT deleting ardli_career_os_v1
      const savedV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (savedV1) {
        const parsedV1 = JSON.parse(savedV1);
        return migrateState(parsedV1);
      }
    } catch (e) {
      console.warn("Failed to load state from localStorage:", e);
    }
    return initialData;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setHasLegacyBackup(Boolean(localStorage.getItem(LEGACY_STORAGE_KEY)));
    } catch (e) {
      console.warn("Failed to save state to localStorage:", e);
    }
  }, [state]);

  // --- Inbox / Brain Dump ---
  const addInboxItem = (text: string, tag?: string) => {
    if (!text.trim()) return;
    const item: InboxItem = {
      id: "inbox-" + Date.now(),
      text: text.trim(),
      tag: tag?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      inboxItems: [item, ...prev.inboxItems],
    }));
  };

  const deleteInboxItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      inboxItems: prev.inboxItems.filter((i) => i.id !== id),
    }));
  };

  const promoteInboxToToday = (id: string) => {
    setState((prev) => {
      const target = prev.inboxItems.find((i) => i.id === id);
      if (!target) return prev;
      const newFocus: TodayFocusItem = {
        id: "focus-" + Date.now(),
        text: target.text,
        completed: false,
        tag: target.tag || "Today",
      };
      return {
        ...prev,
        inboxItems: prev.inboxItems.filter((i) => i.id !== id),
        todayFocus: [newFocus, ...prev.todayFocus].slice(0, 3),
      };
    });
  };

  const promoteInboxToRoadmap = (id: string, horizon: TimeHorizon = "minggu-ini") => {
    setState((prev) => {
      const target = prev.inboxItems.find((i) => i.id === id);
      if (!target) return prev;
      const newItem = {
        id: "item-" + Date.now(),
        text: target.text,
        completed: false,
        priority: "p1" as const,
        tag: target.tag || "Inbox",
      };
      return {
        ...prev,
        inboxItems: prev.inboxItems.filter((i) => i.id !== id),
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

  // --- Today Focus & Next Action ---
  const addTodayFocus = (text: string, tag?: string, sourceHorizon?: TimeHorizon) => {
    if (!text.trim()) return;
    setState((prev) => {
      if (prev.todayFocus.length >= 3) return prev;
      const item: TodayFocusItem = {
        id: "focus-" + Date.now(),
        text: text.trim(),
        completed: false,
        tag: tag?.trim() || undefined,
        sourceHorizon,
      };
      return {
        ...prev,
        todayFocus: [...prev.todayFocus, item],
      };
    });
  };

  const toggleTodayFocus = (id: string) => {
    setState((prev) => ({
      ...prev,
      todayFocus: prev.todayFocus.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    }));
  };

  const deleteTodayFocus = (id: string) => {
    setState((prev) => ({
      ...prev,
      todayFocus: prev.todayFocus.filter((item) => item.id !== id),
    }));
  };

  const updateNextAction = (text: string) => {
    setState((prev) => ({
      ...prev,
      nextAction: text,
    }));
  };

  // --- Roadmaps ---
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

  // --- Portals ---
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

  // --- Active Ops ---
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

  // --- Backup & Export ---
  const triggerJsonDownload = (obj: unknown, filename: string) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(obj, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportBackupJson = () => {
    triggerJsonDownload(state, `personal-life-os-backup-${new Date().toISOString().slice(0, 10)}.json`);
  };

  const exportLegacyBackupJson = () => {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return;
    try {
      triggerJsonDownload(JSON.parse(raw), `ardli-career-os-v1-legacy-${new Date().toISOString().slice(0, 10)}.json`);
    } catch {
      // fallback raw text
    }
  };

  const importBackupJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && typeof parsed === "object" && (parsed.roadmaps || parsed.portals)) {
        const migrated = migrateState(parsed);
        setState({
          ...migrated,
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
    if (window.confirm("Kembalikan seluruh data ke konfigurasi awal? (Key v1 lama tetap aman jika ada)")) {
      setState(initialData);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        hasLegacyBackup,
        exportLegacyBackupJson,
        addInboxItem,
        deleteInboxItem,
        promoteInboxToToday,
        promoteInboxToRoadmap,
        addTodayFocus,
        toggleTodayFocus,
        deleteTodayFocus,
        updateNextAction,
        updateRoadmapFocus,
        toggleChecklistItem,
        addChecklistItem,
        deleteChecklistItem,
        togglePortalBookmark,
        markPortalChecked,
        addCustomPortal,
        updateTaProgress,
        updateSintaStatus,
        updateFreelanceProgress,
        addApplication,
        updateApplicationStatus,
        deleteApplication,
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
