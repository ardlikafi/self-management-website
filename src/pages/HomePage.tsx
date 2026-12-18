import React, { useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Compass,
  Gift,
  Play,
  Plus,
  Search,
  Sun,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { QuoteRotator } from "../components/home/QuoteRotator";
import { OpportunityCarousel } from "../components/home/OpportunityCarousel";
import { BentoGrid } from "../components/home/BentoGrid";
import { LivingWorkspaceCard } from "../components/home/LivingWorkspace";
import { SparkleMarks } from "../components/home/artwork";

function greetingForHour(hour: number): string {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}

function scrollToId(id: string, focusSelector?: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
  if (focusSelector) {
    window.setTimeout(
      () => el?.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true }),
      450
    );
  }
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const HomePage: React.FC = () => {
  const { state } = useApp();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const now = useMemo(() => new Date(), []);
  const greeting = greetingForHour(now.getHours());
  const dateLabel = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const captureCount = state.captures?.length ?? 0;
  const savedCount = state.portals.filter((p) => p.isBookmarked).length;

  useEffect(() => {
    if (location.hash === "#quick-capture") {
      const timer = window.setTimeout(() => scrollToId("quick-capture", "input"), 350);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* ambient lavender wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 right-[6%] h-80 w-80 rounded-full bg-lavender-200/60 blur-3xl" />
        <div className="absolute left-[30%] top-[380px] h-64 w-64 rounded-full bg-peach/50 blur-3xl" />
        <div className="absolute bottom-32 left-[2%] h-64 w-64 rounded-full bg-mint-pale/60 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 pt-5 sm:px-7 lg:pb-16 lg:pt-6 xl:px-9">
        {/* ===== Top bar ===== */}
        <header className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
            <CalendarDays className="h-[18px] w-[18px] text-ink-muted" strokeWidth={2} />
            {dateLabel}
          </p>
          <span aria-hidden className="hidden h-5 w-px bg-lavender-300 sm:block" />
          <p className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
            <Sun className="h-[18px] w-[18px] text-brand" strokeWidth={2.2} />
            {greeting}, Ardli!
            <span aria-hidden className="text-brand">✦</span>
          </p>

          <div className="ml-auto flex items-center gap-2.5">
            <button
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              className="flex min-h-11 w-[340px] max-w-[52vw] items-center gap-2.5 rounded-full border border-border-hairline bg-white px-4 text-left text-[13px] text-ink-light shadow-card transition-colors hover:border-lavender-300"
              aria-label="Cari tugas, peluang, proyek, atau catatan"
            >
              <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={2.2} />
              <span className="min-w-0 flex-1 truncate">Cari tugas, peluang, proyek...</span>
              <kbd className="hidden shrink-0 rounded-md bg-lavender-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted sm:block">
                ⌘ K
              </kbd>
            </button>
            <button
              onClick={() => scrollToId("quick-capture", "input")}
              className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border-hairline bg-white text-ink shadow-card transition-transform hover:scale-105"
              aria-label={`Inbox tangkapan, ${captureCount} item`}
            >
              <Bell className="h-5 w-5" strokeWidth={2} />
              {captureCount > 0 && (
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-coral-strong ring-2 ring-white" aria-hidden />
              )}
            </button>
            <Link
              to="/roadmap"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border-hairline bg-white text-ink shadow-card transition-transform hover:scale-105"
              aria-label="Lihat roadmap dan target"
            >
              <Gift className="h-5 w-5" strokeWidth={2} />
            </Link>
          </div>
        </header>

        {/* ===== Hybrid hero ===== */}
        <section className="relative mt-6 grid items-start gap-10 xl:mt-4 xl:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] xl:gap-7">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-[22%] top-[72px] z-0 hidden w-[310px] opacity-90 xl:block"
          >
            <img
              src="/assets/opportunity-os/hero-creator.webp"
              alt=""
              width={440}
              height={293}
              loading="eager"
              decoding="async"
              className="w-full object-contain drop-shadow-[0_24px_36px_rgba(92,53,190,0.25)] [mask-image:radial-gradient(ellipse_92%_92%_at_50%_50%,black_72%,transparent_100%)]"
            />
          </motion.div>

          <div className="relative z-10 min-w-0 xl:pr-8">
            <motion.h1
              {...fadeUp(0.05)}
              className="font-display text-[42px] font-extrabold leading-[1.04] tracking-tight text-plum-900 sm:text-[54px] xl:text-[56px]"
            >
              Hari ini,
              <br />
              <span className="relative inline-block italic text-brand">
                mulai dari mana?
                <svg
                  aria-hidden
                  viewBox="0 0 220 14"
                  className="absolute -bottom-2 left-0 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 10 C 60 2, 160 2, 216 8"
                    stroke="#A87FEE"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              today?
              <SparkleMarks className="mb-8 ml-2 inline-block h-7 w-10 align-middle" />
            </motion.h1>

            <motion.p
              {...fadeUp(0.14)}
              className="mt-5 max-w-[335px] text-[15px] leading-relaxed text-ink-muted"
            >
              Aku bantu merapikan prioritas, mencatat ide, dan menyiapkan langkah berikutnya—agar
              urusan kerja dan rencana pribadimu tidak menumpuk di kepala.
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="mt-6 max-w-[500px]">
              <QuoteRotator />
            </motion.div>

            <motion.div {...fadeUp(0.34)} className="mt-6 flex flex-wrap items-center gap-2">
              <button
                onClick={() => scrollToId("quick-capture", "input")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#A855F7] whitespace-nowrap px-4 font-display text-[13px] font-bold text-white shadow-pop transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Plus className="h-4.5 w-4.5 h-[18px] w-[18px]" strokeWidth={2.6} />
                Catat ide atau tugas
              </button>
              <Link
                to="/discover"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender-200 bg-white whitespace-nowrap px-3.5 font-display text-[13px] font-bold text-plum-900 shadow-card transition-colors hover:border-brand hover:text-brand"
              >
                <Compass className="h-[18px] w-[18px]" strokeWidth={2.1} />
                Jelajahi Peluang
              </Link>
              <button
                onClick={() => scrollToId("today-focus")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender-200 bg-white whitespace-nowrap px-3.5 font-display text-[13px] font-bold text-plum-900 shadow-card transition-colors hover:border-brand hover:text-brand"
              >
                <Play className="h-4 w-4 fill-current" strokeWidth={2.2} />
                Buka fokus hari ini
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 min-w-0 xl:pl-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display text-[22px] font-extrabold tracking-tight text-plum-900">
                  <Zap className="h-5 w-5 fill-lavender-300 text-brand" strokeWidth={1.8} />
                  Peluang untuk ditinjau
                </h2>
                <p className="mt-0.5 text-[13px] text-ink-muted">
                  {savedCount} sumber yang kamu simpan. Buka detailnya untuk memilih langkah berikutnya.
                </p>
              </div>
              <Link
                to="/discover"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1.5 text-[13px] font-bold text-brand transition-colors hover:bg-lavender-50"
              >
                Lihat Semua
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
            <div className="mt-2">
              <OpportunityCarousel />
            </div>
          </motion.div>
        </section>

        {/* ===== Living Workspace (mobile/tablet; desktop ada di sidebar) ===== */}
        <section className="relative z-10 mt-8 lg:hidden" aria-label="Living Workspace">
          <LivingWorkspaceCard variant="light" compact />
        </section>

        {/* ===== Bento ===== */}
        <section className="relative z-10 mt-8" aria-label="Ruang kerja">
          <BentoGrid />
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-lavender-200/70 pt-5 text-[12px] font-semibold text-ink-light">
          <span>LifeOS · Personal Life OS · Ardli Kafi</span>
          <span>Data tersinkron di akunmu. Kamu juga bisa mengekspor salinan dari menu Arsip &amp; Cadangan.</span>
        </footer>
      </div>
    </motion.div>
  );
};
