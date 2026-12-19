import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Download, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const { exportBackupJson } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-[#E5E2DC] py-12 text-xs font-sans text-[#57575F]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Author & Title */}
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border border-[#111111]/20 rounded-[3px] flex items-center justify-center bg-[#F5F3EF]">
            <div className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
          </div>
          <span className="text-[#111111] font-semibold">
            Ardli Kafi Murobby — Personal Career OS
          </span>
          <span className="hidden sm:inline text-neutral-300">·</span>
          <span className="hidden sm:inline text-[#82828C]">
            D4 Informatika · Top 1 Facilitator Google Cloud Arcade 2026
          </span>
        </div>

        {/* Right: Export Backup & Scroll Up */}
        <div className="flex items-center gap-6">
          <button
            onClick={exportBackupJson}
            className="flex items-center gap-1.5 text-[#57575F] hover:text-[#111111] transition-colors"
          >
            <Download strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
            <span>Ekspor Backup JSON</span>
          </button>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#57575F] hover:text-[#111111] transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp strokeWidth={1.5} className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
