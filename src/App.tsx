import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { AppProvider } from "./context/AppContext";
import { Sidebar } from "./components/layout/Sidebar";
import { MoodProvider } from "./components/home/LivingWorkspace";
import { CommandPalette } from "./components/CommandPalette";

import { HomePage } from "./pages/HomePage";
import { VisionPage } from "./pages/VisionPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ArchivePage } from "./pages/ArchivePage";
import { CareerPage } from "./pages/CareerPage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { InboxPage } from "./pages/InboxPage";
import { TodayPage } from "./pages/TodayPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { IncomePage } from "./pages/IncomePage";
import { ActiveOpsPage } from "./pages/ActiveOpsPage";
import { MilestonePage } from "./pages/MilestonePage";
import { LanguagePage } from "./pages/LanguagePage";

// Scroll to top on route change (unless an in-page anchor was requested)
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/roadmap" element={<VisionPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/karir" element={<CareerPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/income" element={<IncomePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/inbox" element={<InboxPage />} />
        <Route path="/today" element={<TodayPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/knowledge" element={<KnowledgePage />} />
        <Route path="/milestone" element={<MilestonePage />} />
        <Route path="/language" element={<LanguagePage />} />
        <Route path="/portal" element={<Navigate to="/discover" replace />} />
        <Route path="/ops" element={<ActiveOpsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export const AppContent: React.FC = () => {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Global keyboard shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    const openPalette = () => setIsCommandPaletteOpen(true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", openPalette);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", openPalette);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <MoodProvider>
      <div className="min-h-screen bg-canvas font-sans text-ink">
        <ScrollToTop />
        <Sidebar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />
        <main className="pt-16 pb-28 lg:pt-0 lg:pb-0 lg:pl-[232px]">
          <AnimatedRoutes />
        </main>
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      </div>
      </MoodProvider>
    </MotionConfig>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  );
}
