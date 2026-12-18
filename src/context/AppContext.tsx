import React, { createContext, useContext, useEffect, useState } from "react";
import { AppState, TimeHorizon, SintaStatus, ApplicationStatus, JobApplication, JobPortal, CaptureKind, CaptureItem, PortalPipelineStatus, PortalVerification } from "../types";
import { initialData } from "../data/defaultData";

const STORAGE_KEY = "ardli_career_os_v1";

interface AppContextType {
  state: AppState;
  updateRoadmapFocus: (horizon: TimeHorizon, statement: string) => void;
  toggleChecklistItem: (horizon: TimeHorizon, itemId: string) => void;
  addChecklistItem: (horizon: TimeHorizon, text: string, priority?: "p0" | "p1" | "p2", tag?: string) => void;
  deleteChecklistItem: (horizon: TimeHorizon, itemId: string) => void;
  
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

  const exportBackupJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ardli-career-os-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importBackupJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.roadmaps && parsed.portals) {
        setState({
          ...initialData,
          ...parsed,
          captures: Array.isArray(parsed.captures) ? parsed.captures : [],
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
