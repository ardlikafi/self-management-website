import React, { useState } from "react";
import { JellyRadio, JellyRadioOption } from "../components/ui/JellyRadio";
import { FlipCard } from "../components/ui/FlipCard";
import { CareerCategory } from "../types";
import { useApp } from "../context/AppContext";
import {
  TextReveal,
  StaggerContainer,
  StaggerItem,
  PageTransition,
} from "../components/motion/ScrollMotion";

export const CareerPage: React.FC = () => {
  const { state } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory>("Semua");

  const categories: CareerCategory[] = [
    "Semua",
    "Corporate Industri",
    "High-Value Freelance",
    "Community & Web3",
    "AI & Data",
    "Quick Cash",
  ];

  const categoryOptions: JellyRadioOption<CareerCategory>[] = categories.map((cat) => ({
    value: cat,
    label: cat,
    count:
      cat === "Semua"
        ? state.careerTracks.length
        : state.careerTracks.filter((t) => t.category === cat).length,
  }));

  const filteredTracks =
    selectedCategory === "Semua"
      ? state.careerTracks
      : state.careerTracks.filter((t) => t.category === selectedCategory);

  return (
    <PageTransition>
      <div className="bg-white min-h-screen py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-[#EA580C] font-sans font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#EA580C] rotate-45" />
              <span>Matriks Peluang &amp; Jalur Karir</span>
            </div>
            <TextReveal as="h1">
              <h1 className="font-serif font-normal text-4xl sm:text-6xl text-[#111111] leading-tight">
                Rekomendasi Jalur &amp; Strategi Eksekusi
              </h1>
            </TextReveal>
            <p className="mt-4 text-[#57575F] font-sans text-base max-w-2xl mx-auto">
              8 Jalur karir terverifikasi yang dipetakan langsung dari keunggulan komparatif Ardli: D4 Informatika, Top 1 Fasil Google Cloud, dan otomasi browser extension.
            </p>
          </div>

          {/* JellyRadio Filter Bar */}
          <div className="flex justify-center mb-12 overflow-x-auto pb-2">
            <JellyRadio
              options={categoryOptions}
              value={selectedCategory}
              onChange={(cat) => setSelectedCategory(cat)}
            />
          </div>

          {/* Spacious 2-Column Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTracks.map((track) => (
              <StaggerItem key={track.id}>
                <FlipCard track={track} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Dual Engine Strategic Callout */}
          <div className="mt-16 p-8 rounded-[4px] border border-[#E5E2DC] bg-[#F5F3EF] shadow-xs">
            <div className="flex items-center gap-2 mb-2 font-semibold text-[#111111] uppercase tracking-wider text-xs">
              <span className="w-1.5 h-1.5 bg-[#EA580C] rotate-45" />
              Strategi Dual-Engine
            </div>
            <p className="text-sm text-[#57575F] leading-relaxed font-sans">
              Gunakan <span className="text-[#111111] font-semibold">Corporate Industri</span> (JIIPE, Freeport, Interbat, Japfa) sebagai basis stabilitas legal & karir formal jangka panjang, sembari memonetisasi <span className="text-[#111111] font-semibold">High-Value Freelance</span> (Upwork, Chrome Extensions) & <span className="text-[#111111] font-semibold">AI Evaluation</span> untuk likuiditas cashflow dan portofolio global.
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
