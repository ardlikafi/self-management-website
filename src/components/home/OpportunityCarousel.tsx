import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Compass,
  ExternalLink,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { JobPortal } from "../../types";
import { OpportunityScene } from "./opportunityScenes";
import { getOpportunityGuidance } from "../../lib/opportunityGuidance";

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

const OpportunityCard: React.FC<{ portal: JobPortal; active: boolean }> = ({ portal, active }) => {
  const { togglePortalBookmark, markPortalChecked } = useApp();
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.article
      animate={{ opacity: active ? 1 : 0.92 }}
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
      transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200 relative aspect-[3/4] overflow-hidden rounded-2xl bg-plum-950 ring-1 ring-plum-950/15"
      style={{ boxShadow: active ? "0 18px 32px -20px rgba(29,15,51,.65)" : "0 10px 24px -20px rgba(29,15,51,.5)" }}
      aria-label={`Peluang tersimpan ${portal.name}. Klik kartu atau tekan Enter untuk membalik.`}
      tabIndex={0}
    >
      <motion.div
        className="preserve-3d absolute inset-0"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
      <div aria-hidden={flipped} ref={(node) => node?.toggleAttribute("inert", flipped)} className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute inset-0" aria-hidden="true"><OpportunityScene category={portal.category} className="h-full w-full transition-transform duration-500 motion-reduce:transition-none" /></div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160A2E] via-[#1D0F33]/35 to-[#160A2E]/10" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4">
          <div className="min-w-0"><p title={portal.category} className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-lavender-200">{SHORT_LABEL[portal.category] ?? portal.category}</p><p className="mt-1 text-[11px] font-medium text-white/75">{portal.checkCount > 0 ? `${portal.checkCount}x dibuka` : "Belum dibuka"}</p></div>
          <button onClick={() => togglePortalBookmark(portal.id)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-plum-950/55 text-white transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label={`Hapus ${portal.name} dari peluang tersimpan`} title="Tersimpan — klik untuk melepas"><Bookmark className="h-[17px] w-[17px] fill-white" strokeWidth={2.2} /></button>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/70">{portal.tags[0] ?? "Kanal untuk ditinjau"}</p>
          <h3 className="line-clamp-2 min-h-[48px] font-display text-[19px] font-bold leading-[1.16] tracking-tight text-white">{portal.name}</h3>
          <p className="mt-2 text-[11px] font-medium text-white/70">{portal.lastCheckedAt ? formatChecked(portal.lastCheckedAt) : "Sumber belum dicek"}</p>
          <div className="mt-4 flex items-center gap-2">
            <button onClick={() => setFlipped(true)} aria-pressed={flipped} aria-label={`Balik kartu untuk melihat catatan ${portal.name}`} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Baca catatan <ArrowUpRight className="h-3.5 w-3.5" /></button>
            <a href={portal.url} target="_blank" rel="noreferrer" onClick={() => markPortalChecked(portal.id)} aria-label={`Buka portal ${portal.name}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ExternalLink className="h-4 w-4" strokeWidth={2.3} /></a>
          </div>
        </div>
      </div>
      <div aria-hidden={!flipped} ref={(node) => node?.toggleAttribute("inert", !flipped)} className="backface-hidden rotate-y-180 absolute inset-0 overflow-y-auto rounded-2xl bg-plum-950 p-4 text-white sm:p-5">
        <div className="flex items-start justify-between gap-2"><div><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-lavender-300">Catatan peluang</p><h3 className="mt-2 font-display text-[18px] font-bold leading-tight">{portal.name}</h3></div><button onClick={() => setFlipped(false)} aria-label="Balik kartu ke depan" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ArrowUpRight className="h-4 w-4 rotate-[-135deg]" /></button></div>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.1em] text-lavender-300">Arahan untukmu</p>
        <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-white/90">{portal.strategicNote || "Tambahkan catatan tentang alasan kamu menyimpan sumber ini dan hal yang ingin kamu periksa."}</p>
        <div className="mt-3 rounded-xl bg-white/[0.08] p-3"><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-lavender-300">Saran langkah berikutnya</p><p className="mt-1.5 text-[12px] leading-relaxed text-white/85">{getOpportunityGuidance(portal.category)}</p></div>
        {portal.tags.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{portal.tags.map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-lavender-100">{tag}</span>)}</div>}
        <div className="mt-4 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/65"><CheckCircle2 className="mr-1 inline h-3.5 w-3.5 text-lavender-300" />{formatChecked(portal.lastCheckedAt)}{portal.checkCount > 0 ? ` · ${portal.checkCount}x dibuka` : ""}</div>
        <div className="mt-3 flex flex-wrap gap-2"><a href={portal.url} target="_blank" rel="noreferrer" onClick={() => markPortalChecked(portal.id)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand px-3.5 text-[11px] font-semibold text-white hover:bg-brand-strong">Buka sumber <ArrowUpRight className="h-3.5 w-3.5" /></a><button onClick={() => setFlipped(false)} className="min-h-10 rounded-full px-3 text-[11px] font-semibold text-lavender-200 hover:bg-white/10">Kembali</button></div>
      </div>
      </motion.div>
    </motion.article>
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
    const next = Math.min(maxIndex, Math.max(0, index + dir));
    setIndex(next);
    viewportRef.current?.scrollTo({
      left: next * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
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
            className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gradient-to-br from-coral to-coral-strong px-5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(109,40,217,0.3),inset_0_1px_0_rgba(255,255,255,0.55)] ring-1 ring-white/50 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
        className="no-scrollbar snap-x snap-mandatory touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 rounded-[1.4rem]"
        onScroll={(event) => {
          if (step > 0) setIndex(Math.min(maxIndex, Math.round(event.currentTarget.scrollLeft / step)));
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel peluang tersimpan. Geser dua jari di trackpad, swipe di layar sentuh, atau gunakan tombol panah."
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
        <div data-track className="flex">
          {saved.map((portal, i) => (
            <div
              key={portal.id}
              data-slide
              className="w-[78%] shrink-0 snap-start pr-4 min-[480px]:w-[52%] sm:w-[46%] xl:w-[47%]"
            >
              <OpportunityCard portal={portal} active={i === index} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          {Array.from({ length: dotCount }).map((_, i) => {
            const target = dotCount === 1 ? 0 : Math.round((i / (dotCount - 1)) * maxIndex);
            const active = target === index;
            return (
              <button
                key={i}
                onClick={() => { setIndex(target); viewportRef.current?.scrollTo({ left: target * step, behavior: reduceMotion ? "auto" : "smooth" }); }}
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
