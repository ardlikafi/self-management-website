import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
      className="rounded-2xl border border-lavender-200/80 bg-white px-5 py-5 shadow-[0_14px_32px_-26px_rgba(41,23,71,0.45)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-start gap-4">
        <span aria-hidden className="mt-1 min-h-12 w-[3px] shrink-0 rounded-full bg-brand" />
        <div className="min-w-0 flex-1" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              custom={direction}
              initial={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? 10 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? -10 : 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-serif text-[20px] font-normal leading-[1.35] text-plum-900 sm:text-[22px]">
                {quote.text}
              </p>
              <footer className="mt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                {quote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 flex-col gap-1">
          <button
            onClick={() => go(-1)}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-muted transition-colors hover:bg-lavender-50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Kutipan sebelumnya"
            title="Kutipan sebelumnya"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          </button>
          <button
            onClick={() => go(1)}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-muted transition-colors hover:bg-lavender-50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Kutipan berikutnya"
            title="Kutipan berikutnya"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-lavender-100 pt-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-light">
        <span>Kutipan pilihan</span>
        <span className="font-mono tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};
