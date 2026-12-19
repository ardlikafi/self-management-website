import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Shared page primitives: cool surfaces, blue actions, violet as a secondary accent. */

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#2447F9] px-5 text-[14px] font-medium text-white transition hover:bg-[#1D38C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:saturate-75";
export const btnSoft =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#B7B9EC] bg-[#E9E7FA] px-4 text-[13.5px] font-semibold text-[#373293] transition hover:border-[#7773D7] hover:bg-[#DAD8F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2 disabled:opacity-40";
export const inputCls =
  "min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#212529] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20";
export const cardCls =
  "rounded-[16px] border border-[#111827]/[0.08] bg-white shadow-[0_1px_2px_rgba(37,39,72,.04),0_10px_28px_-18px_rgba(70,83,194,.18)]";

export const PageHero: React.FC<{
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  desc: string;
  stats?: { n: React.ReactNode; label: string }[];
  children?: React.ReactNode;
  variant?: "plum" | "paper";
  backgroundImage?: string;
}> = ({ eyebrow, title, desc, stats, children, backgroundImage, variant = "plum" }) => {
  const reduceMotion = useReducedMotion();
  const paper = variant === "paper";
  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={paper ? { backgroundColor: "#F6F8FD" } : undefined}
      className={paper
        ? "relative overflow-hidden rounded-[20px] border border-[#E0E6F1] text-[#242744] shadow-[0_1px_2px_rgba(37,39,72,.04),0_12px_30px_-20px_rgba(37,39,72,.14)]"
        : "relative overflow-hidden rounded-[18px] border border-[#202344]/35 bg-[#202344] text-white shadow-[0_1px_2px_rgba(37,39,72,.05),0_10px_28px_-14px_rgba(70,83,194,.20)]"}
    >
      {!paper && <div className="absolute inset-y-0 left-0 w-[3px] bg-[#2447F9]" aria-hidden="true" />}
      {backgroundImage && (
        <img src={backgroundImage} alt="" aria-hidden="true" decoding="async" className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2 object-cover object-center opacity-20 sm:opacity-25" />
      )}
      <div className="relative z-10 p-6 sm:p-8 lg:p-9">
        <p className={paper
          ? "flex items-center gap-2 text-[13px] font-medium text-[#34364A]"
          : "flex items-center gap-2 text-[12px] font-semibold text-lavender-300"}>{eyebrow}</p>
        <h1 className={paper
          ? "mt-3 max-w-[24ch] text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] sm:text-[46px]"
          : "mt-3 max-w-[18ch] text-[36px] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-[50px]"}>{title}</h1>
        <p className={paper
          ? "mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#34364A]"
          : "mt-3 max-w-[54ch] text-base leading-relaxed text-[#E5EAF7]"}>{desc}</p>
        {children}
        {stats && stats.length > 0 && (
          <dl className={paper
            ? "mt-6 grid max-w-xl grid-cols-3 gap-4 border-t border-[#242744]/10 pt-4"
            : "mt-6 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-4"}>
            {stats.map((s, i) => (
              <div key={s.label} className={i ? (paper ? "border-l border-[#242744]/10 pl-4 sm:pl-6" : "border-l border-white/15 pl-4 sm:pl-6") : ""}>
                <dd className={paper ? "text-[26px] font-semibold leading-none tabular-nums text-[#242744]" : "text-[28px] font-medium leading-none tabular-nums"}>{s.n}</dd>
                <dt className={paper ? "mt-1 text-[13px] text-[#34364A]" : "mt-1 text-[13px] text-[#C9D0E6]"}>{s.label}</dt>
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
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${pct} persen`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E5E9F2" strokeWidth="9" />
        <circle
          cx="50" cy="50" r={r} fill="none" stroke="#2447F9" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c}
          style={{ transition: "stroke-dashoffset .45s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center gap-px font-semibold tabular-nums tracking-tight text-[#242744]" style={{ fontSize: size * 0.27 }}>
        {pct}<small className="mb-[0.06em] font-medium text-[#68708A]" style={{ fontSize: size * 0.15 }}>%</small>
      </span>
    </div>
  );
};

export const EmptyState: React.FC<{ title: string; desc: string; children?: React.ReactNode }> = ({ title, desc, children }) => (
  <div className={`${cardCls} px-6 py-10 text-center`}>
    <h2 className="text-lg font-semibold text-[#111827]">{title}</h2>
    <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] font-light leading-relaxed text-[#34364A]">{desc}</p>
    {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
  </div>
);
