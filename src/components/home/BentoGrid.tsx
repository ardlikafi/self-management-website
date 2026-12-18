import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Camera,
  Check,
  ChevronDown,
  ClipboardList,
  Code2,
  Coins,
  Crosshair,
  FlaskConical,
  FolderKanban,
  LayoutGrid,
  Layers,
  Leaf,
  Lightbulb,
  NotebookPen,
  Pencil,
  Plus,
  Radar,
  Rocket,
  Send,
  ShoppingBag,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { CaptureKind } from "../../types";
import { MountainArt } from "./artwork";

/* ---------- shared ---------- */

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const Card: React.FC<{
  index: number;
  className?: string;
  id?: string;
  children: React.ReactNode;
}> = ({ index, className = "", id, children }) => (
  <motion.section
    id={id}
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-40px" }}
    whileHover={{ y: -3 }}
    transition={{ duration: 0.22 }}
    className={`scroll-mt-24 rounded-[1.4rem] border border-border-hairline bg-white p-5 shadow-card ${className}`}
  >
    {children}
  </motion.section>
);

const CardHead: React.FC<{
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}> = ({ icon, iconClass, title, subtitle, action }) => (
  <div className="mb-4 flex items-start justify-between gap-3">
    <div className="flex min-w-0 items-center gap-3">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${iconClass}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-[18px] font-extrabold leading-tight text-plum-900">
          {title}
        </h3>
        <p className="text-[12px] leading-snug text-ink-muted">{subtitle}</p>
      </div>
    </div>
    {action}
  </div>
);

const ViewLink: React.FC<{ to: string; label?: string }> = ({ to, label = "Lihat" }) => (
  <Link
    to={to}
    className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[12.5px] font-bold text-brand transition-colors hover:bg-lavender-50"
  >
    {label}
    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
  </Link>
);

const ProgressBar: React.FC<{ value: number; tone?: string }> = ({ value, tone = "bg-brand" }) => (
  <div
    className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-lavender-100"
    role="progressbar"
    aria-valuenow={Math.round(value)}
    aria-valuemin={0}
    aria-valuemax={100}
  >
    <motion.div
      className={`h-full rounded-full ${tone}`}
      initial={false}
      animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      transition={{ type: "spring", stiffness: 140, damping: 24 }}
    />
  </div>
);

const Expandable: React.FC<{ open: boolean; children: React.ReactNode }> = ({ open, children }) => (
  <AnimatePresence initial={false}>
    {open && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

/* ---------- Today Focus ---------- */

const TodayFocus: React.FC<{ index: number }> = ({ index }) => {
  const { state, toggleChecklistItem } = useApp();
  const [showFocus, setShowFocus] = useState(false);
  const week = state.roadmaps["minggu-ini"];
  const done = week.checklist.filter((c) => c.completed).length;
  const pct = week.checklist.length ? (done / week.checklist.length) * 100 : 0;
  const R = 40;
  const CIRC = 2 * Math.PI * R;

  return (
    <Card index={index} id="today-focus">
      <CardHead
        icon={<Crosshair className="h-5 w-5" strokeWidth={2} />}
        iconClass="bg-lavender-100 text-brand"
        title="Today Focus"
        subtitle={`${week.checklist.length} prioritas utama minggu ini.`}
        action={<ViewLink to="/roadmap" label="" />}
      />
      <div className="flex items-start gap-4">
        <ul className="min-w-0 flex-1 space-y-1">
          {week.checklist.slice(0, 4).map((item) => (
            <li key={item.id}>
              <button
                onClick={() => toggleChecklistItem("minggu-ini", item.id)}
                aria-pressed={item.completed}
                className="group flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-lavender-50"
              >
                <motion.span
                  animate={{ scale: item.completed ? [1, 1.25, 1] : 1 }}
                  transition={{ duration: 0.28 }}
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                    item.completed
                      ? "border-mint bg-mint text-white"
                      : "border-lavender-300 bg-white text-transparent group-hover:border-brand"
                  }`}
                >
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </motion.span>
                <span
                  className={`line-clamp-2 text-[13.5px] font-medium leading-snug ${
                    item.completed ? "text-ink-light line-through" : "text-ink"
                  }`}
                >
                  {item.text}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="relative shrink-0 pt-1" aria-label={`Progres minggu ini ${Math.round(pct)} persen`}>
          <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
            <circle cx="48" cy="48" r={R} fill="none" stroke="#EDE4FD" strokeWidth="10" />
            <motion.circle
              cx="48"
              cy="48"
              r={R}
              fill="none"
              stroke="#874BEC"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              initial={false}
              animate={{ strokeDashoffset: CIRC - (CIRC * pct) / 100 }}
              transition={{ type: "spring", stiffness: 90, damping: 20 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="font-display text-[20px] font-extrabold leading-none text-plum-900">
                {Math.round(pct)}%
              </div>
              <div className="mt-0.5 text-[9.5px] font-semibold text-ink-muted">Minggu Ini</div>
            </div>
          </div>
          <span aria-hidden className="absolute -left-2 -top-1 text-coral-strong">
            <Zap className="h-4 w-4 fill-coral" strokeWidth={1.5} />
          </span>
        </div>
      </div>
      <button
        onClick={() => setShowFocus((v) => !v)}
        aria-expanded={showFocus}
        className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-brand hover:underline"
      >
        Fokus minggu ini
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showFocus ? "rotate-180" : ""}`} strokeWidth={2.5} />
      </button>
      <Expandable open={showFocus}>
        <p className="mt-2 rounded-xl bg-lavender-50 p-3 text-[12.5px] leading-relaxed text-ink-muted">
          {week.focusStatement}
        </p>
      </Expandable>
    </Card>
  );
};

/* ---------- Quick Capture ---------- */

const CAPTURE_KINDS: { kind: CaptureKind; label: string; icon: React.ElementType; active: string }[] = [
  { kind: "tugas", label: "Tugas", icon: ClipboardList, active: "bg-lavender-100 text-brand-strong border-lavender-300" },
  { kind: "ide", label: "Ide", icon: Lightbulb, active: "bg-[#EDE4FD] text-[#4C1D95] border-[#C5ACF9]" },
  { kind: "peluang", label: "Peluang", icon: Rocket, active: "bg-coral-pale text-[#6D28D9] border-coral-soft" },
  { kind: "refleksi", label: "Catatan", icon: NotebookPen, active: "bg-mint-pale text-mint border-mint-soft" },
];

const QuickCapture: React.FC<{ index: number }> = ({ index }) => {
  const { state, addCapture, deleteCapture, addChecklistItem } = useApp();
  const [kind, setKind] = useState<CaptureKind>("ide");
  const [text, setText] = useState("");
  const [savedTick, setSavedTick] = useState(false);
  const captures = state.captures ?? [];

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addCapture(kind, trimmed);
    if (kind === "tugas") addChecklistItem("minggu-ini", trimmed, "p1", "Quick Capture");
    setText("");
    setSavedTick(true);
    window.setTimeout(() => setSavedTick(false), 2200);
  };

  return (
    <Card index={index} id="quick-capture">
      <CardHead
        icon={<Zap className="h-5 w-5 fill-coral text-coral-strong" strokeWidth={1.8} />}
        iconClass="bg-coral-pale text-coral-strong"
        title="Quick Capture"
        subtitle="Tulis cepat ide, tugas, peluang, atau apa pun yang sedang ada di pikiranmu."
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex items-center gap-2 rounded-full border border-border-hairline bg-lavender-50/60 p-1.5 pl-4 transition-colors focus-within:border-brand"
      >
        <label className="sr-only" htmlFor="quick-capture-input">
          Tulis tangkapan cepat
        </label>
        <input
          id="quick-capture-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='Coba tulis: "ide konten, lowongan, riset, ..."'
          className="min-w-0 flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-ink-light focus:outline-none"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Simpan tangkapan"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white shadow-pop transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:shadow-none"
        >
          {savedTick ? (
            <Check className="h-4.5 w-4.5 h-[18px] w-[18px]" strokeWidth={3} />
          ) : (
            <Send className="h-4 w-4 -translate-x-px translate-y-px" strokeWidth={2.2} />
          )}
        </button>
      </form>

      <div className="mt-3.5 flex flex-wrap gap-2" role="group" aria-label="Jenis tangkapan">
        {CAPTURE_KINDS.map((k) => (
          <button
            key={k.kind}
            onClick={() => setKind(k.kind)}
            aria-pressed={kind === k.kind}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-bold transition-colors ${
              kind === k.kind
                ? k.active
                : "border-border-hairline bg-white text-ink-muted hover:border-lavender-300 hover:text-ink"
            }`}
          >
            <k.icon className="h-3.5 w-3.5" strokeWidth={2.2} />
            {k.label}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-3 min-h-[20px]">
        {savedTick && (
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-mint">
            <Check className="h-3.5 w-3.5" strokeWidth={3} /> Tersimpan ke Inbox.
          </p>
        )}
      </div>

      {captures.length > 0 ? (
        <ul className="space-y-1.5">
          {captures.slice(0, 2).map((capture) => (
            <li
              key={capture.id}
              className="group flex items-center gap-2 rounded-xl bg-lavender-50 px-3 py-2 text-[12.5px] text-ink"
            >
              <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-brand">
                {CAPTURE_KINDS.find((k) => k.kind === capture.kind)?.label ?? capture.kind}
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{capture.text}</span>
              <button
                onClick={() => deleteCapture(capture.id)}
                aria-label={`Hapus tangkapan: ${capture.text}`}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-light transition-colors hover:bg-white hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[12.5px] text-ink-light">Inbox masih kosong. Tangkapan pertamamu muncul di sini.</p>
      )}
    </Card>
  );
};

/* ---------- Opportunity Radar ---------- */

const OpportunityRadar: React.FC<{ index: number }> = ({ index }) => {
  const { state } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);

  const countPortals = (cats: string[]) =>
    state.portals.filter((p) => cats.includes(p.category)).length;
  const savedPortals = (cats: string[]) =>
    state.portals.filter((p) => cats.includes(p.category) && p.isBookmarked).length;
  const countTracks = (cats: string[]) =>
    state.careerTracks.filter((t) => cats.includes(t.category)).length;

  const tiles = [
    {
      label: "Karier",
      icon: Briefcase,
      tile: "bg-lavender-100 text-brand",
      meta: `${savedPortals(["Mainstream Indo", "Corporate Jatim & ATS"])}/${countPortals(["Mainstream Indo", "Corporate Jatim & ATS"])} portal tersimpan`,
      to: "/discover",
    },
    {
      label: "Freelance",
      icon: Code2,
      tile: "bg-[#E3ECFF] text-[#3157C9]",
      meta: `${savedPortals(["Freelance Lokal", "Freelance Global"])}/${countPortals(["Freelance Lokal", "Freelance Global"])} portal tersimpan`,
      to: "/discover",
    },
    {
      label: "Affiliate",
      icon: ShoppingBag,
      tile: "bg-coral-pale text-coral-strong",
      meta: `${countTracks(["Quick Cash"])} jalur eksplorasi`,
      to: "/karir",
    },
    {
      label: "Microstock",
      icon: Camera,
      tile: "bg-lavender-100 text-brand",
      meta: `${countTracks(["High-Value Freelance"])} jalur eksplorasi`,
      to: "/karir",
    },
    {
      label: "Survei & Riset",
      icon: ClipboardList,
      tile: "bg-mint-pale text-mint",
      meta: `${countTracks(["AI & Data"])} jalur eksplorasi`,
      to: "/karir",
    },
    {
      label: "Lainnya",
      icon: LayoutGrid,
      tile: "bg-[#F3E2FB] text-[#86198F]",
      meta: `${state.portals.length} portal total`,
      to: "/discover",
    },
  ];

  return (
    <Card index={index}>
      <CardHead
        icon={<Radar className="h-5 w-5" strokeWidth={2} />}
        iconClass="bg-lavender-100 text-brand"
        title="Opportunity Radar"
        subtitle="Temukan peluang baru dari berbagai sumber."
        action={<ViewLink to="/discover" />}
      />
      <div className="grid grid-cols-3 gap-2.5">
        {tiles.map((tile) => (
          <button
            key={tile.label}
            onClick={() => {
              setSelected(tile.label);
              navigate(tile.to);
            }}
            aria-pressed={selected === tile.label}
            className={`flex min-h-[92px] flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 text-center transition-all hover:-translate-y-0.5 ${
              tile.tile.split(" ")[0]
            } ${selected === tile.label ? "ring-2 ring-brand ring-offset-1" : ""}`}
          >
            <tile.icon className={`h-6 w-6 ${tile.tile.split(" ")[1]}`} strokeWidth={1.9} />
            <span className="text-[12.5px] font-bold leading-tight text-plum-900">{tile.label}</span>
            <span className="text-[10px] font-medium leading-tight text-ink-muted">{tile.meta}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-[11.5px] leading-relaxed text-ink-light">
        Kanal di radar adalah daftar sumber untuk dieksplorasi, belum terverifikasi sebagai lowongan aktif.
      </p>
    </Card>
  );
};

/* ---------- Income Experiments ---------- */

const IncomeExperiments: React.FC<{ index: number }> = ({ index }) => {
  const { state } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const tracks = useMemo(
    () =>
      state.careerTracks
        .filter((t) => ["Quick Cash", "High-Value Freelance", "AI & Data"].includes(t.category))
        .slice(0, 3),
    [state.careerTracks]
  );
  const icons = [ShoppingBag, Camera, Code2];
  const tones = ["bg-coral-pale text-coral-strong", "bg-lavender-100 text-brand", "bg-mint-pale text-mint"];

  return (
    <Card index={index}>
      <CardHead
        icon={<Coins className="h-5 w-5" strokeWidth={2} />}
        iconClass="bg-coral-pale text-coral-strong"
        title="Income Experiments"
        subtitle="Pantau eksperimen income dan hasilnya."
        action={<ViewLink to="/income" />}
      />
      <img
        src="/assets/opportunity-os/income-experiments.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="mb-1 h-28 w-full rounded-2xl object-cover object-[50%_32%] ring-1 ring-lavender-100"
      />
      <ul className="divide-y divide-border-subtle">
        {tracks.map((track, i) => {
          const Icon = icons[i % icons.length];
          const open = openId === track.id;
          return (
            <li key={track.id}>
              <button
                onClick={() => setOpenId(open ? null : track.id)}
                aria-expanded={open}
                className="flex w-full items-center gap-3 py-3 text-left"
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tones[i % tones.length]}`}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold text-ink">{track.title}</span>
                  <span className="block truncate text-[11.5px] text-ink-muted">{track.category}</span>
                </span>
                <span className="shrink-0 rounded-full bg-mint-pale px-2.5 py-1 text-[11px] font-extrabold text-mint">
                  {track.matchScore}% cocok
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-light transition-transform ${open ? "rotate-180" : ""}`}
                  strokeWidth={2.5}
                />
              </button>
              <Expandable open={open}>
                <div className="pb-3 pl-[52px] pr-1 text-[12.5px] leading-relaxed text-ink-muted">
                  <p className="line-clamp-3">{track.frontSummary}</p>
                  {track.entryTactics[0] && (
                    <p className="mt-1.5">
                      <span className="font-bold text-ink">Langkah awal:</span> {track.entryTactics[0]}
                    </p>
                  )}
                </div>
              </Expandable>
            </li>
          );
        })}
      </ul>
      <Link
        to="/income"
        className="mt-2 flex items-center gap-3 rounded-2xl bg-lavender-50 px-4 py-3 transition-colors hover:bg-lavender-100"
      >
        <FlaskConical className="h-5 w-5 shrink-0 text-brand" strokeWidth={2} />
        <span className="min-w-0 flex-1">
          <span className="block text-[13.5px] font-bold text-plum-900">Eksperimen Aktif</span>
          <span className="block text-[11.5px] text-ink-muted">
            {tracks.length} jalur sedang dieksplorasi · hasil tercatat menyusul
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} />
      </Link>
      <p className="mt-3 text-[11.5px] leading-relaxed text-ink-light">
        Ini jalur eksplorasi dari datamu, bukan lowongan aktif dan bukan janji penghasilan.
      </p>
    </Card>
  );
};

/* ---------- Projects ---------- */

const Projects: React.FC<{ index: number }> = ({ index }) => {
  const { state, updateTaProgress, updateFreelanceProgress } = useApp();
  const [editingKey, setEditingKey] = useState<"academic" | "freelance" | null>(null);
  const [draftProgress, setDraftProgress] = useState(0);
  const { academic, freelance } = state.activeOps;
  const month = state.roadmaps["bulan-depan"];
  const monthDone = month.checklist.filter((c) => c.completed).length;

  const rows = [
    {
      key: "academic" as const,
      index: "01",
      title: "Tugas Akhir & Publikasi",
      sub: `${academic.sintaStatus} · ${academic.targetJournalName}`,
      pct: academic.taProgress,
      count: `${Math.round(academic.taProgress)}%`,
    },
    {
      key: "freelance" as const,
      index: "02",
      title: freelance.projectName,
      sub: freelance.nextMilestone,
      pct: freelance.progress,
      count: `${Math.round(freelance.progress)}%`,
    },
    {
      key: "monthly" as const,
      index: "03",
      title: month.title,
      sub: `${monthDone} dari ${month.checklist.length} target bulan depan selesai`,
      pct: 0,
      count: `${monthDone}/${month.checklist.length}`,
    },
  ];

  const beginEdit = (key: "academic" | "freelance", progress: number) => {
    setEditingKey(key);
    setDraftProgress(Math.round(progress));
  };

  const saveProgress = () => {
    if (editingKey === "academic") updateTaProgress(draftProgress);
    if (editingKey === "freelance") updateFreelanceProgress(draftProgress);
    setEditingKey(null);
  };

  return (
    <Card index={index}>
      <CardHead
        icon={<Layers className="h-5 w-5" strokeWidth={2} />}
        iconClass="bg-lavender-100 text-brand"
        title="Proyek"
        subtitle="Kelola progres, tenggat, dan langkah berikutnya di satu tempat."
        action={<ViewLink to="/projects" />}
      />
      <ul className="divide-y divide-border-subtle">
        {rows.map((row) => (
          <li key={row.key} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-7 shrink-0 font-mono text-[11px] font-bold tracking-tight text-brand" aria-hidden="true">
                {row.index}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="line-clamp-1 text-[14px] font-bold leading-snug text-plum-900">{row.title}</p>
                    <p className="mt-1 line-clamp-1 text-[12px] leading-snug text-ink-muted">{row.sub}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-display text-[16px] font-extrabold leading-none tabular-nums text-plum-900">
                      {row.count}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-light">
                      {row.key === "monthly" ? "Target" : "Progres"}
                    </span>
                  </div>
                </div>
                {row.key !== "monthly" && (
                  <button
                    type="button"
                    onClick={() => editingKey === row.key ? setEditingKey(null) : beginEdit(row.key, row.pct)}
                    aria-expanded={editingKey === row.key}
                    aria-controls={`home-project-editor-${row.key}`}
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-md text-[12px] font-bold text-brand transition-colors hover:text-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={2.2} />
                    {editingKey === row.key ? "Tutup edit" : "Ubah progres"}
                  </button>
                )}
              </div>
            </div>
            <AnimatePresence initial={false}>
              {editingKey === row.key && (
                <motion.div
                  id={`home-project-editor-${row.key}`}
                  initial={{ height: 0, opacity: 0, y: -4 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="overflow-hidden"
                >
                  <div className="ml-10 mt-2 rounded-lg border border-lavender-200 bg-lavender-50/70 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={`home-project-progress-${row.key}`} className="text-[12px] font-semibold text-ink-muted">
                        Atur progres
                      </label>
                      <span className="font-display text-[15px] font-extrabold tabular-nums text-plum-900">{draftProgress}%</span>
                    </div>
                    <input
                      id={`home-project-progress-${row.key}`}
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={draftProgress}
                      onChange={(event) => setDraftProgress(Number(event.target.value))}
                      className="mt-1.5 h-11 w-full cursor-pointer accent-brand"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingKey(null)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-[12px] font-semibold text-ink-muted hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <X className="h-3.5 w-3.5" /> Batal
                      </button>
                      <button
                        type="button"
                        onClick={saveProgress}
                        className="inline-flex min-h-11 items-center gap-1 rounded-md bg-plum-900 px-3 text-[12px] font-bold text-white transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.8} /> Simpan
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <Link
        to="/projects"
        className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand hover:underline"
      >
        <FolderKanban className="h-4 w-4" strokeWidth={2.2} />
        Lihat semua proyek
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
      </Link>
    </Card>
  );
};

/* ---------- Vision & Reflection ---------- */

const VisionReflection: React.FC<{ index: number }> = ({ index }) => {
  const { state, addCapture } = useApp();
  const [reflection, setReflection] = useState("");
  const [saved, setSaved] = useState(false);
  const vision = state.roadmaps["visi-karir"];
  const month = state.roadmaps["bulan-depan"];
  const monthDone = month.checklist.filter((c) => c.completed).length;
  const monthPct = month.checklist.length ? (monthDone / month.checklist.length) * 100 : 0;

  const submit = () => {
    if (!reflection.trim()) return;
    addCapture("refleksi", reflection.trim());
    setReflection("");
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <Card index={index}>
      <CardHead
        icon={<Leaf className="h-5 w-5" strokeWidth={2} />}
        iconClass="bg-mint-pale text-mint"
        title="Vision & Reflection"
        subtitle="Tujuan besar, progres, dan refleksi perjalanan."
        action={<ViewLink to="/roadmap" />}
      />
      <div className="relative overflow-hidden rounded-2xl">
        <MountainArt className="h-[118px] w-full" />
        <p className="absolute left-4 top-1/2 max-w-[62%] -translate-y-1/2 font-display text-[19px] font-extrabold italic leading-tight text-plum-900">
          Build a life I&rsquo;m truly excited about.
        </p>
      </div>
      <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-ink-muted">
        {vision.focusStatement}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lavender-100 text-brand">
          <Crosshair className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-ink">Target Bulan Ini</p>
          <p className="truncate text-[11.5px] text-ink-muted">{month.title}</p>
          <div className="mt-1.5">
            <ProgressBar value={monthPct} />
          </div>
        </div>
        <span className="shrink-0 font-display text-[14px] font-extrabold text-plum-900">
          {monthDone} / {month.checklist.length}
        </span>
      </div>
      <form
        className="mt-4 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label className="sr-only" htmlFor="reflection-input">
          Refleksi mingguan
        </label>
        <input
          id="reflection-input"
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Refleksi minggu ini..."
          className="min-h-11 min-w-0 flex-1 rounded-full border border-border-hairline bg-lavender-50/60 px-4 text-[13px] text-ink placeholder:text-ink-light focus:border-brand focus:outline-none"
        />
        <button
          type="submit"
          disabled={!reflection.trim()}
          className="min-h-11 shrink-0 rounded-full bg-plum-900 px-4 text-[13px] font-bold text-white transition-opacity disabled:opacity-40"
        >
          {saved ? "Tersimpan" : "Simpan"}
        </button>
      </form>
    </Card>
  );
};

/* ---------- grid ---------- */

export const BentoGrid: React.FC = () => (
  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
    <TodayFocus index={0} />
    <QuickCapture index={1} />
    <OpportunityRadar index={2} />
    <IncomeExperiments index={3} />
    <Projects index={4} />
    <VisionReflection index={5} />
  </div>
);
