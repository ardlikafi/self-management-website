import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { JobPortal } from "../../types";
import { OpportunityScene, getCategoryTheme } from "./opportunityScenes";

const SHORT_LABEL: Record<string, string> = {
  "Mainstream Indo": "Mainstream",
  "Corporate Jatim & ATS": "Corporate Jatim",
  "Freelance Lokal": "Freelance Lokal",
  "Freelance Global": "Freelance Global",
  "AI & Remote Tech": "AI & Remote",
  Web3: "Web3",
  "Underground & Komunitas": "Komunitas",
};

const CATEGORY_ART: Record<string, { src: string; position: string }> = {
  "Mainstream Indo": { src: "/assets/opportunity-os/career-growth.webp", position: "50% 38%" },
  "Corporate Jatim & ATS": { src: "/assets/opportunity-os/career-growth.webp", position: "62% 30%" },
  "Freelance Lokal": { src: "/assets/opportunity-os/creative-assets.webp", position: "42% 34%" },
  "Freelance Global": { src: "/assets/opportunity-os/creative-assets.webp", position: "58% 28%" },
  "AI & Remote Tech": { src: "/assets/opportunity-os/creative-assets.webp", position: "50% 22%" },
  Web3: { src: "/assets/opportunity-os/income-experiments.webp", position: "56% 30%" },
  "Underground & Komunitas": { src: "/assets/opportunity-os/income-experiments.webp", position: "44% 36%" },
};

function formatChecked(iso?: string): string {
  if (!iso) return "Belum pernah dicek dari sini";
  const d = new Date(iso);
  return `Terakhir dicek ${d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;
}

const OpportunityCard: React.FC<{
  portal: JobPortal;
  tilt: boolean;
  active: boolean;
}> = ({ portal, tilt, active }) => {
  const { togglePortalBookmark, markPortalChecked } = useApp();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const theme = getCategoryTheme(portal.category);
  const art = CATEGORY_ART[portal.category];

  return (
    <motion.article
      animate={{
        scale: active ? 1 : 0.96,
        opacity: active ? 1 : 0.85,
      }}
      whileHover={reduceMotion ? undefined : { y: -4, rotate: tilt ? -0.6 : 0.6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-plum-950 ring-1 ring-white/40"
      style={{
        boxShadow: `0 26px 50px -18px ${theme.glow}, 0 14px 30px -14px rgba(29,15,51,0.55), inset 0 1px 0 rgba(255,255,255,0.55), inset 0 0 0 1px rgba(255,255,255,0.16)`,
      }}
      aria-label={`Peluang tersimpan: ${portal.name}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <OpportunityScene category={portal.category} className="h-full w-full" />
        {art && (
          <img
            src={art.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ objectPosition: art.position }}
            className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1450]/55 via-transparent to-[#7C3AED]/10 mix-blend-multiply"
          aria-hidden="true"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#160A2E]/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#160A2E]/97 via-[#2A1450]/62 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.4rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-18px_36px_rgba(22,10,46,0.35)]"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3.5">
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          <span
            title={portal.category}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/35 bg-white/20 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: theme.accent }}
              aria-hidden="true"
            />
            <span className="truncate">{SHORT_LABEL[portal.category] ?? portal.category}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#160A2E]/45 px-2 py-0.5 text-[10px] font-bold text-white/90 backdrop-blur-md">
            <CheckCircle2 className="h-3 w-3" style={{ color: theme.accent }} strokeWidth={2.6} />
            Tersimpan
          </span>
        </div>
        <button
          onClick={() => togglePortalBookmark(portal.id)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={`Hapus ${portal.name} dari peluang tersimpan`}
          title="Tersimpan — klik untuk melepas"
        >
          <Bookmark className="h-[18px] w-[18px] fill-white" strokeWidth={2.2} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-3.5 top-[86px] z-20 rounded-2xl border border-white/30 bg-[#1D0F33]/72 p-3.5 text-[12px] leading-relaxed text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
          >
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-white/60">
              {portal.category}
            </p>
            <p className="line-clamp-5">{portal.strategicNote}</p>
            <p className="mt-2 flex flex-wrap items-center gap-1.5 font-semibold text-white">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accent }} strokeWidth={2.5} />
              {formatChecked(portal.lastCheckedAt)}
              {portal.checkCount > 0 && <span>· {portal.checkCount}x dicek</span>}
            </p>
            {portal.tags.length > 1 && (
              <p className="mt-1.5 text-white/70">{portal.tags.slice(1).join(" · ")}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        <h3 className="line-clamp-2 min-h-[47px] font-display text-[20px] font-extrabold leading-[1.18] tracking-tight text-white [text-shadow:0_2px_14px_rgba(22,10,46,0.65)]">
          {portal.name}
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] font-semibold leading-snug text-white/80">
          <span className="rounded-full border border-white/25 bg-white/15 px-2 py-0.5 text-[10.5px] font-bold text-white backdrop-blur-md">
            {portal.tags[0] ?? "Peluang"}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {portal.checkCount > 0
              ? `${portal.checkCount}x dicek`
              : portal.lastCheckedAt
                ? "Sudah dicek"
                : "Belum dicek"}
          </span>
        </p>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={`Detail ${portal.name}`}
            className="inline-flex min-h-10 items-center gap-0.5 rounded-full border border-white/35 bg-white/15 px-3.5 text-[12.5px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Detail
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
              strokeWidth={2.5}
            />
          </button>
          <a
            href={portal.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => markPortalChecked(portal.id)}
            aria-label={`Buka portal ${portal.name}`}
            title={`Buka Portal — ${portal.name}`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white shadow-[0_12px_26px_-8px_rgba(22,10,46,0.7),inset_0_1px_0_rgba(255,255,255,0.55)] ring-1 ring-white/50 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={{ background: theme.cta }}
          >
            <ArrowUpRight className="h-5 w-5" strokeWidth={2.6} />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const OpportunityCarousel: React.FC = () => {
  const { state } = useApp();
  const reduceMotion = useReducedMotion();
  const saved = useMemo(() => state.portals.filter((p) => p.isBookmarked), [state.portals]);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index > saved.length - 1) setIndex(Math.max(0, saved.length - 1));
  }, [saved.length, index]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const slide = el.querySelector<HTMLElement>("[data-slide]");
      if (slide) setStep(slide.offsetWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [saved.length]);

  const go = (dir: number) => {
    if (saved.length === 0) return;
    setIndex((i) => (i + dir + saved.length) % saved.length);
  };

  if (saved.length === 0) {
    return (
      <div className="relative flex min-h-[340px] flex-col items-start justify-end overflow-hidden rounded-[1.4rem] bg-plum-950 p-7 ring-1 ring-white/40 shadow-[0_26px_50px_-18px_rgba(135,75,236,0.45),inset_0_1px_0_rgba(255,255,255,0.5)]">
        <div className="absolute inset-0" aria-hidden="true">
          <OpportunityScene category="Kreatif" className="h-full w-full" />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160A2E]/95 via-[#160A2E]/45 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white backdrop-blur-md">
            Peluang Tersimpan
          </span>
          <h3 className="mt-3 font-display text-[22px] font-extrabold leading-tight tracking-tight text-white">
            Belum ada peluang tersimpan
          </h3>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/85">
            Tandai portal yang menarik dengan ikon bookmark, nanti kanal pilihanmu muncul di sini.
          </p>
          <Link
            to="/discover"
            className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gradient-to-br from-coral to-coral-strong px-5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(249,115,79,0.8),inset_0_1px_0_rgba(255,255,255,0.55)] ring-1 ring-white/50 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Compass className="h-4 w-4" strokeWidth={2.2} />
            Jelajahi Portal Peluang
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    );
  }

  const dotCount = Math.min(saved.length, 8);

  return (
    <div className="relative ml-2">
      <div
        ref={viewportRef}
        className="overflow-hidden py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 rounded-[1.4rem]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel peluang tersimpan, gunakan tombol panah kiri dan kanan"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          }
        }}
      >
        <motion.div
          data-track
          className="flex cursor-grab active:cursor-grabbing"
          animate={{ x: -index * step }}
          transition={
            reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }
          }
          drag={reduceMotion ? false : "x"}
          dragConstraints={{ left: -Math.max(0, (saved.length - 1) * step), right: 0 }}
          dragElastic={0.12}
          onDragEnd={(_, info) => {
            const swipe = info.offset.x + info.velocity.x * 0.18;
            if (swipe < -60) go(1);
            else if (swipe > 60) go(-1);
          }}
        >
          {saved.map((portal, i) => (
            <div
              key={portal.id}
              data-slide
              className="w-[78%] shrink-0 pr-4 min-[480px]:w-[52%] sm:w-[46%] xl:w-[42%]"
            >
              <OpportunityCard portal={portal} tilt={i % 2 === 0} active={i === index} />
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={() => go(-1)}
        className="absolute -left-9 top-[42%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/85 text-plum-900 shadow-lift backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label="Peluang sebelumnya"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={2.4} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute -right-2 top-[42%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/85 text-plum-900 shadow-lift backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label="Peluang berikutnya"
      >
        <ArrowRight className="h-5 w-5" strokeWidth={2.4} />
      </button>

      <div className="mt-1 flex items-center justify-center gap-1.5">
        {Array.from({ length: dotCount }).map((_, i) => {
          const target = dotCount === saved.length ? i : Math.round((i / (dotCount - 1)) * (saved.length - 1));
          const active =
            dotCount === saved.length
              ? i === index
              : Math.round((index / Math.max(1, saved.length - 1)) * (dotCount - 1)) === i;
          return (
            <button
              key={i}
              onClick={() => setIndex(target)}
              aria-label={`Ke peluang ${target + 1}: ${saved[target].name}`}
              aria-current={active}
              className="grid h-6 w-6 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span
                className={`rounded-full transition-all duration-300 ${
                  active ? "h-2.5 w-6 bg-brand" : "h-2 w-2 bg-lavender-300 hover:bg-brand-soft"
                }`}
              />
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Menampilkan peluang {index + 1} dari {saved.length}: {saved[index]?.name}
      </p>
    </div>
  );
};
