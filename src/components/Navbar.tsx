import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Download, Upload, RefreshCw, Database, Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Modal } from "./ui/Modal";
import { ScrollProgressBar } from "./motion/ScrollMotion";
import { Button } from "./ui/Button";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const {
    exportBackupJson,
    exportLegacyBackupJson,
    hasLegacyBackup,
    importBackupJson,
    resetToDefaults,
  } = useApp();
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Today" },
    { to: "/roadmap", label: "Roadmap" },
    { to: "/karir", label: "Karir" },
    { to: "/portal", label: "Portal" },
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
      <header className="sticky top-0 z-40 w-full bg-[#F8F6F1]/90 backdrop-blur-md border-b border-[#E4DDD3] h-16 flex items-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex items-center justify-between gap-4">
          {/* Left: Brand Mark */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <img
              src="/assets/brand/life-os-mark.svg"
              alt="Personal Life OS"
              className="w-8 h-8 rounded-lg border border-[#E4DDD3] bg-[#F1ECE3]"
            />
            <div className="flex flex-col">
              <span className="font-sans text-sm font-semibold tracking-tight text-[#22211F] leading-none">
                Personal Life OS
              </span>
              <span className="font-sans text-[11px] text-[#655F59] mt-0.5 leading-none">
                Ardli Kafi
              </span>
            </div>
          </Link>

          {/* Center: 5 clean route links */}
          <nav className="hidden md:flex items-center gap-1 font-sans text-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 rounded-xl transition-colors ${
                    isActive
                      ? "text-[#22211F] font-semibold"
                      : "text-[#655F59] hover:text-[#22211F] hover:bg-[#F1ECE3]/60"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0.5 inset-x-3 h-[2px] rounded-full bg-[#B65E44]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search & Data Backup */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] text-[#655F59] hover:text-[#22211F] hover:border-[#D8CDBE] transition-colors font-sans text-xs shadow-calm"
              title="Cari Cepat (⌘K)"
            >
              <Search strokeWidth={1.75} className="w-3.5 h-3.5 text-[#B65E44]" />
              <span className="hidden sm:inline font-medium text-[#22211F]">Cari</span>
              <kbd className="hidden sm:inline-block font-mono text-[10px] bg-[#F1ECE3] text-[#655F59] px-1.5 py-0.5 rounded-md border border-[#E4DDD3]">
                ⌘K
              </kbd>
            </button>

            <button
              onClick={() => setIsBackupModalOpen(true)}
              className="p-2 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] text-[#655F59] hover:text-[#22211F] hover:border-[#D8CDBE] transition-colors shadow-calm"
              title="Backup & Migrasi Data"
              aria-label="Backup & Migrasi Data"
            >
              <Database strokeWidth={1.75} className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#655F59] hover:text-[#22211F] hover:bg-[#F1ECE3]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X strokeWidth={1.75} className="w-5 h-5" /> : <Menu strokeWidth={1.75} className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 inset-x-0 bg-[#FFFDF9] border-b border-[#E4DDD3] p-4 space-y-1 font-sans text-sm shadow-calm-hover">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? "bg-[#F1ECE3] text-[#22211F] font-semibold"
                      : "text-[#655F59] hover:bg-[#F8F6F1]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <ScrollProgressBar />

      {/* Backup & Migration Modal */}
      <Modal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        title="Backup & Keamanan Data"
        subtitle="Seluruh data tersimpan lokal di browser (localStorage). Simpan cadangan JSON secara berkala."
      >
        <div className="space-y-4 font-sans">
          <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E4DDD3] flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#22211F]">Ekspor Snapshot JSON (v2)</div>
              <p className="text-xs text-[#655F59] mt-0.5">
                Unduh inbox, Today focus, roadmap, portal, dan pelacakan lamaran.
              </p>
            </div>
            <Button variant="primary" size="sm" onClick={exportBackupJson} className="shrink-0">
              <Download strokeWidth={1.75} className="w-3.5 h-3.5" />
              <span>Unduh JSON</span>
            </Button>
          </div>

          {hasLegacyBackup && (
            <div className="p-4 rounded-2xl bg-[#F1ECE3]/70 border border-[#E4DDD3] flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#22211F]">
                  Data v1 Terdeteksi &amp; Tetap Dipertahankan
                </div>
                <p className="text-xs text-[#655F59] mt-0.5">
                  Key <code className="font-mono text-[11px]">ardli_career_os_v1</code> masih aman tersimpan untuk rollback.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={exportLegacyBackupJson} className="shrink-0">
                <Download strokeWidth={1.75} className="w-3.5 h-3.5 text-[#B65E44]" />
                <span>Ekspor v1</span>
              </Button>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E4DDD3] space-y-3">
            <div className="text-sm font-semibold text-[#22211F]">Impor Snapshot JSON</div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] text-xs font-medium text-[#22211F] cursor-pointer hover:border-[#B65E44] transition-colors">
                <Upload strokeWidth={1.75} className="w-3.5 h-3.5 text-[#B65E44]" />
                <span>Pilih File .json</span>
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>
              <span className="text-xs text-[#655F59]">atau tempel kode JSON di bawah:</span>
            </div>

            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Tempel raw JSON di sini..."
              rows={4}
              className="w-full rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] p-3 text-xs font-mono text-[#22211F] focus:outline-none focus:border-[#B65E44]"
            />

            {importStatus === "error" && (
              <p className="text-xs text-[#B65E44] font-medium">
                Format JSON tidak valid atau struktur tidak dikenali.
              </p>
            )}
            {importStatus === "success" && (
              <p className="text-xs text-[#788A75] font-medium">
                Data berhasil dipulihkan.
              </p>
            )}

            <Button
              variant="primary"
              onClick={handleImport}
              disabled={!importText.trim()}
              className="w-full"
            >
              Terapkan Restore JSON
            </Button>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              onClick={resetToDefaults}
              className="flex items-center gap-1.5 text-xs text-[#B65E44] hover:text-[#9F4F37] transition-colors font-medium"
            >
              <RefreshCw strokeWidth={1.5} className="w-3.5 h-3.5" />
              <span>Reset ke Konfigurasi Awal</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
