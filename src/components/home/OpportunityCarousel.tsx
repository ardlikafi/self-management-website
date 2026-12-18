import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Compass,
  ExternalLink,
  X,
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

function formatChecked(iso?: string): string {
  if (!iso) return "Belum pernah dicek dari sini";
  const d = new Date(iso);
  return `Terakhir dicek ${d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;
}

const OpportunityCard: React.FC<{
  portal: JobPortal;
  active: boolean;
}> = ({ portal, active }) => {
  const { togglePortalBookmark, markPortalChecked } = useApp();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const detailsTriggerRef = useRef<HTMLButtonElement>(null);
  const detailsPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const theme = getCategoryTheme(portal.category);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
      if (event.key !== "Tab") return;
      const focusable = detailsPanelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      requestAnimationFrame(() => detailsTriggerRef.current?.focus());
    };
  }, [expanded]);

  return (
    <>
      <motion.article
        animate={{ opacity: active ? 1 : 0.92 }}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-plum-950 ring-1 ring-plum-950/15"
        style={{
          boxShadow: active
            ? "0 18px 32px -20px rgba(29,15,51,.65)"
            : "0 10px 24px -20px rgba(29,15,51,.5)",
        }}
        aria-label={`Peluang tersimpan: ${portal.name}`}
      >
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <OpportunityScene category={portal.category} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160A2E] via-[#1D0F33]/35 to-[#160A2E]/10"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4">
          <div className="min-w-0">
            <p
              title={portal.category}
              className="truncate text-[10px] font-extrabold uppercase tracking-[0.12em] text-white"
              style={{ color: theme.accent }}
            >
              {SHORT_LABEL[portal.category] ?? portal.category}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-white/75">
              {portal.checkCount > 0 ? `${portal.checkCount}x dicek` : "Belum dicek"}
            </p>
          </div>
          <button
            onClick={() => togglePortalBookmark(portal.id)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#160A2E]/55 text-white transition-colors hover:bg-[#160A2E]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={`Hapus ${portal.name} dari peluang tersimpan`}
            title="Tersimpan — klik untuk melepas"
          >
            <Bookmark className="h-[17px] w-[17px] fill-white" strokeWidth={2.2} />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white/70">
            {portal.tags[0] ?? "Peluang"}
          </p>
          <h3 className="line-clamp-2 min-h-[48px] font-display text-[19px] font-extrabold leading-[1.16] tracking-tight text-white">
            {portal.name}
          </h3>
          <p className="mt-2 text-[10.5px] font-medium text-white/70">
            {portal.lastCheckedAt ? formatChecked(portal.lastCheckedAt) : "Sumber belum dicek"}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <button
              ref={detailsTriggerRef}
              onClick={() => setExpanded(true)}
              aria-haspopup="dialog"
              aria-expanded={expanded}
              aria-label={`Lihat detail ${portal.name}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/50 bg-white/10 px-3 text-[12px] font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Lihat detail
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </button>
            <a
              href={portal.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => markPortalChecked(portal.id)}
              aria-label={`Buka portal ${portal.name}`}
              title={`Buka Portal — ${portal.name}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-coral-strong text-white transition-colors hover:bg-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={2.3} />
            </a>
          </div>
        </div>
      </motion.article>

      {expanded && createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setExpanded(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(false)}
              className="absolute inset-0 bg-[#110820]/75 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              ref={detailsPanelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`opportunity-title-${portal.id}`}
              aria-describedby={`opportunity-note-${portal.id}`}
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="relative z-10 grid max-h-[84vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-plum-950 text-white shadow-[0_28px_90px_-28px_rgba(0,0,0,.8)] md:grid-cols-[0.78fr_1.22fr]"
            >
              <div className="relative hidden min-h-[420px] overflow-hidden md:block" aria-hidden="true">
                <OpportunityScene category={portal.category} className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160A2E] via-[#160A2E]/20 to-transparent" />
                <p className="absolute bottom-6 left-6 right-6 text-[11px] font-extrabold uppercase tracking-[0.12em]" style={{ color: theme.accent }}>
                  {portal.category}
                </p>
              </div>
              <div className="relative max-h-[84vh] overflow-y-auto p-5 sm:p-7">
                <button
                  ref={closeButtonRef}
                  onClick={() => setExpanded(false)}
                  aria-label="Tutup detail peluang"
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-5 w-5" />
                </button>
                <p className="pr-14 text-[10px] font-extrabold uppercase tracking-[0.14em]" style={{ color: theme.accent }}>
                  {portal.category} · Kanal peluang
                </p>
                <h2 id={`opportunity-title-${portal.id}`} className="mt-3 pr-10 font-display text-[25px] font-extrabold leading-tight tracking-tight sm:text-[30px]">
                  {portal.name}
                </h2>
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.08em] text-white/55">
                  Kenapa kanal ini disimpan
                </p>
                <p id={`opportunity-note-${portal.id}`} className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-white/90">
                  {portal.strategicNote || "Belum ada catatan strategi untuk kanal ini."}
                </p>
                {portal.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {portal.tags.map((tag) => (
                      <span key={tag} className="border-l-2 px-2.5 py-1 text-[11px] font-semibold text-white/80" style={{ borderColor: theme.accent }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-6 border-t border-white/15 pt-4 text-[12px] text-white/65">
                  <p className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} strokeWidth={2.5} />
                    <span>{formatChecked(portal.lastCheckedAt)}{portal.checkCount > 0 ? ` · ${portal.checkCount}x dicek` : ""}</span>
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => markPortalChecked(portal.id)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-coral-strong px-4 text-[13px] font-bold text-white transition-colors hover:bg-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Buka portal
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                  </a>
                  <button
                    onClick={() => togglePortalBookmark(portal.id)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-4 text-[13px] font-semibold text-white/85 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Bookmark className="h-4 w-4" />
                    Hapus dari tersimpan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </>
  );
};

export const OpportunityCarousel: React.FC = () => {
  const { state } = useApp();
  const reduceMotion = useReducedMotion();
  const saved = useMemo(() => state.portals.filter((p) => p.isBookmarked), [state.portals]);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const slide = el.querySelector<HTMLElement>("[data-slide]");
      const track = el.querySelector<HTMLElement>("[data-track]");
      if (slide && track && slide.offsetWidth > 0) {
        setStep(slide.offsetWidth);
        setMaxIndex(Math.max(0, Math.ceil((track.scrollWidth - el.clientWidth) / slide.offsetWidth)));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [saved.length]);

  const go = (dir: number) => {
    if (saved.length === 0) return;
    setIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)));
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
    <div className="relative">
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
          dragConstraints={{ left: -maxIndex * step, right: 0 }}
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
              className="w-[78%] shrink-0 pr-4 min-[480px]:w-[52%] sm:w-[46%] xl:w-[47%]"
            >
              <OpportunityCard portal={portal} active={i === index} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          {Array.from({ length: dotCount }).map((_, i) => {
            const target = dotCount === 1 ? 0 : Math.round((i / (dotCount - 1)) * maxIndex);
            const active = target === index;
            return (
              <button
                key={i}
                onClick={() => setIndex(target)}
                aria-label={`Ke peluang ${target + 1}: ${saved[target]?.name ?? saved[saved.length - 1]?.name}`}
                aria-current={active}
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    active ? "h-2.5 w-5 bg-brand" : "h-2 w-2 bg-lavender-300 hover:bg-brand-soft"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold tabular-nums text-ink-muted">{index + 1} / {saved.length}</span>
          <button
            onClick={() => go(-1)}
            disabled={index === 0}
            className="grid h-10 w-10 place-items-center rounded-lg border border-lavender-200 bg-white text-plum-900 transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Peluang sebelumnya"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.4} />
          </button>
          <button
            onClick={() => go(1)}
            disabled={index >= maxIndex}
            className="grid h-10 w-10 place-items-center rounded-lg border border-lavender-200 bg-white text-plum-900 transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Peluang berikutnya"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Menampilkan peluang {index + 1} dari {saved.length}: {saved[index]?.name}
      </p>
    </div>
  );
};
