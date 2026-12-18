import React from "react";
import { useApp } from "../context/AppContext";
import { Download, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const { exportBackupJson } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FFFDF9] border-t border-[#E4DDD3] py-8 text-xs font-sans text-[#655F59]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/brand/life-os-mark.svg"
            alt="Personal Life OS"
            className="w-5 h-5 rounded-md border border-[#E4DDD3]"
          />
          <span className="text-[#22211F] font-medium">
            Ardli Kafi Murobby — Personal Life OS
          </span>
          <span className="hidden sm:inline text-[#D8CDBE]">·</span>
          <span className="hidden sm:inline text-[#655F59]">
            Data tersimpan lokal di browser
          </span>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={exportBackupJson}
            className="flex items-center gap-1.5 text-[#655F59] hover:text-[#22211F] transition-colors"
          >
            <Download strokeWidth={1.75} className="w-3.5 h-3.5 text-[#B65E44]" />
            <span>Ekspor Backup JSON</span>
          </button>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#655F59] hover:text-[#22211F] transition-colors"
          >
            <span>Ke Atas</span>
            <ArrowUp strokeWidth={1.75} className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
