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

const CATEGORY_ART: Record<string, { src: string; position: string }> = {
  "Mainstream Indo": { src: "/assets/opportunity-os/career-growth.webp", position: "50% 38%" },
  "Corporate Jatim & ATS": { src: "/assets/opportunity-os/career-growth.webp", position: "62% 30%" },
  "Freelance Lokal": { src: "/assets/opportunity-os/creative-assets.webp", position: "42% 34%" },
  "Freelance Global": { src: "/assets/opportunity-os/creative-assets.webp", position: "58% 28%" },
  "AI & Remote Tech": { src: "/assets/opportunity-os/creative-assets.webp", position: "50% 22%" },
  Web3: { src: "/assets/opportunity-os/income-experiments.webp", position: "56% 30%" },
  "Underground & Komunitas": { src: "/assets/opportunity-os/income-experiments.webp", position: "44% 36%" },
};

type View = "semua" | "tersimpan" | "dievaluasi" | "aktif" | "arsip";
type Sort = "nama" | "terakhir" | "sering";

const VIEWS: { id: View; label: string }[] = [
  { id: "semua", label: "Discover" },
  { id: "tersimpan", label: "Tersimpan" },
  { id: "dievaluasi", label: "Dievaluasi" },
  { id: "aktif", label: "Aktif" },
  { id: "arsip", label: "Arsip" },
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
  const { togglePortalBookmark, markPortalChecked, setPortalPipeline, setPortalVerification, addChecklistItem } =
    useApp();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [taskAdded, setTaskAdded] = useState(false);
  const theme = getCategoryTheme(portal.category);
  const art = CATEGORY_ART[portal.category];

  const openPortal = () => {
    markPortalChecked(portal.id);
    window.open(portal.url, "_blank", "noopener,noreferrer");
  };

  const pipelineButtons: { id: PortalPipelineStatus | undefined; label: string }[] = [
    { id: "dievaluasi", label: "Evaluasi" },
    { id: "aktif", label: "Jadikan aktif" },
    { id: "arsip", label: "Arsipkan" },
  ];

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className={`group overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-border-hairline ${
        layout === "list" ? "flex" : ""
      }`}
      style={{ boxShadow: `0 18px 38px -20px ${theme.glow}, 0 8px 22px -14px rgba(29,15,51,0.35)` }}
      aria-label={`Kanal peluang: ${portal.name}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-plum-950 ${
          layout === "list" ? "w-32 sm:w-44" : "aspect-[16/9]"
        }`}
      >
        <OpportunityScene category={portal.category} className="absolute inset-0 h-full w-full" />
        {art && (
          <img
            src={art.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ objectPosition: art.position }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-plum-950/55 via-transparent to-plum-950/10" aria-hidden />
        <span className="absolute left-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
          {portal.category}
        </span>
        <button
          onClick={() => togglePortalBookmark(portal.id)}
          aria-pressed={portal.isBookmarked}
          aria-label={portal.isBookmarked ? `Hapus ${portal.name} dari tersimpan` : `Simpan ${portal.name}`}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition-colors ${
            portal.isBookmarked ? "bg-brand text-white" : "bg-white/25 text-white hover:bg-white/40"
          }`}
        >
          <Bookmark className="h-4 w-4" fill={portal.isBookmarked ? "currentColor" : "none"} />
        </button>
        {portal.pipelineStatus && (
          <span className="absolute bottom-3 left-3 rounded-full bg-plum-950/60 px-2.5 py-1 text-[11px] font-bold capitalize text-white backdrop-blur-md">
            {portal.pipelineStatus}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex items-start gap-2">
          <h3 className="min-w-0 flex-1 font-display text-[19px] font-extrabold leading-snug text-ink">
            {portal.name}
          </h3>
          <button
            onClick={openPortal}
            aria-label={`Buka ${portal.name} di tab baru`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-[#A855F7] text-white shadow-pop transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-ink-muted">{portal.strategicNote}</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <VerificationBadge portal={portal} />
          <span className="text-[11.5px] font-medium text-ink-light">
            {formatChecked(portal.lastCheckedAt)} · {portal.checkCount}x dibuka
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 rounded-full border border-border-strong px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Detail
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          {pipelineButtons
            .filter((b) => b.id !== portal.pipelineStatus)
            .slice(0, 2)
            .map((b) => (
              <button
                key={b.label}
                onClick={() => setPortalPipeline(portal.id, b.id)}
                className="rounded-full bg-lavender-50 px-3.5 py-2 text-xs font-bold text-brand-strong transition-colors hover:bg-lavender-100"
              >
                {b.label}
              </button>
            ))}
          {portal.pipelineStatus && (
            <button
              onClick={() => setPortalPipeline(portal.id, undefined)}
              className="rounded-full bg-lavender-50 px-3.5 py-2 text-xs font-bold text-ink-muted transition-colors hover:bg-lavender-100"
            >
              Kembalikan
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 border-t border-border-subtle pt-4 text-[13px] leading-relaxed text-ink-muted">
                <p>{portal.strategicNote}</p>
                <div className="flex flex-wrap gap-1.5">
                  {portal.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-lavender-100 px-2.5 py-1 text-[11px] font-semibold text-brand-strong">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="break-all text-[12px]">
                  Sumber:{" "}
                  <a href={portal.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-2 hover:underline">
                    {portal.url}
                  </a>
                </p>
                <div>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-light">
                    Penilaianmu sendiri
                  </p>
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Status verifikasi ${portal.name}`}>
                    {(
                      [
                        { id: "belum", label: "Belum diverifikasi" },
                        { id: "diperiksa", label: "Sudah kuperiksa" },
                        { id: "berisiko", label: "Berisiko" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setPortalVerification(portal.id, opt.id)}
                        aria-pressed={(portal.verification ?? "belum") === opt.id}
                        className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors ${
                          (portal.verification ?? "belum") === opt.id
                            ? "bg-plum-900 text-white"
                            : "bg-lavender-50 text-ink-muted hover:bg-lavender-100"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => {
                    addChecklistItem("minggu-ini", `Eksplorasi ${portal.name}`, "p1", "Discover");
                    setTaskAdded(true);
                  }}
                  disabled={taskAdded}
                  className="inline-flex items-center gap-1.5 rounded-full bg-coral-pale px-3.5 py-2 text-xs font-bold text-coral-strong transition-opacity disabled:opacity-70"
                >
                  {taskAdded ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {taskAdded ? "Masuk checklist minggu ini" : "Jadikan tugas minggu ini"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
  const [form, setForm] = useState({ name: "", url: "", category: "Freelance Lokal" as Exclude<PortalCategory, "Semua">, note: "", tags: "" });
  const [formError, setFormError] = useState("");

  const portals = state.portals;
  const savedCount = portals.filter((p) => p.isBookmarked).length;
  const categoryCount = new Set(portals.map((p) => p.category)).size;
  const evaluatingCount = portals.filter((p) => p.pipelineStatus === "dievaluasi").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = portals.filter((p) => {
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
    if (!name) return setFormError("Nama kanal wajib diisi.");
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
      strategicNote: form.note.trim() || "Kanal yang kutambahkan sendiri untuk dieksplorasi.",
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 5),
      isBookmarked: true,
    });
    setForm({ name: "", url: "", category: "Freelance Lokal", note: "", tags: "" });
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
            <Compass className="h-3.5 w-3.5" /> Discover · Opportunities
          </p>
          <h1 className="mt-2 font-display text-[34px] font-extrabold leading-[1.05] tracking-tight sm:text-[44px]">
            Find your next <span className="italic text-coral-soft">possibility</span>
          </h1>
          <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-lavender-100/85">
            Kanal sumber yang kamu kurasi sendiri untuk karier, freelance, affiliate, microstock, dan
            riset berbayar. Ini daftar sumber untuk dieksplorasi, bukan lowongan aktif dan bukan janji
            penghasilan.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[12.5px] font-bold">
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{portals.length} kanal tercatat</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{savedCount} tersimpan</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{categoryCount} kategori</span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{evaluatingCount} sedang dievaluasi</span>
          </div>
        </div>
      </header>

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
            <span className="sr-only">Cari kanal peluang</span>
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
            <Plus className="h-4 w-4" /> Tambah kanal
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
            aria-label="Tambah kanal peluang sendiri"
          >
            <div className="mt-4 rounded-[1.4rem] bg-white p-5 ring-1 ring-border-hairline sm:p-6">
              <h2 className="font-display text-lg font-extrabold text-ink">Tambah kanal sendiri</h2>
              <p className="mt-1 text-[13px] text-ink-muted">
                Kanal baru langsung tersimpan dan muncul juga di carousel Home. Status verifikasinya mulai
                dari belum diverifikasi.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-ink">Nama kanal</span>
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
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-bold text-ink">Catatan strategis</span>
                  <textarea
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    rows={2}
                    placeholder="Kenapa kanal ini layak dieksplorasi?"
                    className="w-full rounded-xl border border-border-hairline px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
              </div>
              {formError && <p className="mt-3 text-[13px] font-bold text-red-600" role="alert">{formError}</p>}
              <div className="mt-4 flex gap-2">
                <button onClick={submitPortal} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-pop transition-transform hover:scale-[1.02] active:scale-95">
                  Simpan kanal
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
        Menampilkan {filtered.length} dari {portals.length} kanal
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
            <h2 className="mt-2 font-display text-xl font-extrabold text-ink">
              {view === "tersimpan" ? "Belum ada peluang tersimpan di filter ini" : "Tidak ada kanal yang cocok"}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
              Coba longgarkan pencarian atau kategori, atau tambahkan kanal yang kamu temukan sendiri.
              Sebelum mengejar kanal baru, periksa dulu: ada biaya di muka, metode pembayaran jelas, dan
              syarat negara mencakup Indonesia.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => { setQuery(""); setCategory("Semua"); setView("semua"); }}
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-pop"
              >
                Tampilkan semua kanal
              </button>
              <button
                onClick={() => setFormOpen(true)}
                className="rounded-full border border-border-strong px-5 py-2.5 text-sm font-bold text-ink"
              >
                Tambah kanal sendiri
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
        Status verifikasi di halaman ini adalah penilaianmu sendiri, bukan label resmi dari platform.
        Kanal yang belum kamu periksa tetap ditandai belum diverifikasi. Waspadai skema yang meminta
        biaya pendaftaran atau menjanjikan penghasilan pasti.
      </p>
    </motion.div>
  );
};
