import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, AlertTriangle, Check, ArrowRight } from "lucide-react";
import { CareerTrack } from "../../types";
import { EditorialImagePlaceholder } from "./EditorialImagePlaceholder";

interface FlipCardProps {
  track: CareerTrack;
}

export const FlipCard: React.FC<FlipCardProps> = ({ track }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      className="w-full min-h-[520px] h-full perspective-1200 cursor-pointer select-none group"
      onClick={handleCardClick}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.65,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        {/* ================= FRONT FACE (CRISP WHITE #FFFFFF) ================= */}
        <div className="absolute inset-0 backface-hidden rounded-[4px] border border-[#E5E2DC] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-ambient hover:border-[#DFDCD5]">
          <div>
            {/* Top 16:7 Visual Placeholder */}
            <div className="mb-6">
              <EditorialImagePlaceholder
                aspectRatio="16:7"
                label={`[ Visual Placeholder — 16:7 · ${track.category} ]`}
              />
            </div>

            {/* Category & Match Badge */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs uppercase tracking-wider text-[#57575F] font-sans font-semibold">
                {track.category}
              </span>
              <span className="text-xs font-sans font-medium text-[#111111] bg-[#F5F3EF] px-2.5 py-0.5 rounded-[2px] border border-[#E5E2DC]">
                Match {track.matchScore}%
              </span>
            </div>

            {/* Role Title in Editorial Serif */}
            <h3 className="font-display font-normal text-2xl sm:text-3xl text-[#111111] leading-tight">
              {track.title}
            </h3>

            {/* Estimated Income */}
            <div className="mt-3 flex items-center gap-2 text-sm text-[#57575F] font-sans">
              <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45 shrink-0" />
              <span>Est. Income:</span>
              <span className="text-[#111111] font-semibold">{track.incomeTier}</span>
            </div>

            {/* Summary */}
            <p className="mt-3.5 text-sm leading-relaxed text-[#57575F] font-sans">
              {track.frontSummary}
            </p>
          </div>

          {/* Bottom Bar & Strategy Cue */}
          <div className="pt-6 border-t border-[#E5E2DC] flex items-center justify-between text-xs font-sans text-[#57575F]">
            <span className="truncate max-w-[200px]">
              {track.targetEntities.slice(0, 2).join(" · ")}
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors shadow-xs"
            >
              <span>Lihat Strategi & Peringatan</span>
              <RotateCcw strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
            </button>
          </div>
        </div>

        {/* ================= BACK FACE (HIGH-CONTRAST #111111) ================= */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[4px] border border-neutral-800 bg-[#111111] p-7 sm:p-8 flex flex-col justify-between text-white overflow-y-auto shadow-lift">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-sans font-medium">
                  Taktik &amp; Panduan Eksekusi
                </span>
              </div>
              <span className="text-xs text-neutral-400 font-sans flex items-center gap-1 hover:text-white">
                Kembali <RotateCcw strokeWidth={1.5} className="w-3 h-3" />
              </span>
            </div>

            {/* Title in Editorial Serif */}
            <h4 className="font-display font-normal text-2xl text-white mb-4">
              {track.title}
            </h4>

            {/* Portfolio Highlight */}
            <div className="mb-4">
              <div className="text-xs uppercase tracking-wider text-neutral-300 font-sans font-semibold mb-2 flex items-center gap-1.5">
                <Check strokeWidth={2.5} className="w-3.5 h-3.5 text-[#2447F9]" />
                Highlight Portofolio Ardli:
              </div>
              <ul className="space-y-1.5">
                {track.highlightPortfolio.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-300 font-sans leading-relaxed flex items-start gap-2">
                    <span className="text-[#2447F9] mt-1 text-[8px]">■</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Entry Tactics */}
            <div className="mb-4">
              <div className="text-xs uppercase tracking-wider text-neutral-300 font-sans font-semibold mb-2 flex items-center gap-1.5">
                <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 text-neutral-400" />
                Taktik Masuk &amp; Screening:
              </div>
              <ul className="space-y-1.5">
                {track.entryTactics.map((tactic, idx) => (
                  <li key={idx} className="text-xs text-neutral-400 font-sans leading-relaxed flex items-start gap-2">
                    <span className="text-neutral-500 mt-1 text-[8px]">→</span>
                    <span>{tactic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Red Flag Warning */}
            {track.warningRedFlags && (
              <div className="p-3.5 rounded-[4px] bg-neutral-900 border-l-2 border-[#2447F9] text-xs text-neutral-300 font-sans leading-relaxed flex items-start gap-2.5">
                <AlertTriangle strokeWidth={1.5} className="w-4 h-4 text-[#2447F9] shrink-0 mt-0.5" />
                <span>{track.warningRedFlags}</span>
              </div>
            )}
          </div>

          {/* Bottom Return Cue */}
          <div className="pt-4 border-t border-neutral-800 text-center">
            <span className="text-xs text-neutral-400 font-sans hover:text-white transition-colors">
              Klik kartu ini untuk kembali ke ringkasan
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
