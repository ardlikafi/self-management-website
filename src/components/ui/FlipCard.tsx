import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, AlertTriangle, Check, ArrowRight } from "lucide-react";
import { CareerTrack } from "../../types";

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
      className="w-full min-h-[380px] h-full perspective-1200 cursor-pointer select-none group"
      onClick={handleCardClick}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.6,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        {/* ================= FRONT FACE ================= */}
        <div className="absolute inset-0 backface-hidden rounded-2xl border border-[#E4DDD3] bg-[#FFFDF9] p-6 sm:p-7 flex flex-col justify-between shadow-calm transition-all duration-300 hover:shadow-calm-hover hover:border-[#D8CDBE]">
          <div>
            {/* Category & Match Badge */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs font-medium text-[#655F59] bg-[#F1ECE3] px-2.5 py-1 rounded-lg">
                {track.category}
              </span>
              <span className="text-xs font-medium text-[#788A75] bg-[#788A75]/10 px-2.5 py-1 rounded-lg border border-[#788A75]/20">
                Match {track.matchScore}%
              </span>
            </div>

            {/* Role Title */}
            <h3 className="font-sans font-semibold text-xl sm:text-2xl text-[#22211F] leading-snug">
              {track.title}
            </h3>

            {/* Estimated Income */}
            <div className="mt-3 flex items-center gap-2 text-xs text-[#655F59] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B65E44] shrink-0" />
              <span>Referensi tier:</span>
              <span className="text-[#22211F] font-medium">{track.incomeTier}</span>
            </div>

            {/* Summary */}
            <p className="mt-3.5 text-sm leading-relaxed text-[#655F59] font-sans">
              {track.frontSummary}
            </p>
          </div>

          {/* Bottom Bar & Strategy Cue */}
          <div className="pt-5 border-t border-[#E4DDD3] flex items-center justify-between gap-3 text-xs font-sans text-[#655F59]">
            <span className="truncate max-w-[200px]">
              {track.targetEntities.slice(0, 2).join(" · ")}
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#22211F] text-[#FFFDF9] text-xs font-medium hover:bg-[#363430] transition-colors shrink-0"
            >
              <span>Lihat Strategi</span>
              <RotateCcw strokeWidth={1.5} className="w-3.5 h-3.5 text-[#B65E44]" />
            </button>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-[#22211F] bg-[#22211F] p-6 sm:p-7 flex flex-col justify-between text-[#FFFDF9] overflow-y-auto shadow-calm-hover">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#FFFDF9]/12">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B65E44]" />
                <span className="text-xs uppercase tracking-wider text-[#D8CDBE] font-sans font-medium">
                  Playbook &amp; Taktik
                </span>
              </div>
              <span className="text-xs text-[#D8CDBE] font-sans flex items-center gap-1 hover:text-white">
                Kembali <RotateCcw strokeWidth={1.5} className="w-3 h-3" />
              </span>
            </div>

            <h4 className="font-sans font-semibold text-lg text-[#FFFDF9] mb-4">
              {track.title}
            </h4>

            {/* Portfolio Highlight */}
            <div className="mb-4">
              <div className="text-xs uppercase tracking-wider text-[#D8CDBE] font-sans font-semibold mb-2 flex items-center gap-1.5">
                <Check strokeWidth={2.5} className="w-3.5 h-3.5 text-[#788A75]" />
                Highlight Portofolio:
              </div>
              <ul className="space-y-1.5">
                {track.highlightPortfolio.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#F1ECE3] font-sans leading-relaxed flex items-start gap-2">
                    <span className="text-[#788A75] mt-1 text-[8px]">●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Entry Tactics */}
            <div className="mb-4">
              <div className="text-xs uppercase tracking-wider text-[#D8CDBE] font-sans font-semibold mb-2 flex items-center gap-1.5">
                <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 text-[#D8CDBE]" />
                Langkah Masuk:
              </div>
              <ul className="space-y-1.5">
                {track.entryTactics.map((tactic, idx) => (
                  <li key={idx} className="text-xs text-[#D8CDBE] font-sans leading-relaxed flex items-start gap-2">
                    <span className="text-[#8C857D] mt-0.5">→</span>
                    <span>{tactic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Red Flag Warning */}
            {track.warningRedFlags && (
              <div className="p-3.5 rounded-xl bg-[#2E2C29] border-l-2 border-[#B65E44] text-xs text-[#F1ECE3] font-sans leading-relaxed flex items-start gap-2.5">
                <AlertTriangle strokeWidth={1.5} className="w-4 h-4 text-[#B65E44] shrink-0 mt-0.5" />
                <span>{track.warningRedFlags}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#FFFDF9]/12 text-center">
            <span className="text-xs text-[#8C857D] font-sans hover:text-[#FFFDF9] transition-colors">
              Klik kartu untuk kembali
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
