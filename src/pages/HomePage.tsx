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
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { QuoteRotator } from "../components/home/QuoteRotator";
import { OpportunityCarousel } from "../components/home/OpportunityCarousel";
import { BentoGrid } from "../components/home/BentoGrid";
import { LivingWorkspaceCard } from "../components/home/LivingWorkspace";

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

        {/* ===== Editorial split hero ===== */}
        <section className="relative mt-5 grid items-center gap-5 xl:mt-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] xl:gap-7">
          <div className="relative z-10 min-w-0">
            <motion.div {...fadeUp(0.05)}>
              <h1 className="max-w-[620px] font-serif text-[38px] font-normal leading-[1.02] tracking-[-0.035em] text-plum-900 sm:text-[46px] xl:text-[54px]">
                Hari ini,
                <span className="block text-[#76538D]">mulai dari mana?</span>
              </h1>
            </motion.div>

            <motion.p {...fadeUp(0.12)} className="mt-4 max-w-[520px] text-[15px] leading-[1.65] text-ink-muted sm:text-[16px]">
              Aku bantu merapikan prioritas, mencatat ide, dan menyiapkan langkah berikutnya—agar
              urusan kerja dan rencana pribadimu tidak menumpuk di kepala.
            </motion.p>

            <motion.div {...fadeUp(0.2)} className="mt-4 max-w-[500px]">
              <QuoteRotator />
            </motion.div>

            <motion.div {...fadeUp(0.28)} className="mt-4 flex flex-wrap items-center gap-2">
              <button onClick={() => scrollToId("quick-capture", "input")} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-plum-900 px-5 font-display text-[13px] font-bold text-white shadow-card transition-colors hover:bg-plum-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <Plus className="h-[18px] w-[18px]" strokeWidth={2.4} />
                Catat ide atau tugas
              </button>
              <Link to="/discover" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender-200 bg-white px-4 font-display text-[13px] font-bold text-plum-900 transition-colors hover:border-brand hover:text-brand">
                <Compass className="h-[18px] w-[18px]" strokeWidth={2} />
                Jelajahi peluang
              </Link>
              <button onClick={() => scrollToId("today-focus")} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender-200 bg-white px-4 font-display text-[13px] font-bold text-plum-900 transition-colors hover:border-brand hover:text-brand">
                <Play className="h-4 w-4 fill-current" strokeWidth={2} />
                Fokus hari ini
              </button>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 min-w-0">
            <div className="flex min-h-[210px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#E6DFD3] bg-[#F1EDE4] p-2 sm:min-h-[270px] sm:p-4 xl:min-h-[320px]">
              <img src="/assets/opportunity-os/hero-creator.webp" alt="Ilustrasi ruang kerja kreatif" width={440} height={293} loading="eager" decoding="async" className="max-h-[300px] w-full object-contain mix-blend-multiply" />
            </div>
          </motion.div>
        </section>

        {/* ===== Opportunity spotlight ===== */}
        <section className="relative z-10 mt-9 border-t border-lavender-200/70 pt-6" aria-label="Peluang untuk ditinjau">
          <motion.div {...fadeUp(0.12)} className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-[620px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-ink-muted">Disimpan untuk ditinjau</p>
              <h2 className="mt-1 font-display text-[22px] font-bold tracking-tight text-plum-900 sm:text-[25px]">Peluang yang ingin kamu cek</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{savedCount} sumber tersimpan. Buka catatan untuk memilih langkah berikutnya.</p>
            </div>
            <Link to="/discover" className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-bold text-brand transition-colors hover:bg-lavender-50">
              Lihat semua <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </motion.div>
          <div className="mt-2"><OpportunityCarousel /></div>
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
          <span>King Ardli Room · Ardli Kafi</span>
          <span>Data tersinkron di akunmu. Kamu juga bisa mengekspor salinan dari menu Arsip &amp; Cadangan.</span>
        </footer>
      </div>
    </motion.div>
  );
};
