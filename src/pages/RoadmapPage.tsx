import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RubberSegment, SegmentOption } from "../components/ui/RubberSegment";
import { TimeHorizon } from "../types";
import { useApp } from "../context/AppContext";
import { PageTransition } from "../components/motion/ScrollMotion";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input, Textarea } from "../components/ui/Input";
import { TaskRow } from "../components/ui/TaskRow";
import { Plus, Edit3, Save, Target } from "lucide-react";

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
      <div className="bg-[#F8F6F1] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeader
            eyebrow="Horizon & Prioritas"
            title="Peta Jalan & Target Acuan"
            description="Atur fokus dari sprint minggu ini, target Sinta 2, hingga visi jangka panjang."
          />

          <div className="overflow-x-auto pb-1">
            <RubberSegment
              options={HORIZON_OPTIONS}
              value={activeHorizon}
              onChange={(val) => {
                setActiveHorizon(val);
                setIsEditingFocus(false);
              }}
            />
          </div>

          {activeHorizon === "visi-karir" && (
            <div className="rounded-2xl overflow-hidden border border-[#E4DDD3] bg-[#FFFDF9]">
              <img
                src="/assets/illustrations/quiet-horizon.svg"
                alt="Quiet Horizon — Visi Karir"
                className="w-full h-40 sm:h-52 object-cover"
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <Card variant="raised" padding="lg">
                <div className="flex items-center gap-2 text-xs font-medium text-[#B65E44] mb-1.5">
                  <Target strokeWidth={1.75} className="w-4 h-4" />
                  <span>Horizon Aktif</span>
                </div>
                <h2 className="font-sans font-semibold text-xl text-[#22211F] leading-snug">
                  {currentRoadmap.title}
                </h2>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#655F59]">
                    <span>Penyelesaian Checklist</span>
                    <span className="text-[#22211F] font-semibold">
                      {completedCount} / {checklist.length} ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E4DDD3] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#788A75]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </Card>

              <Card padding="lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#655F59]">
                    Fokus Utama
                  </span>
                  {!isEditingFocus ? (
                    <button
                      onClick={handleStartEditFocus}
                      className="inline-flex items-center gap-1 text-xs text-[#655F59] hover:text-[#22211F] transition-colors font-medium"
                    >
                      <Edit3 strokeWidth={1.5} className="w-3.5 h-3.5 text-[#B65E44]" />
                      <span>Edit</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSaveFocus}
                      className="inline-flex items-center gap-1 text-xs text-[#B65E44] hover:text-[#9F4F37] transition-colors font-semibold"
                    >
                      <Save strokeWidth={1.5} className="w-3.5 h-3.5" />
                      <span>Simpan</span>
                    </button>
                  )}
                </div>

                {!isEditingFocus ? (
                  <p className="font-serif italic text-lg text-[#22211F] leading-relaxed">
                    “{currentRoadmap.focusStatement}”
                  </p>
                ) : (
                  <div className="space-y-3">
                    <Textarea
                      value={focusDraft}
                      onChange={(e) => setFocusDraft(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setIsEditingFocus(false)}>
                        Batal
                      </Button>
                      <Button variant="primary" size="sm" onClick={handleSaveFocus}>
                        Simpan
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* Right Column (7 cols) */}
            <div className="lg:col-span-7">
              <Card padding="lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E4DDD3]">
                  <h3 className="text-base font-semibold text-[#22211F]">
                    Daftar Langkah ({checklist.length})
                  </h3>
                  <span className="text-xs text-[#655F59]">
                    Klik kotak untuk menandai selesai
                  </span>
                </div>

                <div className="divide-y divide-[#E4DDD3]/70">
                  <AnimatePresence initial={false}>
                    {checklist.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <TaskRow
                          text={item.text}
                          completed={item.completed}
                          tag={item.tag}
                          priority={item.priority}
                          onToggle={() => toggleChecklistItem(activeHorizon, item.id)}
                          onDelete={() => deleteChecklistItem(activeHorizon, item.id)}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <form onSubmit={handleAddTask} className="mt-5 pt-4 border-t border-[#E4DDD3] flex gap-2">
                  <Input
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="+ Tambah langkah baru di horizon ini..."
                  />
                  <Button type="submit" variant="primary" disabled={!newTaskText.trim()}>
                    <Plus strokeWidth={2} className="w-4 h-4" />
                    <span>Tambah</span>
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
