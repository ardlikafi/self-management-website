import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { quotes } from "../../data/quotes";

const ROTATE_MS = 12000;

export const QuoteRotator: React.FC = () => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const quote = quotes[index];

  useEffect(() => {
    if (quotes.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % quotes.length),
      ROTATE_MS
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Kutipan pilihan"
      aria-live="polite"
      className="relative overflow-hidden border-l-[3px] border-[#2447F9] bg-[#111827] px-5 py-5 text-white sm:px-6"
    >
      <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-3">
        <span aria-hidden className="font-display text-[58px] leading-[0.8] text-[#3D58FF]">“</span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9D4FF]">Kutipan pilihan</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
            >
              <p className="mt-2 font-display text-[18px] font-normal leading-[1.4] text-white sm:text-[20px]">
                {quote.text}
              </p>
              <footer className="mt-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[#E5E9F2]">
                {quote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
