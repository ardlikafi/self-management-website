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

const CATEGORY_ART: Record<string, { src: string; chip: string; badge: string }> = {
  "Mainstream Indo": {
    src: "/assets/opportunity-os/opportunity-career.svg",
    chip: "bg-lavender-100 text-brand-strong",
    badge: "bg-mint text-white",
  },
  "Corporate Jatim & ATS": {
    src: "/assets/opportunity-os/opportunity-corporate.svg",
    chip: "bg-lavender-100 text-brand-strong",
    badge: "bg-mint text-white",
  },
  "Freelance Lokal": {
    src: "/assets/opportunity-os/opportunity-income.svg",
    chip: "bg-coral-pale text-[#C24E33]",
    badge: "bg-coral-strong text-white",
  },
  "Freelance Global": {
    src: "/assets/opportunity-os/opportunity-remote.svg",
    chip: "bg-mint-pale text-mint",
    badge: "bg-brand text-white",
  },
  "AI & Remote Tech": {
    src: "/assets/opportunity-os/opportunity-ai.svg",
    chip: "bg-lavender-100 text-brand-strong",
    badge: "bg-plum-900 text-white",
  },
  Web3: {
    src: "/assets/opportunity-os/opportunity-web3.svg",
    chip: "bg-[#F3E2FB] text-[#86198F]",
    badge: "bg-[#86198F] text-white",
  },
  "Underground & Komunitas": {
    src: "/assets/opportunity-os/opportunity-community.svg",
    chip: "bg-coral-pale text-[#C24E33]",
    badge: "bg-mint text-white",
  },
};

const FALLBACK = {
  src: "/assets/opportunity-os/opportunity-creative.svg",
  chip: "bg-lavender-100 text-brand-strong",
  badge: "bg-mint text-white",
};

function formatChecked(iso?: string): string {
  if (!iso) return "Belum pernah dicek dari sini";
  const d = new Date(iso);
  return `Terakhir dicek ${d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;
}

const OpportunityCard: React.FC<{ portal: JobPortal; tilt: boolean }> = ({ portal, tilt }) => {
  const { togglePortalBookmark, markPortalChecked } = useApp();
  const [expanded, setExpanded] = useState(false);
  const art = CATEGORY_ART[portal.category] ?? FALLBACK;

  return (
    <motion.article
      whileHover={{ y: -4, rotate: tilt ? -0.6 : 0.6 }}
      transition={{ duration: 0.22 }}
      className="relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border-hairline bg-white p-3 shadow-card"
      aria-label={`Peluang tersimpan: ${portal.name}`}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={art.src}
          alt=""
          draggable={false}
          className="h-[104px] w-full select-none object-cover"
        />
        <span
          className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${art.badge}`}
        >
          Tersimpan
        </span>
        <button
          onClick={() => togglePortalBookmark(portal.id)}
          className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-brand shadow-card transition-transform hover:scale-105 active:scale-95"
          aria-label={`Hapus ${portal.name} dari peluang tersimpan`}
          title="Tersimpan — klik untuk melepas"
        >
          <Bookmark className="h-4 w-4 fill-brand" strokeWidth={2.2} />
        </button>
      </div>

      <h3 className="mt-3 line-clamp-2 min-h-[42px] font-display text-[16px] font-extrabold leading-tight text-plum-900">
        {portal.name}
      </h3>
      <p className="mt-0.5 truncate text-[12px] font-medium text-ink-muted">{portal.category}</p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${art.chip}`}>
          {portal.tags[0] ?? "Peluang"}
        </span>
        {portal.tags[1] && (
          <span className="rounded-full bg-lavender-50 px-2.5 py-1 text-[10.5px] font-bold text-ink-muted">
            {portal.tags[1]}
          </span>
        )}
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-1.5 rounded-xl bg-lavender-50 p-3 text-[12px] leading-relaxed text-ink-muted">
              <p className="line-clamp-3">{portal.strategicNote}</p>
              <p className="flex items-center gap-1.5 font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-mint" strokeWidth={2.5} />
                {formatChecked(portal.lastCheckedAt)}
                {portal.checkCount > 0 && <span>· {portal.checkCount}x dicek</span>}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto flex items-center gap-2 pt-3.5">
        <a
          href={portal.url}
          target="_blank"
          rel="noreferrer"
          onClick={() => markPortalChecked(portal.id)}
          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand px-2 text-[12.5px] font-bold text-white shadow-pop transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Buka Portal
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </a>
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex min-h-10 items-center gap-0.5 whitespace-nowrap rounded-full border border-lavender-200 px-2.5 text-[12.5px] font-bold text-plum-900 transition-colors hover:border-brand hover:text-brand"
        >
          Detail
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
            strokeWidth={2.5}
          />
        </button>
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
      <div className="flex min-h-[280px] flex-col items-start justify-center rounded-[1.4rem] border-2 border-dashed border-lavender-300 bg-white/70 p-7">
        <img
          src="/assets/opportunity-os/opportunity-creative.svg"
          alt=""
          className="h-28 w-44 rounded-2xl object-cover"
        />
        <h3 className="mt-4 font-display text-xl font-extrabold text-plum-900">
          Belum ada peluang tersimpan
        </h3>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-muted">
          Tandai portal yang menarik dengan ikon bookmark, nanti kanal pilihanmu muncul di sini.
        </p>
        <Link
          to="/portal"
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand px-5 text-sm font-bold text-white shadow-pop transition-transform hover:-translate-y-0.5"
        >
          <Compass className="h-4 w-4" strokeWidth={2.2} />
          Jelajahi Portal Peluang
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </Link>
      </div>
    );
  }

  const dotCount = Math.min(saved.length, 8);

  return (
    <div className="relative ml-2">
      <div
        ref={viewportRef}
        className="overflow-hidden py-2"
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
              className="w-[80%] shrink-0 pr-4 min-[480px]:w-[52%] xl:w-[40%]"
            >
              <OpportunityCard portal={portal} tilt={i % 2 === 0} />
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={() => go(-1)}
        className="absolute -left-9 top-[42%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-plum-900 shadow-lift transition-transform hover:scale-105 active:scale-95"
        aria-label="Peluang sebelumnya"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={2.4} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute -right-2 top-[42%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-plum-900 shadow-lift transition-transform hover:scale-105 active:scale-95"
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
              className="grid h-6 w-6 place-items-center"
            >
              <span
                className={`rounded-full transition-all duration-300 ${
                  active ? "h-2.5 w-2.5 bg-brand" : "h-2 w-2 bg-lavender-300 hover:bg-brand-soft"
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
