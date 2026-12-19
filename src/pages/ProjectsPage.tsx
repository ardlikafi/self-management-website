import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  CalendarClock,
  ChevronDown,
  Columns3,
  GripVertical,
  Layers,
  LayoutGrid,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import type { ProjectArtwork, ProjectItem, ProjectStatus, SintaStatus } from "../types";

/* Bold Expressive Utility (guardrails VIOLET-27): plum/violet anchor,
   neutral surfaces, selective coral, project-specific visuals. */

const STATUS_META: Record<ProjectStatus, { label: string; chip: string }> = {
  ide: { label: "Ide", chip: "bg-lavender-100 text-plum-900" },
  direncanakan: { label: "Direncanakan", chip: "bg-[#EDE4FD] text-[#5B21B6]" },
  berjalan: { label: "Berjalan", chip: "bg-[#D7F2E6] text-[#0B6B4F]" },
  ditunda: { label: "Ditunda", chip: "bg-[#EDE4FD] text-[#4C1D95]" },
  selesai: { label: "Selesai", chip: "bg-[#24143B] text-white" },
  arsip: { label: "Arsip", chip: "bg-[#ECEAF1] text-[#4B4459]" },
};

const FILTERS: { id: ProjectStatus | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "berjalan", label: "Berjalan" },
  { id: "direncanakan", label: "Direncanakan" },
  { id: "ide", label: "Ide" },
  { id: "ditunda", label: "Ditunda" },
  { id: "selesai", label: "Selesai" },
  { id: "arsip", label: "Arsip" },
];

const SINTA_OPTIONS: SintaStatus[] = ["Hunting Jurnal", "Formatting", "Submitted", "Under Review", "LoA / Accepted"];
const ARTWORK_OPTIONS: { id: ProjectArtwork; label: string }[] = [
  { id: "project-thesis", label: "Akademik" },
  { id: "project-freelance", label: "Freelance" },
  { id: "project-creative", label: "Kreatif" },
  { id: "project-income", label: "Penghasilan" },
  { id: "project-study", label: "Belajar" },
  { id: "project-launch", label: "Peluncuran" },
];

const artworkSrc = (id: ProjectArtwork) =>
  id.startsWith("project-") ? `/assets/opportunity-os/${id}.svg` : `/assets/opportunity-os/${id}.webp`;

const KANBAN_ORDER: ProjectStatus[] = ["ide", "direncanakan", "berjalan", "ditunda", "selesai", "arsip"];

export const deadlineInfo = (iso?: string): { label: string; tone: string } | null => {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return { label: `Tenggat ${iso}`, tone: "bg-[#EDE4FD] text-[#5B21B6]" };
  const target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((target.getTime() - today.getTime()) / 86400000);
  const dateLabel = target.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  if (diff < 0) return { label: `Terlambat ${Math.abs(diff)} hari · ${dateLabel}`, tone: "bg-[#EDE4FD] text-[#4C1D95]" };
  if (diff === 0) return { label: `Tenggat hari ini · ${dateLabel}`, tone: "bg-lavender-100 text-plum-900" };
  if (diff === 1) return { label: `Besok · ${dateLabel}`, tone: "bg-lavender-100 text-plum-900" };
  return { label: `${diff} hari lagi · ${dateLabel}`, tone: "bg-[#D7F2E6] text-[#0B6B4F]" };
};

type VisualKind = "architecture" | "portal" | "launch" | "creative" | "income" | "study";

const visualFor = (artwork: ProjectArtwork): VisualKind => {
  switch (artwork) {
    case "project-thesis": return "architecture";
    case "project-freelance": return "portal";
    case "project-launch": return "launch";
    case "project-income": return "income";
    case "project-study": return "study";
    default: return "creative";
  }
};

/* Project-specific visuals (Constitution: diagrams/screenshots/artwork,
   not repetitive character illustration). Inline SVG, no new assets. */
const ProjectVisual: React.FC<{ kind: VisualKind; compact?: boolean }> = ({ kind, compact }) => {
  const h = compact ? "h-24" : "h-36";
  const common = `relative w-full overflow-hidden ${h}`;
  if (kind === "architecture") {
    return (
      <div className={`${common} bg-[#24143B]`} aria-hidden="true">
        <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="arch-g" x1="0" x2="1"><stop offset="0" stopColor="#7038E8" /><stop offset="1" stopColor="#A87FEE" /></linearGradient></defs>
          {["DOKUMEN", "PARSER", "MODEL", "OUTPUT"].map((t, i) => (
            <g key={t}>
              <rect x={40 + i * 88} y="42" width="62" height="52" rx="10" fill={i === 2 ? "#7038E8" : "none"} stroke={i === 3 ? "#5FC9A7" : "#A87FEE"} strokeWidth="2" />
              <text x={71 + i * 88} y="112" textAnchor="middle" fill="#C5AAFA" fontSize="10" fontWeight="700" letterSpacing="1.5">{t}</text>
              {i < 3 && <line x1={104 + i * 88} y1="68" x2={126 + i * 88} y2="68" stroke="url(#arch-g)" strokeWidth="2.5" strokeDasharray="4 4" />}
            </g>
          ))}
          <path d="M58 58h26M58 68h26M58 78h16" stroke="#C5AAFA" strokeWidth="3" strokeLinecap="round" />
          <path d="M146 56l10 12-10 12M168 56l-10 12 10 12" stroke="#C5ACF9" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="247" cy="56" r="5" fill="#fff" /><circle cx="233" cy="76" r="5" fill="#C5ACF9" /><circle cx="261" cy="76" r="5" fill="#5FC9A7" />
          <path d="M247 56L233 76M247 56l14 20M233 76h28" stroke="#fff" strokeWidth="1.6" opacity=".7" />
          <ellipse cx="335" cy="56" rx="17" ry="6" fill="none" stroke="#5FC9A7" strokeWidth="2.5" />
          <path d="M318 56v24c0 3.3 7.6 6 17 6s17-2.7 17-6V56" fill="none" stroke="#5FC9A7" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }
  if (kind === "portal") {
    return (
      <div className={`${common} bg-[#EFEAFB]`} aria-hidden="true">
        <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect x="70" y="18" width="260" height="118" rx="12" fill="#fff" stroke="#DCCBF2" strokeWidth="2" />
          <path d="M70 30a12 12 0 0 1 12-12h236a12 12 0 0 1 12 12v14H70z" fill="#24143B" />
          <circle cx="88" cy="31" r="4" fill="#A87FEE" /><circle cx="102" cy="31" r="4" fill="#C5ACF9" /><circle cx="116" cy="31" r="4" fill="#5FC9A7" />
          <rect x="88" y="58" width="96" height="12" rx="6" fill="#24143B" />
          <rect x="88" y="78" width="70" height="8" rx="4" fill="#C5AAFA" />
          <rect x="88" y="98" width="58" height="20" rx="10" fill="#7038E8" />
          <circle cx="252" cy="82" r="17" fill="#A87FEE" opacity=".85" />
          <rect x="284" y="58" width="30" height="48" rx="8" fill="#24143B" />
          <rect x="88" y="126" width="224" height="4" rx="2" fill="#EDE4FD" />
        </svg>
      </div>
    );
  }
  if (kind === "launch") {
    return (
      <div className={`${common} bg-[#24143B]`} aria-hidden="true">
        <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="330" cy="34" r="26" fill="#A87FEE" opacity=".9" />
          <circle cx="60" cy="30" r="2.5" fill="#fff" /><circle cx="120" cy="52" r="2" fill="#C5AAFA" /><circle cx="210" cy="26" r="2.5" fill="#fff" /><circle cx="290" cy="96" r="2" fill="#C5AAFA" />
          <path d="M258 34c14 22 14 58-4 88l-34-10c-4-34 10-64 38-78z" fill="#F7F7FB" />
          <circle cx="242" cy="66" r="12" fill="#24143B" /><circle cx="242" cy="66" r="7" fill="#5FC9A7" />
          <path d="M220 112l-34 22 10-38zM254 122l-8 34-16-30z" fill="#A87FEE" />
          <path d="M40 128h150" stroke="#7038E8" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 128v-22h34l-8 8 8 8H70" fill="#5FC9A7" />
        </svg>
      </div>
    );
  }
  if (kind === "income") {
    return (
      <div className={`${common} bg-[#24143B]`} aria-hidden="true">
        <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {[34, 56, 44, 78, 98].map((v, i) => <rect key={i} x={70 + i * 48} y={124 - v} width="30" height={v} rx="5" fill={i === 4 ? "#A87FEE" : "#7038E8"} opacity={0.55 + i * 0.11} />)}
          <path d="M70 96l52-24 46 14 54-38 58-24" fill="none" stroke="#5FC9A7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="322" cy="38" r="19" fill="#C5ACF9" /><text x="322" y="44" textAnchor="middle" fontSize="15" fontWeight="800" fill="#7C2D12">Rp</text>
        </svg>
      </div>
    );
  }
  if (kind === "study") {
    return (
      <div className={`${common} bg-[#EFEAFB]`} aria-hidden="true">
        <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <path d="M200 44c-26-14-58-16-88-6v72c30-10 62-8 88 6 26-14 58-16 88-6V38c-30-10-62-8-88 6z" fill="#fff" stroke="#7038E8" strokeWidth="3" />
          <path d="M200 44v72" stroke="#7038E8" strokeWidth="3" />
          <path d="M128 58h52M128 74h52M128 90h34M220 58h52M220 74h52M220 90h34" stroke="#C5AAFA" strokeWidth="5" strokeLinecap="round" />
          <circle cx="322" cy="36" r="15" fill="#A87FEE" /><path d="M322 58v14M306 92h32" stroke="#24143B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${common} bg-[#24143B]`} aria-hidden="true">
      <svg viewBox="0 0 400 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect x="86" y="26" width="150" height="96" rx="10" fill="#F7F7FB" />
        <path d="M98 104l38-42 30 26 24-20 34 36z" fill="#7038E8" />
        <circle cx="128" cy="52" r="12" fill="#A87FEE" />
        <circle cx="292" cy="62" r="34" fill="none" stroke="#C5AAFA" strokeWidth="10" strokeDasharray="20 14" />
        <circle cx="270" cy="50" r="8" fill="#A87FEE" /><circle cx="306" cy="44" r="8" fill="#5FC9A7" /><circle cx="314" cy="78" r="8" fill="#C5ACF9" /><circle cx="278" cy="84" r="8" fill="#7038E8" />
        <path d="M316 108l34-34 10 10-34 34-14 4z" fill="#C5ACF9" />
      </svg>
    </div>
  );
};

interface CardModel {
  key: string;
  title: string;
  kindLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  progress: number;
  nextAction: string;
  artwork: ProjectArtwork;
  deadline?: string;
  detail: { label: string; value: string }[];
  custom?: ProjectItem;
  builtin?: "academic" | "freelance";
}

interface CardProps {
  card: CardModel;
  index: number;
  compact?: boolean;
  onMove?: (status: ProjectStatus) => void;
  editingProgress: boolean;
  onEditProgress: (key: string | null) => void;
}


const phaseFor = (card: CardModel): { phase: string; sub: string } => {
  if (card.builtin === "academic") return { phase: "BUILDING", sub: "Fase pembangunan sistem, menuju pengujian dan jurnal." };
  if (card.builtin === "freelance") return { phase: "DELIVERY", sub: "Fase penyerahan, sisa modul filter dan pembayaran." };
  switch (card.status) {
    case "berjalan": return { phase: "BUILDING", sub: "Sedang dikerjakan, langkah berikutnya di bawah." };
    case "direncanakan": return { phase: "PLANNING", sub: "Belum dimulai, langkah pertama belum ditentukan." };
    case "ide": return { phase: "PLANNING", sub: "Masih ide, tentukan langkah pertamanya." };
    case "ditunda": return { phase: "PAUSED", sub: "Ditunda sementara, progres tersimpan apa adanya." };
    case "selesai": return { phase: "DONE", sub: "Selesai, tinggal diarsipkan bila perlu." };
    case "arsip": return { phase: "ARCHIVED", sub: "Sudah diarsipkan." };
  }
};

/* Progress ring tipis persis contoh Web Awesome: stroke tipis, track netral,
   indikator biru #2563EB, persen tipis di tengah. Segmentasi visual persen
   manual tersimpan, bukan klaim milestone. */
const ProgressRing: React.FC<{ progress: number; size: number; title: string }> = ({ progress, size, title }) => {
  const reduceMotion = useReducedMotion();
  const stroke = size >= 90 ? 3.6 : size >= 76 ? 4.2 : size >= 60 ? 5 : 6;
  const r = 50 - stroke / 2 - 0.2;
  const len = 2 * Math.PI * r;
  const pctFont = size >= 90 ? 26 : size >= 76 ? 22 : size >= 60 ? 17 : 12;
  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progres ${title} ${progress} persen`}
      data-progress-ring={progress}
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%" className="-rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E7E7EB" strokeWidth={stroke} />
        <motion.circle
          cx="50" cy="50" r={r} fill="none" stroke="#2563EB" strokeWidth={stroke} strokeLinecap="butt"
          strokeDasharray={len}
          initial={reduceMotion ? false : { strokeDashoffset: len }}
          animate={{ strokeDashoffset: len * (1 - progress / 100) }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-medium tabular-nums tracking-tight text-[#1B1426]" style={{ fontSize: pctFont }}>
        {progress}<small className="ml-px font-medium text-[#2563EB]" style={{ fontSize: pctFont * 0.55 }}>%</small>
      </span>
    </div>
  );
};

const ProjectCard: React.FC<CardProps> = ({ card, index, compact = false, onMove, editingProgress, onEditProgress }) => {
  const { updateProject, deleteProject, updateAcademic, updateFreelance, updateTaProgress, updateFreelanceProgress, setBuiltinProjectStatus } = useApp();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [editingNext, setEditingNext] = useState(false);
  const [draftNext, setDraftNext] = useState(card.nextAction);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [draftProgress, setDraftProgress] = useState(card.progress);

  const openEditor = () => { setDraftProgress(card.progress); onEditProgress(card.key); };
  const saveProgress = () => {
    const v = Math.max(0, Math.min(100, Math.round(draftProgress)));
    if (card.custom) updateProject(card.custom.id, { progress: v });
    else if (card.builtin === "academic") updateTaProgress(v);
    else updateFreelanceProgress(v);
    onEditProgress(null);
  };
  const cancelProgress = () => { setDraftProgress(card.progress); onEditProgress(null); };

  const archive = () => {
    if (card.custom) updateProject(card.custom.id, { status: "arsip" });
    else if (card.builtin) setBuiltinProjectStatus(card.builtin, "arsip");
    setConfirmArchive(false);
  };

  const saveNext = () => {
    const value = draftNext.trim();
    if (!value) return;
    if (card.custom) updateProject(card.custom.id, { nextAction: value });
    else if (card.builtin === "academic") updateAcademic({ notes: value });
    else updateFreelance({ nextMilestone: value });
    setEditingNext(false);
  };

  const dl = deadlineInfo(card.deadline);
  const btnBase = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E6DFF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2";

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
      transition={{ delay: reduceMotion ? 0 : Math.min(index, 6) * 0.05, duration: 0.28 }}
      className={`flex flex-col self-start overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-14px_rgba(43,39,51,.22)] transition duration-200 hover:-translate-y-0.5 hover:border-[#7038E8]/30 ${compact ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      <div className="relative">
        <ProjectVisual kind={visualFor(card.artwork)} compact={compact} />
        <span className="absolute left-4 top-3 rounded-md bg-[#24143B]/85 px-2.5 py-1 text-[12px] font-medium uppercase tracking-[0.08em] text-white">
          {card.kindLabel}
        </span>
      </div>

      <div className="flex flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-md px-2.5 py-1 text-[13px] font-medium ${STATUS_META[card.status].chip}`}>{card.statusLabel}</span>
          {dl && (
            <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] font-medium ${dl.tone}`}>
              <CalendarClock className="h-4 w-4" /> {dl.label}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold leading-snug text-[#231637]">{card.title}</h3>

        {/* Acceptance: ONE read-only progress bar by default; editor only
            after explicit Ubah progres, one active editor page-wide. */}
        <div className="mt-4">
          {editingProgress ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="rounded-xl border border-dashed border-[#A87FEE] bg-[#FAF8FF] p-4"
              role="group"
              aria-label={`Mode edit progres ${card.title}`}
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#5B21B6]">Mode edit</span>
                <span className="text-2xl font-medium tabular-nums text-[#1B1426]">{draftProgress}%</span>
              </div>
              <label className="sr-only" htmlFor={`progress-${card.key}`}>Geser progres {card.title}</label>
              <input
                id={`progress-${card.key}`}
                type="range"
                min={0}
                max={100}
                step={1}
                value={draftProgress}
                autoFocus
                onChange={(e) => setDraftProgress(Number(e.target.value))}
                className="mt-2 h-11 w-full accent-[#7038E8]"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={saveProgress} className={`${btnBase} bg-[#5B21B6] text-white hover:bg-[#4C1D9E]`}>Simpan</button>
                <button onClick={cancelProgress} className={btnBase}>Batal</button>
                <label className="ml-auto flex items-center gap-1.5 text-[13px] font-semibold text-[#675E75]">
                  atau ketik
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={draftProgress}
                    aria-label={`Ketik persen progres ${card.title}`}
                    onChange={(e) => setDraftProgress(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                    className="min-h-11 w-[72px] rounded-[10px] border border-[#D8CFF0] bg-white px-2 text-center text-sm font-medium text-[#231637] outline-none focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/25"
                  />
                  %
                </label>
              </div>
              <p className="mt-2 text-[13px] font-light text-[#4A4457]">Belum tersimpan sampai kamu menekan Simpan.</p>
            </motion.div>
          ) : (
            <div className="flex items-center gap-4">
              <ProgressRing progress={card.progress} size={compact ? 44 : card.builtin === "academic" ? 96 : card.builtin === "freelance" ? 80 : 64} title={card.title} />
              <div className="min-w-0">
                <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5B21B6]">{phaseFor(card).phase}</span>
                <p className="mt-1 text-[13.5px] font-light leading-relaxed text-[#4A4457]">{phaseFor(card).sub}</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 border-l-[3px] border-[#A87FEE] pl-3.5">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7038E8]">Langkah berikutnya</p>
          {editingNext ? (
            <div className="mt-2">
              <label className="sr-only" htmlFor={`next-${card.key}`}>Langkah berikutnya {card.title}</label>
              <textarea
                id={`next-${card.key}`}
                value={draftNext}
                onChange={(e) => setDraftNext(e.target.value)}
                rows={3}
                className="w-full rounded-[10px] border border-[#D8CFF0] bg-white px-3 py-2 text-[15px] text-[#231637] outline-none focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/25"
              />
              <div className="mt-2 flex gap-2">
                <button onClick={saveNext} className={`${btnBase} bg-[#5B21B6] text-white hover:bg-[#4C1D9E]`}>Simpan</button>
                <button onClick={() => { setDraftNext(card.nextAction); setEditingNext(false); }} className={btnBase}>Batal</button>
              </div>
            </div>
          ) : (
            <div className="mt-1 flex items-start gap-1">
              <p className="min-w-0 flex-1 text-[15px] font-light leading-relaxed text-[#241D36]">{card.nextAction}</p>
              <button
                onClick={() => { setDraftNext(card.nextAction); setEditingNext(true); }}
                aria-label={`Ubah langkah berikutnya ${card.title}`}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[10px] text-[#675E75] transition hover:bg-[#F4EFFF] hover:text-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {compact && onMove && (
          <div className="mt-4">
            <label className="sr-only" htmlFor={`move-${card.key}`}>Pindah status {card.title}</label>
            <select
              id={`move-${card.key}`}
              value={card.status}
              onChange={(e) => onMove(e.target.value as ProjectStatus)}
              className="min-h-11 w-full rounded-[10px] border border-[#D8CFF0] bg-white px-3 text-sm font-medium text-[#231637] outline-none focus:border-[#7038E8]"
            >
              {KANBAN_ORDER.map((st) => <option key={st} value={st}>Pindah: {STATUS_META[st].label}</option>)}
            </select>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className={`${btnBase} bg-[#5B21B6] text-white hover:bg-[#4C1D9E]`}
          >
            Detail <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          {!editingProgress && (
            <button onClick={openEditor} className={btnBase}>
              Ubah progres
            </button>
          )}
          {card.status !== "arsip" && (
            confirmArchive ? (
              <button onClick={archive} className={`${btnBase} ml-auto bg-[#A87FEE] text-[#FFFFFF] hover:bg-[#A87FEE]`}>
                Yakin arsipkan?
              </button>
            ) : (
              <button onClick={() => setConfirmArchive(true)} className={`${btnBase} ml-auto`}>
                <Archive className="h-4 w-4" /> Arsipkan
              </button>
            )
          )}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.dl
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 border-t border-[#E7E3ED] pt-4">
                {card.custom && (
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="text-sm font-medium text-[#4B4459]" htmlFor={`status-${card.key}`}>Status</label>
                    <select
                      id={`status-${card.key}`}
                      value={card.custom.status}
                      onChange={(e) => updateProject(card.custom!.id, { status: e.target.value as ProjectStatus })}
                      className="min-h-11 rounded-[10px] border border-[#D8CFF0] bg-white px-3 text-sm font-medium text-[#231637] outline-none focus:border-[#7038E8]"
                    >
                      {(Object.keys(STATUS_META) as ProjectStatus[]).map((s) => (
                        <option key={s} value={s}>{STATUS_META[s].label}</option>
                      ))}
                    </select>
                    {confirmDelete ? (
                      <button onClick={() => deleteProject(card.custom!.id)} className={`${btnBase} bg-[#5B21B6] text-white`}>
                        Yakin hapus?
                      </button>
                    ) : (
                      <button
                        onClick={() => setConfirmDelete(true)}
                        aria-label={`Hapus proyek ${card.title}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[10px] text-[#675E75] transition hover:bg-[#EDE4FD] hover:text-[#4C1D95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87FEE]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
                {card.builtin === "academic" && (
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="text-sm font-medium text-[#4B4459]" htmlFor="sinta-status">Status jurnal SINTA</label>
                    <select
                      id="sinta-status"
                      value={card.detail.find((d) => d.label === "Status jurnal")?.value}
                      onChange={(e) => updateAcademic({ sintaStatus: e.target.value as SintaStatus })}
                      className="min-h-11 rounded-[10px] border border-[#D8CFF0] bg-white px-3 text-sm font-medium text-[#231637] outline-none focus:border-[#7038E8]"
                    >
                      {SINTA_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                )}
                {card.custom && (
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="text-sm font-medium text-[#4B4459]" htmlFor={`deadline-${card.key}`}>Tenggat</label>
                    <input
                      id={`deadline-${card.key}`}
                      type="date"
                      value={card.custom.deadline ?? ""}
                      onChange={(e) => updateProject(card.custom!.id, { deadline: e.target.value || undefined })}
                      className="min-h-11 rounded-[10px] border border-[#D8CFF0] bg-white px-3 text-sm font-semibold text-[#231637] outline-none focus:border-[#7038E8]"
                    />
                    {card.custom.deadline && (
                      <button onClick={() => updateProject(card.custom!.id, { deadline: undefined })} className={btnBase}>
                        Hapus tenggat
                      </button>
                    )}
                  </div>
                )}
                {card.detail.map((d) => (
                  <div key={d.label} className="flex gap-3 text-[15px]">
                    <dt className="w-32 shrink-0 font-medium text-[#4B4459]">{d.label}</dt>
                    <dd className="min-w-0 text-[#231637]">{d.value}</dd>
                  </div>
                ))}
              </div>
            </motion.dl>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

export const ProjectsPage: React.FC = () => {
  const { state, addProject, updateProject, setBuiltinProjectStatus } = useApp();
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<ProjectStatus | "semua">("semua");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [purpose, setPurpose] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("direncanakan");
  const [view, setView] = useState<"grid" | "kanban">("grid");
  const [artwork, setArtwork] = useState<ProjectArtwork>("project-creative");
  const [deadline, setDeadline] = useState("");
  const [dragKey, setDragKey] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<ProjectStatus | null>(null);
  const [editingProgressKey, setEditingProgressKey] = useState<string | null>(null);

  const { academic, freelance } = state.activeOps;
  const custom = state.projects ?? [];

  const cards: CardModel[] = useMemo(
    () => [
      {
        key: "academic",
        title: academic.taTitle,
        kindLabel: "Tugas akhir & jurnal",
        status: state.builtinProjectStatus?.academic ?? (academic.sintaStatus === "LoA / Accepted" ? "selesai" : "berjalan"),
        statusLabel: state.builtinProjectStatus?.academic ? STATUS_META[state.builtinProjectStatus.academic].label : academic.sintaStatus,
        progress: academic.taProgress,
        nextAction: academic.notes,
        artwork: "project-thesis",
        builtin: "academic",
        detail: [
          { label: "Target jurnal", value: academic.targetJournalName },
          { label: "Tenggat submit", value: academic.targetSubmitDeadline },
          { label: "Status jurnal", value: academic.sintaStatus },
        ],
      },
      {
        key: "freelance",
        title: freelance.projectName,
        kindLabel: "Proyek freelance",
        status: state.builtinProjectStatus?.freelance ?? (freelance.progress >= 100 ? "selesai" : "berjalan"),
        statusLabel: STATUS_META[state.builtinProjectStatus?.freelance ?? (freelance.progress >= 100 ? "selesai" : "berjalan")].label,
        progress: freelance.progress,
        nextAction: freelance.nextMilestone,
        artwork: "project-freelance",
        builtin: "freelance",
        detail: [
          { label: "Klien", value: freelance.client },
          { label: "Tenggat", value: freelance.deadline },
          { label: "Estimasi bayaran", value: freelance.payoutEstimation },
        ],
      },
      ...custom.map<CardModel>((pr, i) => ({
        key: pr.id,
        title: pr.title,
        kindLabel: "Proyek pribadi",
        status: pr.status,
        statusLabel: STATUS_META[pr.status].label,
        progress: pr.progress,
        nextAction: pr.nextAction || "Tentukan langkah berikutnya.",
        artwork: pr.artwork ?? ARTWORK_OPTIONS[i % ARTWORK_OPTIONS.length].id,
        deadline: pr.deadline,
        custom: pr,
        detail: [
          ...(pr.purpose ? [{ label: "Tujuan", value: pr.purpose }] : []),
          ...(pr.deadline ? [{ label: "Tenggat", value: pr.deadline }] : []),
          { label: "Dibuat", value: new Date(pr.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) },
        ],
      })),
    ],
    [academic, freelance, custom, state.builtinProjectStatus]
  );

  const matches = (c: CardModel) => {
    const q = query.trim().toLowerCase();
    return !q || `${c.title} ${c.nextAction} ${c.kindLabel}`.toLowerCase().includes(q);
  };
  const visible = cards.filter((c) => (filter === "semua" || c.status === filter) && matches(c));
  const searched = cards.filter(matches);

  const moveCard = (card: CardModel, status: ProjectStatus) => {
    if (card.custom) updateProject(card.custom.id, { status });
    else if (card.builtin) setBuiltinProjectStatus(card.builtin, status);
  };

  const running = cards.filter((c) => c.status === "berjalan").length;

  const submitProject = () => {
    if (!title.trim()) return;
    addProject({
      title: title.trim(),
      purpose: purpose.trim() || undefined,
      status,
      progress: 0,
      nextAction: nextAction.trim() || "Tentukan langkah berikutnya.",
      artwork,
      deadline: deadline || undefined,
    });
    setTitle(""); setPurpose(""); setNextAction(""); setStatus("direncanakan"); setArtwork("project-creative"); setDeadline(""); setShowForm(false);
    setFilter("semua");
  };

  const inputCls = "mt-1 min-h-11 w-full rounded-[10px] border border-[#D8CFF0] bg-white px-4 text-[15px] text-[#231637] outline-none placeholder:text-[#8A7FA3] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/25";

  return (
    <div className="mx-auto max-w-6xl bg-[#F7F7FB] px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      {/* Hero: dark plum expressive, diagonal illustration (Acceptance). */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-[#24143B] text-white"
      >
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block" aria-hidden="true">
          <img
            src="/assets/opportunity-os/hero-creator.webp"
            alt=""
            className="h-full w-full object-cover [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_right,transparent,black_18%)]"
          />
          <div className="absolute inset-y-0 left-[7%] w-[3px] -skew-x-[8deg] bg-[#A87FEE]" />
        </div>
        <div className="relative max-w-[60%] p-5 max-sm:max-w-none sm:p-8">
          <p className="flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-[#C5ACF9]">
            <Layers className="h-4 w-4" /> Projects · Building & delivery
          </p>
          <h1 className="mt-2 text-[30px] font-semibold leading-[1.05] tracking-tight sm:text-[42px] xl:text-5xl">
            Bangun. <span className="text-[#A87FEE]">Selesaikan.</span> Ulangi.
          </h1>
          <p className="mt-2.5 max-w-md text-base font-light leading-relaxed text-[#E9E3F7]">
            Proyek nyata yang sedang kamu jalani, dari tugas akhir sampai freelance.
          </p>
          <dl className="mt-4 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/15 pt-3.5 sm:mt-5 sm:gap-x-9 sm:pt-4">
            {[
              { n: cards.length, label: "Proyek tercatat", accent: false },
              { n: running, label: "Sedang berjalan", accent: true },
              { n: custom.length, label: "Proyek pribadi", accent: false },
            ].map((s) => (
              <div key={s.label}>
                <dd className={`text-[29px] font-medium leading-none tabular-nums ${s.accent ? "text-[#A87FEE]" : "text-white"}`}>{s.n}</dd>
                <dt className="mt-1 text-[13px] font-light text-[#CFC6E4]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <img src="/assets/opportunity-os/hero-creator.webp" alt="" aria-hidden="true" className="h-16 w-full object-cover object-[center_30%] sm:hidden" />
      </motion.header>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#675E75]" />
          <label className="sr-only" htmlFor="projects-search">Cari proyek</label>
          <input
            id="projects-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari proyek atau langkah berikutnya…"
            className="min-h-11 w-full rounded-xl border border-[#E7E3ED] bg-white py-3 pl-11 pr-5 text-[15px] text-[#231637] outline-none placeholder:text-[#8A7FA3] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/25"
          />
        </div>
        <div className="flex rounded-xl border border-[#E7E3ED] bg-white p-1" role="tablist" aria-label="Tampilan proyek">
          <button role="tab" aria-selected={view === "grid"} onClick={() => setView("grid")} className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[10px] px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${view === "grid" ? "bg-[#24143B] text-white" : "text-[#4B4459] hover:text-[#231637]"}`}>
            <LayoutGrid className="h-4 w-4" /> Grid
          </button>
          <button role="tab" aria-selected={view === "kanban"} onClick={() => setView("kanban")} className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[10px] px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${view === "kanban" ? "bg-[#24143B] text-white" : "text-[#4B4459] hover:text-[#231637]"}`}>
            <Columns3 className="h-4 w-4" /> Kanban
          </button>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          aria-expanded={showForm}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#7038E8] px-6 text-[15px] font-medium text-white transition hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" /> Proyek baru
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showForm && (
          <motion.form
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden"
            onSubmit={(e) => { e.preventDefault(); submitProject(); }}
          >
            <div className="mt-4 grid gap-3 rounded-2xl border border-[#E7E3ED] bg-white p-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-[#4B4459]" htmlFor="project-title">Nama proyek</label>
                <input id="project-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mis. Upgrade portofolio" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#4B4459]" htmlFor="project-purpose">Tujuan</label>
                <input id="project-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Kenapa proyek ini penting" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#4B4459]" htmlFor="project-status">Status awal</label>
                <select id="project-status" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)} className={`${inputCls} font-semibold`}>
                  {(["ide", "direncanakan", "berjalan"] as ProjectStatus[]).map((s) => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-[#4B4459]" htmlFor="project-next">Langkah berikutnya</label>
                <input id="project-next" value={nextAction} onChange={(e) => setNextAction(e.target.value)} placeholder="Satu langkah konkret pertama" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#4B4459]" htmlFor="project-deadline">Tenggat (opsional)</label>
                <input id="project-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={inputCls} />
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium text-[#4B4459]">Visual kartu</legend>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {ARTWORK_OPTIONS.map((a) => (
                    <label key={a.id} className={`cursor-pointer overflow-hidden rounded-xl border-2 transition ${artwork === a.id ? "border-[#7038E8]" : "border-transparent opacity-80 hover:opacity-100"}`}>
                      <input type="radio" name="project-artwork" value={a.id} checked={artwork === a.id} onChange={() => setArtwork(a.id)} className="sr-only" />
                      <img src={artworkSrc(a.id)} alt="" className="h-14 w-full object-cover" loading="lazy" />
                      <span className="block bg-white px-1 py-1.5 text-center text-[13px] font-medium text-[#231637]">{a.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex gap-2 sm:col-span-2">
                <button type="submit" disabled={!title.trim()} className="min-h-11 rounded-[10px] bg-[#7038E8] px-6 text-[15px] font-medium text-white transition hover:bg-[#5B21B6] disabled:cursor-not-allowed disabled:saturate-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]">Simpan proyek</button>
                <button type="button" onClick={() => setShowForm(false)} className="min-h-11 rounded-[10px] border border-[#E7E3ED] bg-white px-6 text-[15px] font-medium text-[#4B4459] hover:text-[#231637] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]">Batal</button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {view === "grid" && (
        <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Saring status proyek">
          {FILTERS.map((f) => {
            const count = f.id === "semua" ? cards.length : cards.filter((c) => c.status === f.id).length;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${filter === f.id ? "border-[#24143B] bg-[#24143B] text-white" : "border-[#E7E3ED] bg-white text-[#4B4459] hover:text-[#231637]"}`}
              >
                {f.label} <span className={filter === f.id ? "text-[#C5ACF9]" : "text-[#7038E8]"}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {view === "kanban" ? (
          <motion.div
            key="kanban"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="-mx-4 mt-5 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
            aria-label="Papan Kanban proyek"
          >
            {KANBAN_ORDER.map((st) => {
              const column = searched.filter((c) => c.status === st);
              return (
                <section
                  key={st}
                  aria-label={`Kolom ${STATUS_META[st].label}`}
                  onDragOver={(e) => { e.preventDefault(); setOverColumn(st); }}
                  onDragLeave={() => setOverColumn((v) => (v === st ? null : v))}
                  onDrop={(e) => {
                    e.preventDefault();
                    const key = e.dataTransfer.getData("text/plain") || dragKey;
                    const card = cards.find((c) => c.key === key);
                    if (card) moveCard(card, st);
                    setDragKey(null); setOverColumn(null);
                  }}
                  className={`w-[300px] shrink-0 snap-start rounded-2xl border p-3 transition ${overColumn === st ? "border-[#7038E8] bg-[#EFEAFB]" : "border-[#E7E3ED] bg-[#F1F0F6]"}`}
                >
                  <h2 className="flex items-center justify-between px-1">
                    <span className={`rounded-md px-2.5 py-1 text-[13px] font-medium ${STATUS_META[st].chip}`}>{STATUS_META[st].label}</span>
                    <span className="text-[13px] font-semibold text-[#675E75]">{column.length} proyek</span>
                  </h2>
                  <div className="mt-3 space-y-3">
                    {column.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-[#C9BCE8] px-4 py-8 text-center text-sm font-semibold text-[#675E75]">
                        Kosong. Seret kartu ke sini.
                      </p>
                    ) : column.map((card, i) => (
                      <div
                        key={card.key}
                        draggable
                        onDragStart={(e) => { setDragKey(card.key); e.dataTransfer.setData("text/plain", card.key); e.dataTransfer.effectAllowed = "move"; }}
                        onDragEnd={() => { setDragKey(null); setOverColumn(null); }}
                        className={dragKey === card.key ? "opacity-50" : ""}
                      >
                        <p className="mb-1 flex items-center gap-1 px-1 text-[13px] font-semibold text-[#675E75]"><GripVertical className="h-4 w-4" /> Seret untuk pindah status</p>
                        <ProjectCard card={card} index={i} compact onMove={(s) => moveCard(card, s)} editingProgress={editingProgressKey === card.key} onEditProgress={setEditingProgressKey} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </motion.div>
        ) : visible.length === 0 ? (
          <motion.div key="empty" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} className="mt-6 rounded-2xl border border-[#E7E3ED] bg-white py-12 text-center">
            <p className="text-lg font-semibold text-[#231637]">Tidak ada proyek di saringan ini</p>
            <p className="mx-auto mt-1 max-w-sm text-[15px] text-[#675E75]">Coba saringan lain, atau mulai proyek pertamamu dengan tombol Proyek baru di atas.</p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            layout={!reduceMotion}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-5 grid items-start gap-[18px] sm:grid-cols-2 xl:[grid-template-columns:1.08fr_1fr_.92fr]"
          >
            <AnimatePresence initial={false}>
              {visible.map((card, i) => (
                <ProjectCard key={card.key} card={card} index={i} editingProgress={editingProgressKey === card.key} onEditProgress={setEditingProgressKey} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
