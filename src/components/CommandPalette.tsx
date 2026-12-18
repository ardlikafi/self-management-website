import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Bookmark, X } from "lucide-react";
import { useApp } from "../context/AppContext";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const { state } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const portalResults = state.portals
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.strategicNote.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
    )
    .map((p) => ({
      type: "portal" as const,
      id: p.id,
      title: p.name,
      category: p.category,
      note: p.strategicNote,
      url: p.url,
      isExternal: true,
      isBookmarked: p.isBookmarked,
    }));

  const careerResults = state.careerTracks
    .filter(
      (c) =>
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase()) ||
        c.frontSummary.toLowerCase().includes(query.toLowerCase())
    )
    .map((c) => ({
      type: "career" as const,
      id: c.id,
      title: c.title,
      category: c.category,
      note: `${c.incomeTier} · Match ${c.matchScore}%`,
      url: "/karir",
      isExternal: false,
      isBookmarked: false,
    }));

  const pageResults = [
    { type: "page" as const, id: "pg-home", title: "Today & Quick Capture", category: "Halaman", note: "Fokus hari ini, Brain Dump Inbox, dan Next Action", url: "/", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-roadmap", title: "Horizon & Target Roadmap", category: "Halaman", note: "Sprint mingguan, Sinta 2, dan visi karir", url: "/roadmap", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-karir", title: "Jalur Karir & Playbook", category: "Halaman", note: "8 jalur karir dan strategi eksekusi", url: "/karir", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-portal", title: "Direktori Portal Loker", category: "Halaman", note: "Daftar kanal loker dan tracking pengecekan", url: "/portal", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-ops", title: "Active Ops & Pipeline", category: "Halaman", note: "Progres TA, proyek freelance, dan lamaran", url: "/ops", isExternal: false, isBookmarked: false },
  ].filter(
    (pg) =>
      pg.title.toLowerCase().includes(query.toLowerCase()) ||
      pg.note.toLowerCase().includes(query.toLowerCase())
  );

  const allResults = [...pageResults, ...portalResults, ...careerResults].slice(0, 8);

  const handleSelect = (item: (typeof allResults)[0]) => {
    if (item.isExternal) {
      window.open(item.url, "_blank");
    } else {
      navigate(item.url);
    }
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (allResults.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (allResults.length || 1)) % (allResults.length || 1));
      } else if (e.key === "Enter" && allResults[selectedIndex]) {
        e.preventDefault();
        handleSelect(allResults[selectedIndex]);
      } else if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, allResults, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#22211F]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl rounded-2xl border border-[#E4DDD3] bg-[#FFFDF9] shadow-calm-hover z-10 overflow-hidden font-sans"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E4DDD3]">
              <Search strokeWidth={1.75} className="w-5 h-5 text-[#655F59]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Cari halaman, portal loker, JIIPE, Upwork, atau jalur karir..."
                className="w-full bg-transparent text-sm text-[#22211F] placeholder:text-[#8C857D] focus:outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-[#8C857D] hover:text-[#22211F]">
                  <X strokeWidth={1.75} className="w-4 h-4" />
                </button>
              )}
              <span className="font-mono text-[11px] text-[#655F59] bg-[#F1ECE3] px-2 py-0.5 rounded-md border border-[#E4DDD3]">
                ESC
              </span>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
              {allResults.length === 0 ? (
                <div className="py-12 text-center text-[#655F59] text-sm">
                  Tidak ada hasil untuk "{query}".
                </div>
              ) : (
                allResults.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#F1ECE3] border border-[#E4DDD3] text-[#22211F]"
                          : "hover:bg-[#F8F6F1] border border-transparent text-[#655F59]"
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#22211F] truncate">
                            {item.title}
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FFFDF9] text-[#655F59] border border-[#E4DDD3]">
                            {item.category}
                          </span>
                          {item.isBookmarked && (
                            <Bookmark strokeWidth={1.5} className="w-3.5 h-3.5 text-[#B65E44] fill-[#B65E44]" />
                          )}
                        </div>
                        <p className="text-xs text-[#655F59] truncate mt-1">
                          {item.note}
                        </p>
                      </div>

                      <div className="shrink-0">
                        {isSelected && (
                          <span className="flex items-center gap-1 text-xs text-[#B65E44] font-semibold">
                            Buka <ArrowRight strokeWidth={2} className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2.5 bg-[#F1ECE3]/60 border-t border-[#E4DDD3] flex items-center justify-between text-xs text-[#655F59] font-sans">
              <span>↑↓ Navigasi · ↵ Buka · ESC Tutup</span>
              <span className="font-medium text-[#22211F]">Personal Life OS</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
