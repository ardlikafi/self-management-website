import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Archive,
  BookOpen,
  Briefcase,
  CalendarCheck2,
  Compass,
  DatabaseBackup,
  Download,
  Home,
  Inbox,
  Layers,
  Leaf,
  Library,
  MoreHorizontal,
  Settings2,
  RefreshCw,
  Search,
  Upload,
  Wallet,
  Flag,
  Languages,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Modal } from "../ui/Modal";
import { LogoMark } from "../home/artwork";
import { LivingWorkspaceCard } from "../home/LivingWorkspace";

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  end?: boolean;
  badge?: number;
  dot?: boolean;
  noActive?: boolean;
}

interface SidebarProps {
  onOpenCommandPalette: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenCommandPalette }) => {
  const { state, exportBackupJson, importBackupJson, resetToDefaults } = useApp();
  const [backupOpen, setBackupOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");

  const captureCount = (state.captures ?? []).filter((c) => (c.status ?? "aktif") === "aktif").length;

  const mainNav: NavItem[] = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/discover", label: "Opportunities", icon: Compass, dot: true },
    { to: "/today", label: "Today", icon: CalendarCheck2 },
    { to: "/projects", label: "Projects", icon: Layers },
    { to: "/income", label: "Income Lab", icon: Wallet },
    { to: "/karir", label: "Career", icon: Briefcase },
    { to: "/milestone", label: "Milestone", icon: Flag },
    { to: "/vision", label: "Vision & Reflection", icon: Leaf },
  ];
  const subNav: NavItem[] = [
    { to: "/inbox", label: "Inbox", icon: Inbox, badge: captureCount },
    { to: "/knowledge", label: "Knowledge Corner", icon: BookOpen },
    { to: "/language", label: "Belajar Bahasa", icon: Languages },
    { to: "/resources", label: "Resources", icon: Library },
    { to: "/archive", label: "Archive", icon: Archive },
    { to: "/settings", label: "Settings", icon: Settings2 },
  ];

  const handleImport = () => {
    if (!importText.trim()) return;
    const success = importBackupJson(importText);
    if (success) {
      setImportStatus("success");
      setTimeout(() => {
        setBackupOpen(false);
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
      if (content) setImportText(content);
    };
    reader.readAsText(file);
  };

  const renderNav = (items: NavItem[], layoutId: string) =>
    items.map((item) => (
      <NavLink
        key={item.label}
        to={item.to}
        end={item.end}
        className={({ isActive }) =>
          `relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
            isActive && !item.noActive
              ? "text-white"
              : "text-lavender-100/75 hover:bg-white/[0.07] hover:text-white"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && !item.noActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-xl bg-[#2447F9] shadow-pop"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <item.icon className="relative z-10 h-[18px] w-[18px] shrink-0" strokeWidth={1.9} />
            <span className="relative z-10 truncate">{item.label}</span>
            {item.dot && (
              <span className="relative z-10 ml-auto h-2 w-2 rounded-full bg-lavender-300" aria-hidden />
            )}
            {typeof item.badge === "number" && item.badge > 0 && (
              <span className="relative z-10 ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-coral-strong px-1 text-[11px] font-bold text-white">
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    ));

  const mobileNav: NavItem[] = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/today", label: "Today", icon: CalendarCheck2 },
    { to: "/discover", label: "Discover", icon: Compass },
    { to: "/income", label: "Income", icon: Wallet },
  ];

  return (
    <>
      {/* ===== Desktop sidebar ===== */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col overflow-y-auto bg-[#111827] text-white lg:flex">
        <div className="px-5 pb-4 pt-5">
          <Link to="/" className="flex items-center gap-3" aria-label="King Ardli Room — beranda">
            <LogoMark className="h-10 w-10 shrink-0" />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-display text-[16px] font-bold tracking-tight">King Ardli Room</span>
              <span className="block text-[10.5px] font-medium text-lavender-300">Ruang Kerja Pribadi</span>
            </span>
          </Link>
        </div>

        <nav className="space-y-0.5 px-3.5" aria-label="Navigasi utama">
          {renderNav(mainNav, "sidebar-active")}
        </nav>

        <div className="mx-5 my-3 border-t border-white/10" aria-hidden />

        <nav className="space-y-0.5 px-3.5" aria-label="Navigasi pendukung">
          {renderNav(subNav, "sidebar-sub-active")}
        </nav>

        <div className="mt-auto px-4 pb-4 pt-4">
          <LivingWorkspaceCard variant="dark" />

          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/[0.06] px-3.5 py-3">
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#3D58FF] font-display text-sm font-bold text-white"
              aria-hidden
            >
              A
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13.5px] font-bold">{state.preferences?.displayName || "Ardli Kafi"}</span>
              <span className="block whitespace-nowrap text-[10.5px] text-lavender-300">Personal Space</span>
            </span>
            <button
              onClick={() => setBackupOpen(true)}
              className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full text-lavender-200 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Backup dan restore data"
              title="Backup & Restore"
            >
              <MoreHorizontal className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </aside>

      {/* ===== Mobile top bar ===== */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 bg-plum-900 px-4 text-white lg:hidden">
        <Link to="/" className="flex items-center gap-2.5" aria-label="King Ardli Room — beranda">
          <LogoMark className="h-9 w-9" />
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-[15px] font-bold">King Ardli Room</span>
            <span className="block text-[9.5px] text-lavender-300">Ruang Kerja Pribadi</span>
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.08] text-lavender-100"
            aria-label="Cari cepat"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
          <button
            onClick={() => setBackupOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.08] text-lavender-100"
            aria-label="Backup dan restore data"
          >
            <DatabaseBackup className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* ===== Mobile bottom nav ===== */}
      <nav
        className="fixed inset-x-3 bottom-3 z-40 flex items-stretch justify-between rounded-[1.4rem] bg-plum-900/95 p-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-lift backdrop-blur lg:hidden"
        aria-label="Navigasi utama"
      >
        {mobileNav.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `relative flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-[1.05rem] px-1 py-2 text-[10px] font-semibold transition-colors ${
                isActive ? "text-white" : "text-lavender-100/65"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 rounded-[1.05rem] bg-brand"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <item.icon className="relative z-10 h-5 w-5" strokeWidth={1.9} />
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
        <button
          onClick={() => setMoreOpen(true)}
          className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-[1.05rem] px-1 py-2 text-[10px] font-semibold text-lavender-100/65"
          aria-label="Lainnya: Inbox, proyek, karier, dan backup"
        >
          <MoreHorizontal className="h-5 w-5" strokeWidth={1.9} />
          <span>More</span>
        </button>
      </nav>

      {/* ===== Mobile More sheet ===== */}
      <Modal isOpen={moreOpen} onClose={() => setMoreOpen(false)} title="Lainnya">
        <nav className="grid grid-cols-2 gap-2" aria-label="Navigasi lainnya">
          {[
            { to: "/inbox", label: "Inbox", icon: Inbox, badge: captureCount },
            { to: "/projects", label: "Projects", icon: Layers, badge: 0 },
            { to: "/knowledge", label: "Knowledge Corner", icon: BookOpen, badge: 0 },
            { to: "/language", label: "Belajar Bahasa", icon: Languages, badge: 0 },
            { to: "/income", label: "Income Lab", icon: Wallet, badge: 0 },
            { to: "/karir", label: "Career", icon: Briefcase, badge: 0 },
            { to: "/milestone", label: "Milestone", icon: Flag, badge: 0 },
            { to: "/vision", label: "Vision & Reflection", icon: Leaf, badge: 0 },
            { to: "/resources", label: "Resources", icon: Library, badge: 0 },
            { to: "/archive", label: "Archive", icon: Archive, badge: 0 },
            { to: "/settings", label: "Settings", icon: Settings2, badge: 0 },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMoreOpen(false)}
              className="relative flex min-h-14 items-center gap-2.5 rounded-2xl bg-lavender-50 px-4 py-3 text-sm font-bold text-ink"
            >
              <item.icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} />
              <span className="truncate">{item.label}</span>
              {item.badge > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-coral-strong px-1 text-[11px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
          <button
            onClick={() => {
              setMoreOpen(false);
              setBackupOpen(true);
            }}
            className="col-span-2 flex min-h-14 items-center gap-2.5 rounded-2xl bg-plum-900 px-4 py-3 text-left text-sm font-bold text-white"
          >
            <DatabaseBackup className="h-5 w-5 shrink-0" strokeWidth={1.9} />
            Cadangan dan Pemulihan
          </button>
        </nav>
      </Modal>

      {/* ===== Backup modal (preserved functionality) ===== */}
      <Modal
        isOpen={backupOpen}
        onClose={() => setBackupOpen(false)}
        title="Cadangan dan Pemulihan Data"
        subtitle="Data tersimpan pada perangkat ini. Ekspor atau impor cadangan JSON tersedia pada bagian berikut."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-lavender-50 p-4">
            <div>
              <div className="text-sm font-bold text-ink">Ekspor cadangan JSON</div>
              <p className="mt-0.5 text-xs text-ink-muted">
                Unduh seluruh data ruang kerja dalam format JSON.
              </p>
            </div>
            <button
              onClick={exportBackupJson}
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-strong"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} />
              Unduh
            </button>
          </div>

          <div className="space-y-3 rounded-2xl bg-lavender-50 p-4">
            <div className="text-sm font-bold text-ink">Impor cadangan JSON</div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-lavender-200 bg-white px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand">
                <Upload className="h-3.5 w-3.5 text-brand" strokeWidth={2} />
                Pilih File .json
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>
              <span className="text-xs text-ink-muted">atau tempel data JSON</span>
            </div>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Tempel data JSON"
              rows={4}
              className="w-full rounded-xl border border-lavender-200 bg-white p-3 font-mono text-xs text-ink focus:border-brand focus:outline-none"
            />
            {importStatus === "error" && (
              <p className="text-xs font-semibold text-red-600">Format JSON tidak sesuai atau data tidak dapat dibaca.</p>
            )}
            {importStatus === "success" && (
              <p className="text-xs font-semibold text-mint">Data berhasil dipulihkan.</p>
            )}
            <button
              onClick={handleImport}
              disabled={!importText.trim()}
              className="w-full rounded-xl bg-plum-900 py-3 text-xs font-bold text-white transition-opacity disabled:opacity-40"
            >
              Impor cadangan JSON
            </button>
          </div>

          <div className="flex justify-end pt-1">
            <button
              onClick={resetToDefaults}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-600 transition-colors hover:text-red-700"
            >
              <RefreshCw className="h-3 w-3" strokeWidth={2} />
              Reset ke Konfigurasi Default
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
