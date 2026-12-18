import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { quotes } from "../../data/quotes";

const ROTATE_MS = 7000;

export const QuoteRotator: React.FC = () => {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const timer = useRef<number | null>(null);

  const go = useCallback((dir: number) => {
    setState(([i]) => [(i + dir + quotes.length) % quotes.length, dir]);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    timer.current = window.setInterval(() => go(1), ROTATE_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, reduceMotion, go, index]);

  const quote = quotes[index];

  return (
    <div
      className="relative overflow-hidden rounded-[1.4rem] border border-lavender-200 bg-gradient-to-r from-lavender-50 via-white to-lavender-50 px-5 py-4 shadow-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span aria-hidden className="absolute -left-1 top-1 select-none font-display text-[64px] font-black leading-none text-coral/70">
        &ldquo;
      </span>
      <div className="relative flex items-center gap-3 pl-8">
        <div className="min-h-[58px] flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              custom={direction}
              initial={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? 18 : -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? -18 : 18 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display text-[19px] font-extrabold italic leading-snug text-plum-900">
                {quote.text}
              </p>
              <footer className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
                — {quote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-1.5">
          <button
            onClick={() => go(1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-lavender-200 bg-white/80 text-brand transition-transform hover:rotate-45"
            aria-label="Kutipan berikutnya"
            title="Kutipan berikutnya"
          >
            <RefreshCw className="h-4 w-4" strokeWidth={2.2} />
          </button>
          <button
            onClick={() => go(-1)}
            className="grid h-7 w-7 place-items-center rounded-full text-ink-muted transition-colors hover:bg-white hover:text-brand"
            aria-label="Kutipan sebelumnya"
            title="Kutipan sebelumnya"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <div className="relative mt-2 flex items-center gap-1.5 pl-8" aria-hidden>
        {quotes.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-brand" : "w-1.5 bg-lavender-300"
            }`}
          />
        ))}
        <ArrowRight className="ml-auto h-3.5 w-3.5 text-ink-light" aria-hidden />
      </div>
    </div>
  );
};
