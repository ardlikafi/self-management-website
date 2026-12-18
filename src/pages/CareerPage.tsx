import React, { useState } from "react";
import { JellyRadio, JellyRadioOption } from "../components/ui/JellyRadio";
import { FlipCard } from "../components/ui/FlipCard";
import { CareerCategory } from "../types";
import { useApp } from "../context/AppContext";
import {
  StaggerContainer,
  StaggerItem,
  PageTransition,
} from "../components/motion/ScrollMotion";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Card } from "../components/ui/Card";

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
      <div className="bg-[#F8F6F1] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeader
            eyebrow="Matriks Jalur Karir"
            title="Rekomendasi Jalur & Strategi Eksekusi"
            description="Catatan eksplorasi jalur karir yang relevan dengan latar belakang D4 Informatika, Google Cloud Arcade, dan otomasi web. Klik kartu untuk membalik taktik."
          />

          <div className="overflow-x-auto pb-1">
            <JellyRadio
              options={categoryOptions}
              value={selectedCategory}
              onChange={(cat) => setSelectedCategory(cat)}
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTracks.map((track) => (
              <StaggerItem key={track.id}>
                <FlipCard track={track} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Card variant="raised" padding="lg">
            <div className="flex items-center gap-2 mb-1.5 font-semibold text-[#22211F] text-xs uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B65E44]" />
              <span>Catatan Strategi</span>
            </div>
            <p className="text-sm text-[#655F59] leading-relaxed">
              Posisikan <span className="text-[#22211F] font-medium">Corporate Industri</span> sebagai jalur stabilitas utama, sementara <span className="text-[#22211F] font-medium">Freelance &amp; Evaluasi AI</span> berfungsi sebagai kanal eksperimen fleksibel dan tambahan portofolio.
            </p>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
};
