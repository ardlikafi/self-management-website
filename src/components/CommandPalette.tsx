import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, ArrowRight, Bookmark, X } from "lucide-react";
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
      note: "Jalur eksplorasi, bukan lowongan aktif",
      url: "/karir",
      isExternal: false,
      isBookmarked: false,
    }));

  // Quick navigation pages
  const pageResults = [
    { type: "page" as const, id: "pg-home", title: "Home", category: "Navigasi", note: "Ruang Kerja Pribadi", url: "/", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-vision", title: "Vision & Reflection", category: "Navigasi", note: "Visi dan Evaluasi", url: "/vision", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-resources", title: "Resources", category: "Navigasi", note: "Tools dan Referensi Kerja", url: "/resources", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-archive", title: "Archive", category: "Navigasi", note: "Arsip dan Riwayat", url: "/archive", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-settings", title: "Settings", category: "Navigasi", note: "Pengaturan dan cadangan data", url: "/settings", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-karir", title: "Career", category: "Navigasi", note: "Pengembangan Karier", url: "/karir", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-income", title: "Income Lab", category: "Navigasi", note: "Pengembangan Pendapatan", url: "/income", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-portal", title: "Opportunities", category: "Navigasi", note: "Peluang Pilihan", url: "/discover", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-language", title: "Belajar Bahasa", category: "Navigasi", note: "Program bahasa Inggris profesional dan bahasa lain untuk eksplorasi", url: "/language", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-milestone", title: "Milestone", category: "Navigasi", note: "Program Kesiapan Kerja", url: "/milestone", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-knowledge", title: "Knowledge Corner", category: "Navigasi", note: "Pusat Pengetahuan", url: "/knowledge", isExternal: false, isBookmarked: false },
    { type: "page" as const, id: "pg-ops", title: "Active Ops", category: "Navigasi", note: "Status tugas akhir, freelance, dan lamaran", url: "/ops", isExternal: false, isBookmarked: false },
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
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-[4px] border border-[#E5E2DC] bg-white shadow-lift z-10 overflow-hidden font-sans"
          >
            {/* Top Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E2DC]">
              <Search strokeWidth={1.5} className="w-5 h-5 text-[#82828C]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Cari portal kerja, role karir, JIIPE, Upwork, Sinta 2, atau halaman..."
                className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#82828C] focus:outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-[#82828C] hover:text-[#111111]">
                  <X strokeWidth={1.5} className="w-4 h-4" />
                </button>
              )}
              <span className="font-mono text-[11px] text-[#57575F] bg-[#F5F3EF] px-2 py-0.5 rounded-[2px] border border-[#DFDCD5]">
                ESC
              </span>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {allResults.length === 0 ? (
                <div className="py-12 text-center text-[#82828C] text-sm">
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
                      className={`flex items-center justify-between p-3.5 rounded-[3px] cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#F5F3EF] border border-[#DFDCD5] text-[#111111]"
                          : "hover:bg-[#F5F3EF]/60 border border-transparent text-[#57575F]"
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#111111] truncate">
                            {item.title}
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-white text-[#57575F] border border-[#E5E2DC]">
                            {item.category}
                          </span>
                          {item.isBookmarked && (
                            <Bookmark strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9] fill-[#2447F9]" />
                          )}
                        </div>
                        <p className="text-xs text-[#57575F] truncate mt-1">
                          {item.note}
                        </p>
                      </div>

                      <div className="shrink-0">
                        {isSelected && (
                          <span className="flex items-center gap-1 text-xs text-[#2447F9] font-semibold">
                            Buka <ArrowRight strokeWidth={2} className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Bar */}
            <div className="px-5 py-2.5 bg-[#FAF7F2] border-t border-[#E5E2DC] flex items-center justify-between text-xs text-[#82828C] font-sans">
              <span>↑↓ Navigasi · ↵ Pilih · ESC Tutup</span>
              <span className="text-[#57575F] font-medium">Ardli Kafi OS</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
