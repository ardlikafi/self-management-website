import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { quotes } from "../../data/quotes";

const ROTATE_MS = 12000;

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
      className="relative overflow-hidden rounded-2xl bg-[#24162F] px-4 py-4 text-[#F7F2E9] shadow-[0_18px_40px_-28px_rgba(29,15,51,0.6)] sm:px-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-start gap-3">
        <span aria-hidden className="mt-1 min-h-12 w-[3px] shrink-0 rounded-full bg-[#B9A2D6]" />
        <div className="min-w-0 flex-1" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              custom={direction}
              initial={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? 8 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : direction >= 0 ? -8 : 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-serif text-[18px] font-normal leading-[1.35] text-[#F7F2E9] sm:text-[20px]">
                {quote.text}
              </p>
              <footer className="mt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/65">
                {quote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 flex-col gap-1">
          <button
            onClick={() => go(-1)}
            className="grid h-8 w-8 place-items-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5ACF9]"
            aria-label="Kutipan sebelumnya"
            title="Kutipan sebelumnya"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
          <button
            onClick={() => go(1)}
            className="grid h-9 w-9 place-items-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5ACF9]"
            aria-label="Kutipan berikutnya"
            title="Kutipan berikutnya"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};
