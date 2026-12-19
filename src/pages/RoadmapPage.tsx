import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RubberSegment, SegmentOption } from "../components/ui/RubberSegment";
import { TimeHorizon } from "../types";
import { useApp } from "../context/AppContext";
import { EditorialImagePlaceholder } from "../components/ui/EditorialImagePlaceholder";
import {
  TextReveal,
  ParallaxFrame,
  PageTransition,
} from "../components/motion/ScrollMotion";
import { Check, Plus, Trash2, Edit3, Save, Target } from "lucide-react";

const HORIZON_OPTIONS: SegmentOption<TimeHorizon>[] = [
  { value: "minggu-ini", label: "Minggu Ini" },
  { value: "bulan-depan", label: "Bulan Depan" },
  { value: "3-6-bulan", label: "3–6 Bulan" },
  { value: "1-tahun", label: "1 Tahun" },
  { value: "visi-karir", label: "Visi Karir" },
];

export const RoadmapPage: React.FC = () => {
  const { state, updateRoadmapFocus, toggleChecklistItem, addChecklistItem, deleteChecklistItem } = useApp();
  const [activeHorizon, setActiveHorizon] = useState<TimeHorizon>("minggu-ini");
  const [isEditingFocus, setIsEditingFocus] = useState(false);
  const [focusDraft, setFocusDraft] = useState("");
  const [newTaskText, setNewTaskText] = useState("");

  const currentRoadmap = state.roadmaps[activeHorizon];
  const checklist = currentRoadmap.checklist;
  const completedCount = checklist.filter((item) => item.completed).length;
  const progressPercent = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const handleStartEditFocus = () => {
    setFocusDraft(currentRoadmap.focusStatement);
    setIsEditingFocus(true);
  };

  const handleSaveFocus = () => {
    if (focusDraft.trim()) {
      updateRoadmapFocus(activeHorizon, focusDraft.trim());
    }
    setIsEditingFocus(false);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addChecklistItem(activeHorizon, newTaskText.trim(), "p1", "Roadmap");
    setNewTaskText("");
  };

  return (
    <PageTransition>
      <div className="bg-white min-h-screen py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-[#2447F9] font-sans font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
              <span>Horizon Strategis</span>
            </div>
            <TextReveal as="h1">
              <h1 className="font-display font-normal text-4xl sm:text-6xl text-[#111111] leading-tight">
                Peta Jalan &amp; Fokus Prioritas
              </h1>
            </TextReveal>
            <p className="mt-4 text-[#57575F] font-sans text-base max-w-xl mx-auto">
              Peta sasaran bertahap dari sprint mingguan, publikasi ilmiah Sinta 2, hingga kemandirian karir jangka panjang.
            </p>
          </div>

          {/* Centered RubberSegment */}
          <div className="flex justify-center mb-16 overflow-x-auto pb-2">
            <RubberSegment
              options={HORIZON_OPTIONS}
              value={activeHorizon}
              onChange={(val) => {
                setActiveHorizon(val);
                setIsEditingFocus(false);
              }}
            />
          </div>

          {/* 2-Column Spacious Layout (5 cols left, 7 cols right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 rounded-[4px] border border-[#E5E2DC] bg-[#F5F3EF]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#2447F9] font-semibold mb-2">
                  <Target strokeWidth={2} className="w-4 h-4 text-[#2447F9]" />
                  <span>Horizon Aktif</span>
                </div>
                <h2 className="font-display font-normal text-3xl sm:text-4xl text-[#111111] leading-tight">
                  {currentRoadmap.title}
                </h2>

                {/* Progress Bar */}
                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#57575F] font-sans">
                    <span>Penyelesaian Deliverables</span>
                    <span className="text-[#111111] font-semibold">
                      {completedCount} / {checklist.length} ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E5E2DC] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#2447F9]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>

              {/* Editable Focus Statement */}
              <div className="p-7 rounded-[4px] border border-[#E5E2DC] bg-white shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wider text-[#82828C] font-sans font-semibold">
                    Target Jadi Apa / Fokus Utama
                  </span>
                  {!isEditingFocus ? (
                    <button
                      onClick={handleStartEditFocus}
                      className="flex items-center gap-1 text-xs text-[#57575F] hover:text-[#111111] transition-colors font-medium"
                    >
                      <Edit3 strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
                      <span>Edit</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSaveFocus}
                      className="flex items-center gap-1 text-xs text-[#2447F9] hover:text-[#111111] transition-colors font-semibold"
                    >
                      <Save strokeWidth={1.5} className="w-3.5 h-3.5" />
                      <span>Simpan</span>
                    </button>
                  )}
                </div>

                {!isEditingFocus ? (
                  <p className="text-base text-[#111111] font-sans leading-relaxed">
                    "{currentRoadmap.focusStatement}"
                  </p>
                ) : (
                  <div className="space-y-3">
                    <textarea
                      value={focusDraft}
                      onChange={(e) => setFocusDraft(e.target.value)}
                      rows={3}
                      className="w-full rounded-[4px] bg-[#F5F3EF] border border-[#DFDCD5] p-3 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setIsEditingFocus(false)}
                        className="px-3 py-1.5 text-xs text-[#57575F] hover:text-[#111111]"
                      >
                        Batal
                      </button>
                      <button
                        onClick={handleSaveFocus}
                        className="px-4 py-1.5 rounded-[4px] bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Parallax Moodboard Frame */}
              <ParallaxFrame className="rounded-[4px] shadow-ambient border border-[#E5E2DC]">
                <EditorialImagePlaceholder
                  aspectRatio="4:3"
                  label={`[ MOODBOARD / HORIZON VISUAL — 4:3 · ${currentRoadmap.title} ]`}
                />
              </ParallaxFrame>
            </div>

            {/* Right Column (7 cols): Checklist items */}
            <div className="lg:col-span-7">
              <div className="border-t border-[#E5E2DC]">
                <AnimatePresence initial={false}>
                  {checklist.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="group border-b border-[#E5E2DC] py-5 flex items-start justify-between gap-4 transition-colors hover:bg-[#F5F3EF]/50 px-3 rounded-[2px]"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        {/* Checkbox button */}
                        <button
                          onClick={() => toggleChecklistItem(activeHorizon, item.id)}
                          className={`mt-0.5 w-5 h-5 rounded-[3px] border flex items-center justify-center transition-colors shrink-0 ${
                            item.completed
                              ? "bg-[#111111] border-[#111111] text-white"
                              : "border-[#DFDCD5] hover:border-[#111111] bg-white shadow-xs"
                          }`}
                          title={item.completed ? "Tandai belum selesai" : "Tandai selesai"}
                        >
                          {item.completed && <Check strokeWidth={2.5} className="w-3.5 h-3.5" />}
                        </button>

                        <div className="min-w-0">
                          <p
                            className={`text-sm sm:text-base font-sans leading-relaxed transition-all ${
                              item.completed ? "line-through text-[#82828C]" : "text-[#111111]"
                            }`}
                          >
                            {item.text}
                          </p>
                          {item.tag && (
                            <span className="inline-block mt-1.5 text-xs text-[#57575F] font-sans font-medium">
                              #{item.tag}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Delete Item */}
                      <button
                        onClick={() => deleteChecklistItem(activeHorizon, item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-[#82828C] hover:text-red-600 transition-opacity shrink-0"
                        title="Hapus item"
                      >
                        <Trash2 strokeWidth={1.5} className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Minimal Inline Add Task */}
              <form onSubmit={handleAddTask} className="mt-8 flex items-center gap-3">
                <input
                  type="text"
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Tambahkan tugas pada rentang waktu ini"
                  className="flex-1 bg-transparent border-b border-[#DFDCD5] py-3 text-sm text-[#111111] placeholder:text-[#82828C] font-sans focus:outline-none focus:border-[#111111] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!newTaskText.trim()}
                  className="px-6 py-2.5 rounded-[4px] bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-30 shadow-xs"
                >
                  Tambah
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
