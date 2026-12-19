import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
  LayoutGrid,
  List,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import type { JobPortal, PortalCategory, PortalPipelineStatus } from "../types";
import { OpportunityScene, getCategoryTheme } from "../components/home/opportunityScenes";
import { getOpportunityGuidance } from "../lib/opportunityGuidance";
import { DailyChangePanel } from "../components/DailyChangePanel";
import { dailySummary, isExpired } from "../lib/dailyChanges";
import { Link } from "react-router-dom";

const CATEGORIES: PortalCategory[] = [
  "Semua",
  "Mainstream Indo",
  "Corporate Jatim & ATS",
  "Freelance Lokal",
  "Freelance Global",
  "AI & Remote Tech",
  "Web3",
  "Underground & Komunitas",
];

type View = "semua" | "tersimpan" | "dievaluasi" | "aktif" | "arsip" | "expired";
type Sort = "nama" | "terakhir" | "sering";

const VIEWS: { id: View; label: string }[] = [
  { id: "semua", label: "Discover" },
  { id: "tersimpan", label: "Tersimpan" },
  { id: "dievaluasi", label: "Dievaluasi" },
  { id: "aktif", label: "Aktif" },
  { id: "arsip", label: "Arsip" },
  { id: "expired", label: "Riwayat Kedaluwarsa" },
];

function formatChecked(iso?: string): string {
  if (!iso) return "Belum pernah dibuka dari sini";
  return `Terakhir dibuka ${new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}

const VerificationBadge: React.FC<{ portal: JobPortal }> = ({ portal }) => {
  const v = portal.verification ?? "belum";
  if (v === "diperiksa")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-mint-pale px-2 py-0.5 text-[11px] font-bold text-mint">
        <ShieldCheck className="h-3 w-3" /> Diperiksa
        {portal.verifiedAt
          ? ` ${new Date(portal.verifiedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}`
          : ""}
      </span>
    );
  if (v === "berisiko")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600">
        <ShieldAlert className="h-3 w-3" /> Berisiko
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-lavender-100 px-2 py-0.5 text-[11px] font-bold text-ink-muted">
      <ShieldQuestion className="h-3 w-3" /> Belum diverifikasi
    </span>
  );
};

const PortalCard: React.FC<{ portal: JobPortal; layout: "grid" | "list" }> = ({ portal, layout }) => {
  const { togglePortalBookmark, markPortalChecked, setPortalPipeline, setPortalVerification, addChecklistItem, setPortalExpiry } = useApp();
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [taskAdded, setTaskAdded] = useState(false);
  const theme = getCategoryTheme(portal.category);
  const openPortal = () => {
    markPortalChecked(portal.id);
    window.open(portal.url, "_blank", "noopener,noreferrer");
  };
  const pipelineButtons: { id: PortalPipelineStatus | undefined; label: string }[] = [
    { id: "dievaluasi", label: "Tinjau" },
    { id: "aktif", label: "Mulai jalankan" },
    { id: "arsip", label: "Arsipkan" },
  ];

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, rotateY: flipped ? 180 : 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion || flipped ? undefined : { y: -3 }}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button, a")) return;
        setFlipped((value) => !value);
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
        event.preventDefault();
        setFlipped((value) => !value);
      }}
      className={`perspective-1200 preserve-3d relative rounded-[1.4rem] ${layout === "list" ? "flex" : ""}`}
      style={{ boxShadow: `0 18px 38px -20px ${theme.glow}, 0 8px 22px -14px rgba(29,15,51,0.25)` }}
      aria-label={`Peluang ${portal.name}. Klik kartu atau tekan Enter untuk membalik.`}
      tabIndex={0}
    >
      <div aria-hidden={flipped} ref={(node) => node?.toggleAttribute("inert", flipped)} className={`backface-hidden overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-border-hairline ${layout === "list" ? "flex w-full" : ""}`}>
        <div className={`group relative shrink-0 overflow-hidden bg-plum-950 ${layout === "list" ? "w-32 sm:w-44" : "aspect-[16/9]"}`}>
          <OpportunityScene category={portal.category} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-950/60 via-transparent to-plum-950/15" aria-hidden />
          <span className="absolute left-3 top-3 rounded-full bg-plum-950/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{portal.category}</span>
          <button onClick={() => togglePortalBookmark(portal.id)} aria-pressed={portal.isBookmarked} aria-label={portal.isBookmarked ? `Hapus ${portal.name} dari tersimpan` : `Simpan ${portal.name}`} className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full backdrop-blur transition-colors ${portal.isBookmarked ? "bg-brand text-white" : "bg-plum-950/55 text-white hover:bg-brand"}`}>
            <Bookmark className="h-4 w-4" fill={portal.isBookmarked ? "currentColor" : "none"} />
          </button>
          {portal.pipelineStatus && <span className="absolute bottom-3 left-3 rounded-full bg-plum-950/65 px-2.5 py-1 text-[11px] font-semibold capitalize text-white backdrop-blur">{portal.pipelineStatus}</span>}
        </div>
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-start gap-2">
            <h3 className="min-w-0 flex-1 font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-ink">{portal.name}</h3>
            <button onClick={openPortal} aria-label={`Buka ${portal.name} di tab baru`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><ArrowUpRight className="h-5 w-5" strokeWidth={2.2} /></button>
          </div>
          <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-ink-muted">{portal.strategicNote}</p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5"><VerificationBadge portal={portal} />{isExpired(portal) && <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600">Kedaluwarsa</span>}{portal.kind && <span className="inline-flex items-center rounded-full bg-lavender-50 px-2 py-0.5 text-[11px] font-bold capitalize text-brand-strong">{portal.kind}</span>}<span className="text-[12px] font-medium text-ink-light">{formatChecked(portal.lastCheckedAt)} · {portal.checkCount}x dibuka{portal.discoveredAt ? ` · ditemukan ${portal.discoveredAt}` : " · data awal"}{portal.expiresAt ? ` · tenggat ${portal.expiresAt}` : " · tanpa tenggat"}</span></div>
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button onClick={() => setFlipped(true)} aria-pressed={flipped} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-brand/30 px-3.5 text-xs font-bold text-brand-strong transition-colors hover:bg-lavender-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Buka catatan <ArrowUpRight className="h-3.5 w-3.5" /></button>
            {pipelineButtons.filter((button) => button.id !== portal.pipelineStatus).slice(0, 2).map((button) => <button key={button.label} onClick={() => setPortalPipeline(portal.id, button.id)} className="min-h-10 rounded-full bg-lavender-50 px-3.5 text-xs font-bold text-brand-strong transition-colors hover:bg-lavender-100">{button.label}</button>)}
            {portal.pipelineStatus && <button onClick={() => setPortalPipeline(portal.id, undefined)} className="min-h-10 rounded-full bg-lavender-50 px-3.5 text-xs font-bold text-ink-muted hover:bg-lavender-100">Atur ulang status</button>}
          </div>
        </div>
      </div>

      <div aria-hidden={!flipped} ref={(node) => node?.toggleAttribute("inert", !flipped)} className="backface-hidden rotate-y-180 absolute inset-0 overflow-y-auto rounded-[1.4rem] bg-plum-950 p-5 text-white ring-1 ring-plum-950/15 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-[0.12em] text-lavender-300">Catatan peluang · {portal.category}</p><h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-[-0.02em]">{portal.name}</h3></div>
          <button onClick={() => setFlipped(false)} aria-label="Balik kartu ke depan" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ArrowUpRight className="h-4 w-4 rotate-[-135deg]" /></button>
        </div>
        <div className="mt-4 border-t border-white/15 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-lavender-300">Catatan dan arahanmu</p>
          <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-white/90">{portal.strategicNote || "Tambahkan alasan penyimpanan dan hal yang perlu diperiksa pada sumber ini."}</p>
        </div>
        <div className="mt-4 rounded-xl bg-white/[0.08] p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-lavender-300">Saran langkah berikutnya</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">{getOpportunityGuidance(portal.category)}</p>
        </div>
        {portal.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{portal.tags.map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-lavender-100">{tag}</span>)}</div>}
        <div className="mt-4"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-lavender-300">Status pemeriksaan</p><div className="flex flex-wrap gap-1.5">{([{ id: "belum", label: "Belum diperiksa" }, { id: "diperiksa", label: "Sudah kuperiksa" }, { id: "berisiko", label: "Perlu diwaspadai" }] as const).map((option) => <button key={option.id} onClick={() => setPortalVerification(portal.id, option.id)} aria-pressed={(portal.verification ?? "belum") === option.id} className={`min-h-9 rounded-full px-3 text-[11px] font-semibold transition-colors ${(portal.verification ?? "belum") === option.id ? "bg-white text-plum-950" : "bg-white/10 text-white hover:bg-white/20"}`}>{option.label}</button>)}</div></div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label className="text-[11px] font-bold uppercase tracking-[0.1em] text-lavender-300" htmlFor={`expiry-${portal.id}`}>Tenggat</label>
          <input id={`expiry-${portal.id}`} type="date" value={portal.expiresAt ?? ""} onChange={(event) => setPortalExpiry(portal.id, event.target.value || undefined)} className="min-h-11 rounded-full bg-white/10 px-3 text-[12px] font-semibold text-white outline-none [color-scheme:dark]" />
          <Link to={portal.category === "AI & Remote Tech" ? "/resources?cat=coding-belajar" : portal.category.startsWith("Freelance") ? "/resources?cat=seo-konten" : "/resources"} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white/20">Resource terkait</Link>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
          <button onClick={() => { addChecklistItem("minggu-ini", `Eksplorasi ${portal.name}`, "p1", "Discover"); setTaskAdded(true); }} disabled={taskAdded} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand px-3.5 text-xs font-bold text-white transition-colors hover:bg-brand-soft disabled:opacity-70">{taskAdded ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}{taskAdded ? "Ditambahkan ke checklist" : "Jadikan tugas minggu ini"}</button>
          <a href={portal.url} target="_blank" rel="noopener noreferrer" onClick={() => markPortalChecked(portal.id)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white/20">Buka sumber <ArrowUpRight className="h-3.5 w-3.5" /></a>
          <button onClick={() => setFlipped(false)} className="min-h-10 rounded-full px-3 text-xs font-semibold text-lavender-200 hover:bg-white/10">Kembali</button>
        </div>
      </div>
    </motion.article>
  );
};

export const DiscoverPage: React.FC = () => {
  const { state, addCustomPortal } = useApp();
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState<View>("semua");
  const [category, setCategory] = useState<PortalCategory>("Semua");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("nama");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name: "", url: "", category: "Freelance Lokal" as Exclude<PortalCategory, "Semua">, note: "", tags: "", expiresAt: "", kind: "portal" as "portal" | "program" | "lowongan" });
  const [formError, setFormError] = useState("");

  const portals = state.portals;
  const savedCount = portals.filter((p) => p.isBookmarked && !isExpired(p)).length;
  const categoryCount = new Set(portals.map((p) => p.category)).size;
  const evaluatingCount = portals.filter((p) => p.pipelineStatus === "dievaluasi").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = portals.filter((p) => {
      if (view === "expired") { if (!isExpired(p)) return false; }
      else if (isExpired(p)) return false;
      if (view === "tersimpan" && !p.isBookmarked) return false;
      if (view === "dievaluasi" && p.pipelineStatus !== "dievaluasi") return false;
      if (view === "aktif" && p.pipelineStatus !== "aktif") return false;
      if (view === "arsip" && p.pipelineStatus !== "arsip") return false;
      if (view !== "arsip" && p.pipelineStatus === "arsip" && view === "semua") return false;
      if (category !== "Semua" && p.category !== category) return false;
      if (q && !`${p.name} ${p.category} ${p.tags.join(" ")} ${p.strategicNote}`.toLowerCase().includes(q))
        return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "sering") return b.checkCount - a.checkCount;
      if (sort === "terakhir")
        return (b.lastCheckedAt ?? "").localeCompare(a.lastCheckedAt ?? "");
      return a.name.localeCompare(b.name);
    });
  }, [portals, view, category, query, sort]);

  const submitPortal = () => {
    const name = form.name.trim();
    let url = form.url.trim();
    if (!name) return setFormError("Nama daftar peluang wajib diisi.");
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    try {
      const parsed = new URL(url);
      if (!parsed.hostname.includes(".")) throw new Error("host");
    } catch {
      return setFormError("URL tidak valid. Contoh: https://contoh.com");
    }
    addCustomPortal({
      name,
      url,
      category: form.category,
      strategicNote: form.note.trim() || "Daftar peluang yang ditambahkan secara manual untuk ditinjau.",
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 5),
      isBookmarked: true,
      kind: form.kind,
      expiresAt: form.expiresAt || undefined,
      discoveredAt: new Date().toISOString().slice(0, 10),
    });
    setForm({ name: "", url: "", category: "Freelance Lokal", note: "", tags: "", expiresAt: "", kind: "portal" });
    setFormError("");
    setFormOpen(false);
    setView("tersimpan");
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[1240px] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-8"
    >
      <header className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-plum-900 via-plum-800 to-[#4A2E6E] px-6 py-7 text-white sm:px-8">
        <img
          src="/assets/opportunity-os/hero-creator.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-10 top-1/2 hidden h-[150%] -translate-y-1/2 opacity-35 [mask-image:radial-gradient(closest-side,black,transparent)] md:block"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-lavender-300">
            <Compass className="h-3.5 w-3.5" /> OPPORTUNITIES · PELUANG PILIHAN
          </p>
          <h1 className="mt-2 font-display text-[34px] font-bold leading-[1.05] tracking-tight sm:text-[44px]">
            Peluang Pilihan
          </h1>
          <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-lavender-100/85">
            {dailySummary(portals).added} peluang baru ditambahkan hari ini. Total {dailySummary(portals).active} peluang aktif, {portals.filter((portal) => isExpired(portal)).length} peluang kedaluwarsa.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[12.5px] font-bold">
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{portals.length} daftar peluang</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{savedCount} tersimpan</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{categoryCount} kategori</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{evaluatingCount} sedang dievaluasi</span>
          </div>
        </div>
      </header>

      <DailyChangePanel entries={portals} label="Opportunity" />
      {view === "expired" && <p className="mt-4 rounded-xl border border-black/[0.07] bg-white px-4 py-3 text-[13.5px] font-light text-[#34364A]">Kedaluwarsa. Daftar ini pernah ditampilkan dan kini tersimpan sebagai riwayat.</p>}

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-border-hairline" role="tablist" aria-label="Tampilan peluang">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                role="tab"
                aria-selected={view === v.id}
                onClick={() => setView(v.id)}
                className={`relative rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
                  view === v.id ? "text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {view === v.id && (
                  <motion.span
                    layoutId="discover-view"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{v.label}</span>
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="discover-sort">Urutkan</label>
            <select
              id="discover-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-10 rounded-full border border-border-hairline bg-white px-3 text-[12.5px] font-semibold text-ink focus:border-brand focus:outline-none"
            >
              <option value="nama">Nama A–Z</option>
              <option value="terakhir">Terakhir dibuka</option>
              <option value="sering">Paling sering dibuka</option>
            </select>
            <div className="flex rounded-full bg-white p-1 ring-1 ring-border-hairline" role="group" aria-label="Tata letak">
              <button
                onClick={() => setLayout("grid")}
                aria-pressed={layout === "grid"}
                aria-label="Tampilan grid"
                className={`grid h-8 w-9 place-items-center rounded-full ${layout === "grid" ? "bg-brand text-white" : "text-ink-muted"}`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setLayout("list")}
                aria-pressed={layout === "list"}
                aria-label="Tampilan daftar"
                className={`grid h-8 w-9 place-items-center rounded-full ${layout === "list" ? "bg-brand text-white" : "text-ink-muted"}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-light" />
            <span className="sr-only">Cari daftar peluang</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, kategori, atau tag…"
              className="h-12 w-full rounded-full border border-border-hairline bg-white pl-11 pr-10 text-sm text-ink shadow-card placeholder:text-ink-light focus:border-brand focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Bersihkan pencarian"
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:bg-lavender-50"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <button
            onClick={() => setFormOpen((v) => !v)}
            aria-expanded={formOpen}
            className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-plum-900 px-5 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-95"
          >
            <Plus className="h-4 w-4" /> Tambah daftar peluang
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter kategori">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
                category === cat
                  ? "bg-coral text-plum-950"
                  : "bg-white text-ink-muted ring-1 ring-border-hairline hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.section
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
            aria-label="Tambah daftar peluang peluang sendiri"
          >
            <div className="mt-4 rounded-[1.4rem] bg-white p-5 ring-1 ring-border-hairline sm:p-6">
              <h2 className="font-display text-lg font-bold text-ink">Tambah daftar peluang</h2>
              <p className="mt-1 text-[13px] text-ink-muted">
                Daftar baru tersimpan dan ditampilkan pada carousel Home. Status verifikasi awal
                dari belum diverifikasi.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Nama daftar peluang</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Mis. UserTesting"
                    className="h-11 w-full rounded-xl border border-border-hairline px-3.5 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">URL</span>
                  <input
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                    placeholder="https://…"
                    inputMode="url"
                    className="h-11 w-full rounded-xl border border-border-hairline px-3.5 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Kategori</span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as typeof form.category })}
                    className="h-11 w-full rounded-xl border border-border-hairline bg-white px-3 text-sm focus:border-brand focus:outline-none"
                  >
                    {CATEGORIES.filter((c) => c !== "Semua").map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Tag, pisahkan koma</span>
                  <input
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    placeholder="Remote, USD, Pemula"
                    className="h-11 w-full rounded-xl border border-border-hairline px-3.5 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Jenis</span>
                  <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as typeof form.kind })} className="h-11 w-full rounded-xl border border-border-hairline bg-white px-3 text-sm focus:border-brand focus:outline-none">
                    <option value="portal">Portal</option>
                    <option value="program">Program</option>
                    <option value="lowongan">Lowongan bertenggat</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Tenggat, bila ada di sumber</span>
                  <input type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} className="h-11 w-full rounded-xl border border-border-hairline px-3.5 text-sm focus:border-brand focus:outline-none" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-bold text-ink">Catatan strategis</span>
                  <textarea
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    rows={2}
                    placeholder="Alasan daftar peluang ini perlu ditinjau"
                    className="w-full rounded-xl border border-border-hairline px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
              </div>
              {formError && <p className="mt-3 text-[13px] font-bold text-red-600" role="alert">{formError}</p>}
              <div className="mt-4 flex gap-2">
                <button onClick={submitPortal} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-pop transition-transform hover:scale-[1.02] active:scale-95">
                  Simpan daftar peluang
                </button>
                <button onClick={() => setFormOpen(false)} className="rounded-full px-5 py-2.5 text-sm font-bold text-ink-muted hover:bg-lavender-50">
                  Batal
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <p className="mt-6 text-[13px] font-semibold text-ink-muted" aria-live="polite">
        Menampilkan {filtered.length} dari {portals.length} daftar peluang
        {category !== "Semua" ? ` · ${category}` : ""}
        {query ? ` · “${query}”` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4 overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-border-hairline">
          <div className="relative h-44">
            <OpportunityScene category="Freelance Lokal" className="absolute inset-0 h-full w-full" />
            <img
              src="/assets/opportunity-os/creative-assets.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" aria-hidden />
          </div>
          <div className="px-6 pb-8 pt-2 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-brand" aria-hidden />
            <h2 className="mt-2 font-display text-xl font-bold text-ink">
              {view === "expired" ? "Belum ada daftar kedaluwarsa" : view === "tersimpan" ? "Belum ada peluang tersimpan pada filter ini" : "Tidak ada daftar yang sesuai"}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
              Periksa kembali kata pencarian atau kategori, atau tambahkan daftar peluang baru.
              Sebelum menindaklanjuti peluang baru, periksa biaya awal, metode pembayaran, dan ketersediaan layanan untuk Indonesia.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => { setQuery(""); setCategory("Semua"); setView("semua"); }}
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-pop"
              >
                Tampilkan semua daftar
              </button>
              <button
                onClick={() => setFormOpen(true)}
                className="rounded-full border border-border-strong px-5 py-2.5 text-sm font-bold text-ink"
              >
                Tambah daftar peluang
              </button>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          layout={!reduceMotion}
          className={layout === "grid" ? "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "mt-4 flex flex-col gap-3"}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((portal) => (
              <PortalCard key={portal.id} portal={portal} layout={layout} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <p className="mt-8 rounded-2xl bg-lavender-50 px-5 py-4 text-[12.5px] leading-relaxed text-ink-muted ring-1 ring-border-subtle">
        Status verifikasi pada halaman ini merupakan catatan penilaian pribadi, bukan label resmi dari platform.
        Daftar yang belum diperiksa tetap ditandai belum diverifikasi. Hindari skema yang meminta
        biaya pendaftaran atau menjanjikan penghasilan pasti.
      </p>
    </motion.div>
  );
};
