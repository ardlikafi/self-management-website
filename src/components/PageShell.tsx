import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Bahasa visual final Modul 3-5: plum/violet/lavender, Inter yang tegas,
   teks pendukung thin 300, tombol Soft Pill, hairline, shadow sangat tipis. */

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5B21B6] px-5 text-[14px] font-medium text-white transition hover:bg-[#4C1D9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2 disabled:opacity-40";
export const btnSoft =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E6DFF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2 disabled:opacity-40";
export const inputCls =
  "min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20";
export const cardCls =
  "rounded-[16px] border border-[#231637]/[0.08] bg-white shadow-[0_1px_2px_rgba(30,15,56,.04),0_10px_28px_-18px_rgba(91,33,182,.18)]";

export const PageHero: React.FC<{
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  desc: string;
  stats?: { n: React.ReactNode; label: string }[];
  children?: React.ReactNode;
  variant?: "plum" | "paper";
}> = ({ eyebrow, title, desc, stats, children, variant = "plum" }) => {
  const reduceMotion = useReducedMotion();
  const paper = variant === "paper";
  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={paper
        ? "relative overflow-hidden rounded-[20px] border border-[#E5DED4] text-[#24162F] shadow-[0_1px_2px_rgba(30,15,56,.04),0_12px_30px_-20px_rgba(36,22,47,.18)]"
        : "relative overflow-hidden rounded-[18px] border border-[#1E0F38]/35 bg-[#1E0F38] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"}
    >
      {paper && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: "radial-gradient(ellipse at 91% 8%, rgba(135,75,236,.13), transparent 34%), linear-gradient(118deg, #F5F0E8 0%, #F2EEE7 58%, #EEE8F8 100%)" }}
        />
      )}
      {!paper && <div className="absolute inset-y-0 left-0 w-[3px] bg-[#874BEC]" aria-hidden="true" />}
      <div className="p-6 sm:p-8 lg:p-9">
        <p className={paper
          ? "flex items-center gap-2 text-[13px] font-medium text-[#6D6278]"
          : "flex items-center gap-2 text-[12px] font-semibold text-lavender-300"}>{eyebrow}</p>
        <h1 className={paper
          ? "mt-3 max-w-[24ch] text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] sm:text-[46px]"
          : "mt-3 max-w-[18ch] text-[36px] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-[50px]"}>{title}</h1>
        <p className={paper
          ? "mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#625A69]"
          : "mt-3 max-w-[54ch] text-base leading-relaxed text-[#E9E3F7]"}>{desc}</p>
        {children}
        {stats && stats.length > 0 && (
          <dl className={paper
            ? "mt-6 grid max-w-xl grid-cols-3 gap-4 border-t border-[#24162F]/10 pt-4"
            : "mt-6 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-4"}>
            {stats.map((s, i) => (
              <div key={s.label} className={i ? (paper ? "border-l border-[#24162F]/10 pl-4 sm:pl-6" : "border-l border-white/15 pl-4 sm:pl-6") : ""}>
                <dd className={paper ? "text-[26px] font-semibold leading-none tabular-nums text-[#24162F]" : "text-[28px] font-medium leading-none tabular-nums"}>{s.n}</dd>
                <dt className={paper ? "mt-1 text-[13px] text-[#6D6278]" : "mt-1 text-[13px] text-[#CFC6E4]"}>{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </motion.header>
  );
};

/* Progress ring with a clearer percentage and a quieter track. */
export const ThinRing: React.FC<{ progress: number; size?: number; label: string }> = ({ progress, size = 64, label }) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  const r = 43;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${pct} persen`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E9E1F3" strokeWidth="7" />
        <circle
          cx="50" cy="50" r={r} fill="none" stroke="#874BEC" strokeWidth="7" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c}
          style={{ transition: "stroke-dashoffset .45s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center gap-px font-semibold tabular-nums tracking-tight text-[#24162F]" style={{ fontSize: size * 0.27 }}>
        {pct}<small className="mb-[0.06em] font-medium text-[#756B7F]" style={{ fontSize: size * 0.15 }}>%</small>
      </span>
    </div>
  );
};

export const EmptyState: React.FC<{ title: string; desc: string; children?: React.ReactNode }> = ({ title, desc, children }) => (
  <div className={`${cardCls} px-6 py-10 text-center`}>
    <h2 className="text-lg font-semibold text-[#231637]">{title}</h2>
    <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] font-light leading-relaxed text-[#4A4457]">{desc}</p>
    {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
  </div>
);
