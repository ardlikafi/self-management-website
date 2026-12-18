import React from "react";
import { Link } from "react-router-dom";
import { TechText } from "../components/ui/TechText";
import { EditorialImagePlaceholder } from "../components/ui/EditorialImagePlaceholder";
import { useApp } from "../context/AppContext";
import {
  TextReveal,
  ParallaxFrame,
  StaggerContainer,
  StaggerItem,
  PageTransition,
} from "../components/motion/ScrollMotion";
import { Target, Compass, Globe, Briefcase, ArrowRight, ArrowUpRight } from "lucide-react";

export const HomePage: React.FC = () => {
  const { state } = useApp();

  const totalTasks = Object.values(state.roadmaps).reduce(
    (acc, r) => acc + r.checklist.length,
    0
  );
  const completedTasks = Object.values(state.roadmaps).reduce(
    (acc, r) => acc + r.checklist.filter((c) => c.completed).length,
    0
  );
  const bookmarkedPortals = state.portals.filter((p) => p.isBookmarked).length;
  const loggedApplications = state.activeOps.applications.length;

  return (
    <PageTransition>
      <div className="bg-white">
        {/* ================= HERO SECTION ================= */}
        <section className="relative pt-16 sm:pt-24 pb-20 border-b border-[#E5E2DC] overflow-hidden">
          {/* Subtle architectural hairline grid background */}
          <div className="absolute inset-0 bg-architect-grid pointer-events-none opacity-60" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
            {/* TechText Eyebrow floating cleanly */}
            <div className="mb-6">
              <TechText text="ARDLI KAFI" />
            </div>

            {/* Masked Editorial Headline */}
            <TextReveal as="h1" className="max-w-4xl mx-auto">
              <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-7xl text-[#111111] leading-[1.06] tracking-tight">
                Ruang Kendali Karir, Target &amp; Peluang.
              </h1>
            </TextReveal>

            {/* Subtitle */}
            <p className="mt-6 text-[#57575F] font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              D4 Informatika Semester 7 · Top 1 Fasil Google Cloud Arcade x Dicoding 2026 · Asah x Dicoding.
            </p>

            {/* 2 Crisp CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[4px] bg-[#111111] text-white font-sans text-sm font-semibold hover:bg-neutral-800 transition-all shadow-sm hover:shadow-ambient hover:-translate-y-0.5"
              >
                <span>Buka Roadmap</span>
                <ArrowRight strokeWidth={2} className="w-4 h-4 text-[#EA580C]" />
              </Link>

              <Link
                to="/portal"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[4px] bg-white border border-[#DFDCD5] text-[#111111] font-sans text-sm font-semibold hover:border-[#111111] transition-all shadow-xs hover:-translate-y-0.5"
              >
                <span>Jelajahi Portal Loker</span>
                <ArrowUpRight strokeWidth={2} className="w-4 h-4 text-[#57575F]" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SCROLL-LINKED PARALLAX SHOWCASE ================= */}
        <section className="py-20 bg-[#F5F3EF] border-b border-[#E5E2DC]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-8">
              <span className="text-xs uppercase tracking-wider text-[#EA580C] font-sans font-semibold">
                Sistem Terpadu
              </span>
              <h2 className="font-serif font-normal text-2xl sm:text-4xl text-[#111111] mt-1">
                Visual Showcase &amp; Stage Eksekutif
              </h2>
            </div>

            <ParallaxFrame className="rounded-[4px] shadow-lift border border-[#E5E2DC]">
              <EditorialImagePlaceholder
                aspectRatio="16:9"
                label="[ HERO VISUAL PLACEHOLDER — 16:9 · EXECUTIVE DASHBOARD STAGE ]"
                className="bg-white"
              />
            </ParallaxFrame>
          </div>
        </section>

        {/* ================= LIVE PULSE STATS STRIP ================= */}
        <section className="py-16 border-b border-[#E5E2DC] bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Stat 1 */}
              <StaggerItem>
                <Link
                  to="/roadmap"
                  className="block p-6 rounded-[4px] border border-[#E5E2DC] bg-white hover:border-[#111111]/30 hover:shadow-ambient transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider text-[#57575F] font-sans font-semibold">
                      Target Selesai
                    </span>
                    <Target strokeWidth={1.5} className="w-4 h-4 text-[#EA580C]" />
                  </div>
                  <div className="text-3xl font-bold text-[#111111] font-sans">
                    {completedTasks} <span className="text-sm font-normal text-[#82828C]">/ {totalTasks} item</span>
                  </div>
                  <div className="mt-3 text-xs text-[#57575F] flex items-center gap-1 group-hover:text-[#111111]">
                    <span>Kelola Roadmap Horizon</span>
                    <ArrowRight strokeWidth={1.5} className="w-3 h-3 text-[#EA580C]" />
                  </div>
                </Link>
              </StaggerItem>

              {/* Stat 2 */}
              <StaggerItem>
                <Link
                  to="/portal"
                  className="block p-6 rounded-[4px] border border-[#E5E2DC] bg-white hover:border-[#111111]/30 hover:shadow-ambient transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider text-[#57575F] font-sans font-semibold">
                      Portal Difavoritkan
                    </span>
                    <Globe strokeWidth={1.5} className="w-4 h-4 text-[#EA580C]" />
                  </div>
                  <div className="text-3xl font-bold text-[#111111] font-sans">
                    {bookmarkedPortals} <span className="text-sm font-normal text-[#82828C]">/ {state.portals.length} kanal</span>
                  </div>
                  <div className="mt-3 text-xs text-[#57575F] flex items-center gap-1 group-hover:text-[#111111]">
                    <span>Buka Direktori Loker</span>
                    <ArrowRight strokeWidth={1.5} className="w-3 h-3 text-[#EA580C]" />
                  </div>
                </Link>
              </StaggerItem>

              {/* Stat 3 */}
              <StaggerItem>
                <Link
                  to="/ops"
                  className="block p-6 rounded-[4px] border border-[#E5E2DC] bg-white hover:border-[#111111]/30 hover:shadow-ambient transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider text-[#57575F] font-sans font-semibold">
                      Lamaran &amp; Bids Aktif
                    </span>
                    <Briefcase strokeWidth={1.5} className="w-4 h-4 text-[#EA580C]" />
                  </div>
                  <div className="text-3xl font-bold text-[#111111] font-sans">
                    {loggedApplications} <span className="text-sm font-normal text-[#82828C]">pipeline</span>
                  </div>
                  <div className="mt-3 text-xs text-[#57575F] flex items-center gap-1 group-hover:text-[#111111]">
                    <span>Pantau Active Ops</span>
                    <ArrowRight strokeWidth={1.5} className="w-3 h-3 text-[#EA580C]" />
                  </div>
                </Link>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* ================= QUICK BENTO PREVIEWS ================= */}
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#EA580C] font-sans font-semibold mb-2">
                <span className="w-1.5 h-1.5 bg-[#EA580C] rotate-45" />
                <span>Modul Navigasi Utama</span>
              </div>
              <h2 className="font-serif font-normal text-3xl sm:text-5xl text-[#111111]">
                Empat Pilar Strategis
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57575F] font-sans max-w-md">
              Pilih pilar di bawah untuk langsung menuju ke halaman kerja spesifik.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Bento 1: Roadmap */}
            <StaggerItem>
              <Link
                to="/roadmap"
                className="group block p-8 rounded-[4px] border border-[#E5E2DC] bg-white hover:shadow-ambient hover:border-[#111111]/30 transition-all"
              >
                <EditorialImagePlaceholder
                  aspectRatio="16:7"
                  label="[ ROADMAP HORIZON — 16:7 ]"
                  className="mb-6"
                />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#111111] group-hover:text-[#EA580C] transition-colors">
                    01. Horizon &amp; Target Roadmap
                  </h3>
                  <ArrowRight strokeWidth={2} className="w-5 h-5 text-neutral-400 group-hover:text-[#111111] group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-[#57575F] leading-relaxed font-sans">
                  Target Mingguan, Sinta 2, kelulusan D4 tepat waktu, penetrasi korporat Jatim (JIIPE, Freeport, Interbat, Japfa), hingga visi kemandirian karir.
                </p>
              </Link>
            </StaggerItem>

            {/* Bento 2: Karir */}
            <StaggerItem>
              <Link
                to="/karir"
                className="group block p-8 rounded-[4px] border border-[#E5E2DC] bg-white hover:shadow-ambient hover:border-[#111111]/30 transition-all"
              >
                <EditorialImagePlaceholder
                  aspectRatio="16:7"
                  label="[ PLAYBOOK KARIR — 16:7 ]"
                  className="mb-6"
                />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#111111] group-hover:text-[#EA580C] transition-colors">
                    02. Rekomendasi Jalur Karir
                  </h3>
                  <ArrowRight strokeWidth={2} className="w-5 h-5 text-neutral-400 group-hover:text-[#111111] group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-[#57575F] leading-relaxed font-sans">
                  8 Jalur terkurasi dari Corporate Industri, High-Value Freelance Chrome Extension, AI Code Trainer, hingga Tech Community Manager.
                </p>
              </Link>
            </StaggerItem>

            {/* Bento 3: Portal */}
            <StaggerItem>
              <Link
                to="/portal"
                className="group block p-8 rounded-[4px] border border-[#E5E2DC] bg-white hover:shadow-ambient hover:border-[#111111]/30 transition-all"
              >
                <EditorialImagePlaceholder
                  aspectRatio="16:7"
                  label="[ DIREKTORI PORTAL — 16:7 ]"
                  className="mb-6"
                />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#111111] group-hover:text-[#EA580C] transition-colors">
                    03. Direktori Portal Pencari Kerja
                  </h3>
                  <ArrowRight strokeWidth={2} className="w-5 h-5 text-neutral-400 group-hover:text-[#111111] group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-[#57575F] leading-relaxed font-sans">
                  26+ Kanal rekrutmen terverifikasi: JobStreet, LinkedIn, JIIPE, Freeport, SAC ITS, PENS, Upwork, Outlier, Dicoding, dan lainnya.
                </p>
              </Link>
            </StaggerItem>

            {/* Bento 4: Active Ops */}
            <StaggerItem>
              <Link
                to="/ops"
                className="group block p-8 rounded-[4px] border border-[#E5E2DC] bg-white hover:shadow-ambient hover:border-[#111111]/30 transition-all"
              >
                <EditorialImagePlaceholder
                  aspectRatio="16:7"
                  label="[ ACTIVE OPS TRACKER — 16:7 ]"
                  className="mb-6"
                />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#111111] group-hover:text-[#EA580C] transition-colors">
                    04. Active Ops &amp; Pipeline Lamaran
                  </h3>
                  <ArrowRight strokeWidth={2} className="w-5 h-5 text-neutral-400 group-hover:text-[#111111] group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-[#57575F] leading-relaxed font-sans">
                  Pelacakan real-time progress Tugas Akhir, tahapan submit Sinta 2, sisa deliverable freelance klien 20%, dan tabel lamaran.
                </p>
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </section>
      </div>
    </PageTransition>
  );
};
