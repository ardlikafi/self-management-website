import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Download, Upload, RefreshCw, Terminal, Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Modal } from "./ui/Modal";
import { ScrollProgressBar } from "./motion/ScrollMotion";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const { exportBackupJson, importBackupJson, resetToDefaults } = useApp();
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Overview" },
    { to: "/roadmap", label: "Roadmap" },
    { to: "/karir", label: "Jalur Karir" },
    { to: "/portal", label: "Portal Loker" },
    { to: "/ops", label: "Active Ops" },
  ];

  const handleImport = () => {
    if (!importText.trim()) return;
    const success = importBackupJson(importText);
    if (success) {
      setImportStatus("success");
      setTimeout(() => {
        setIsBackupModalOpen(false);
        setImportStatus("idle");
        setImportText("");
      }, 1000);
    } else {
      setImportStatus("error");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setImportText(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#E8E5DF] h-[72px] flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full flex items-center justify-between gap-6">
          {/* Left: Clean Brand link */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-6 h-6 border border-[#111111]/20 rounded-[3px] flex items-center justify-center bg-[#F5F3EF]">
              <div className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
            </div>
            <span className="font-sans text-base font-bold tracking-tight text-[#111111]">
              Ardli Kafi
            </span>
          </Link>

          {/* Center: 5 clean route links with layoutId active underline */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-2 transition-colors ${
                    isActive ? "text-[#111111] font-semibold" : "text-[#57575F] hover:text-[#111111]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-[#2447F9]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search CTA & Backup */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2.5 px-4 py-2 rounded-[4px] bg-[#111111] text-white font-sans text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors shadow-xs"
              title="Cari Cepat (⌘K)"
            >
              <Search strokeWidth={1.5} className="w-4 h-4 text-white" />
              <span>Cari Cepat</span>
              <kbd className="hidden sm:inline-block font-mono text-[11px] bg-neutral-800 text-neutral-300 px-1.5 py-0.5 rounded-[2px]">
                ⌘K
              </kbd>
            </button>

            <button
              onClick={() => setIsBackupModalOpen(true)}
              className="p-2 rounded-[4px] border border-[#DFDCD5] text-[#57575F] hover:text-[#111111] hover:border-[#111111] transition-colors"
              title="Backup & Restore State"
            >
              <Terminal strokeWidth={1.5} className="w-4 h-4" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#57575F] hover:text-[#111111]"
            >
              {mobileMenuOpen ? <X strokeWidth={1.5} className="w-5 h-5" /> : <Menu strokeWidth={1.5} className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[72px] inset-x-0 bg-white border-b border-[#E8E5DF] p-6 space-y-4 font-sans text-sm shadow-lg">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-1.5 ${
                    isActive ? "text-[#111111] font-semibold" : "text-[#57575F]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Backup Modal */}
      <Modal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        title="Backup & Restore Data OS"
        subtitle="Data tersimpan otomatis di browser localStorage. Ekspor atau impor snapshot JSON kapan saja."
      >
        <div className="space-y-4 font-sans">
          <div className="p-4 rounded-[4px] bg-[#F5F3EF] border border-[#E5E2DC] flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#111111]">Ekspor Snapshot JSON</div>
              <p className="text-xs text-[#57575F] mt-0.5">
                Download seluruh checklist target, portal kustom, dan pelacakan lamaran.
              </p>
            </div>
            <button
              onClick={exportBackupJson}
              className="flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-xs"
            >
              <Download strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
              Download
            </button>
          </div>

          <div className="p-4 rounded-[4px] bg-[#F5F3EF] border border-[#E5E2DC] space-y-3">
            <div className="text-sm font-semibold text-[#111111]">Impor Snapshot JSON</div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white border border-[#DFDCD5] text-xs text-[#111111] cursor-pointer hover:border-[#111111] transition-colors shadow-xs">
                <Upload strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
                Pilih File .json
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>
              <span className="text-xs text-[#57575F]">atau paste data JSON:</span>
            </div>

            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste raw JSON di sini..."
              rows={4}
              className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-3 text-xs font-mono text-[#111111] focus:outline-none focus:border-[#111111]"
            />

            {importStatus === "error" && (
              <p className="text-xs text-red-600 font-medium">
                Format JSON tidak cocok atau data korup.
              </p>
            )}
            {importStatus === "success" && (
              <p className="text-xs text-emerald-600 font-medium">
                Data sukses dipulihkan.
              </p>
            )}

            <button
              onClick={handleImport}
              disabled={!importText.trim()}
              className="w-full py-2.5 rounded-[4px] bg-[#111111] text-white font-semibold text-xs disabled:opacity-40 hover:bg-neutral-800 transition-colors shadow-xs"
            >
              Terapkan Restore JSON
            </button>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={resetToDefaults}
              className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 transition-colors"
            >
              <RefreshCw strokeWidth={1.5} className="w-3 h-3" />
              Reset ke Konfigurasi Default
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
