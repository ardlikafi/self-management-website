import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  ArrowRight,
  Compass,
  Globe,
  Briefcase,
  Pin,
  Inbox,
  CheckCircle2,
  Edit3,
  Save,
  Trash2,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { PageTransition } from "../components/motion/ScrollMotion";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { TaskRow } from "../components/ui/TaskRow";
import { EmptyState } from "../components/ui/EmptyState";
import { formatDate } from "../lib/utils";

export const HomePage: React.FC = () => {
  const {
    state,
    addInboxItem,
    deleteInboxItem,
    promoteInboxToToday,
    promoteInboxToRoadmap,
    addTodayFocus,
    toggleTodayFocus,
    deleteTodayFocus,
    updateNextAction,
    toggleChecklistItem,
  } = useApp();

  // Quick Capture state
  const [captureText, setCaptureText] = useState("");
  const [captureTag, setCaptureTag] = useState("");

  // Today Focus add state
  const [focusInput, setFocusInput] = useState("");

  // Next Action edit state
  const [isEditingNext, setIsEditingNext] = useState(false);
  const [nextDraft, setNextDraft] = useState(state.nextAction);

  const todayFormatted = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Real data derived from state
  const weeklyItems = state.roadmaps["minggu-ini"].checklist;
  const openWeeklyItems = weeklyItems.filter((item) => !item.completed);
  const bookmarkedPortals = state.portals.filter((p) => p.isBookmarked).length;
  const applicationsCount = state.activeOps.applications.length;
  const interviewCount = state.activeOps.applications.filter(
    (a) => a.status === "Interview"
  ).length;

  const handleCaptureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captureText.trim()) return;
    addInboxItem(captureText, captureTag);
    setCaptureText("");
    setCaptureTag("");
  };

  const handleFocusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!focusInput.trim() || state.todayFocus.length >= 3) return;
    addTodayFocus(focusInput, "Today");
    setFocusInput("");
  };

  const handleSaveNextAction = (e: React.FormEvent) => {
    e.preventDefault();
    updateNextAction(nextDraft.trim());
    setIsEditingNext(false);
  };

  return (
    <PageTransition>
      <div className="bg-[#F8F6F1] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Compact Operational Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E4DDD3]">
            <div>
              <div className="text-xs font-medium text-[#655F59] mb-1">
                {todayFormatted}
              </div>
              <h1 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#22211F]">
                Today Workspace
              </h1>
              <p className="text-sm text-[#655F59] mt-1">
                Tentukan tiga prioritas utama, tangkap ide tanpa beban, dan jalankan langkah kecil berikutnya.
              </p>
            </div>

            <blockquote className="font-serif italic text-base sm:text-lg text-[#655F59] md:text-right max-w-sm">
              “Kejernihan datang dari memilih langkah kecil yang tepat, bukan mengerjakan semuanya sekaligus.”
            </blockquote>
          </header>

          {/* Main 2-Column Operational Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN (7 cols): Top 3 Focus, Next Action, Sprint Mingguan */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Top 3 Focus */}
              <Card padding="lg">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#B65E44]" />
                      <h2 className="text-base font-semibold text-[#22211F]">
                        Top 3 Focus Hari Ini
                      </h2>
                    </div>
                    <p className="text-xs text-[#655F59] mt-0.5">
                      Batasi maksimal 3 hal paling penting agar fokus tetap terjaga.
                    </p>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F1ECE3] text-[#22211F] border border-[#E4DDD3]">
                    {state.todayFocus.length} / 3
                  </span>
                </div>

                {state.todayFocus.length === 0 ? (
                  <div className="py-5 px-4 rounded-xl bg-[#F8F6F1] border border-dashed border-[#E4DDD3] text-center space-y-3">
                    <p className="text-sm text-[#655F59]">
                      Belum ada fokus utama yang dipilih untuk hari ini.
                    </p>
                    {openWeeklyItems.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <span className="text-xs text-[#8C857D]">Ambil dari sprint minggu ini:</span>
                        {openWeeklyItems.slice(0, 2).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => addTodayFocus(item.text, item.tag, "minggu-ini")}
                            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] text-[#22211F] hover:border-[#B65E44] transition-colors max-w-[260px]"
                          >
                            <Pin strokeWidth={1.5} className="w-3 h-3 text-[#B65E44] shrink-0" />
                            <span className="truncate">{item.text}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-[#E4DDD3]/70">
                    {state.todayFocus.map((item) => (
                      <TaskRow
                        key={item.id}
                        text={item.text}
                        completed={item.completed}
                        tag={item.tag}
                        onToggle={() => toggleTodayFocus(item.id)}
                        onDelete={() => deleteTodayFocus(item.id)}
                      />
                    ))}
                  </div>
                )}

                {state.todayFocus.length < 3 && (
                  <form onSubmit={handleFocusSubmit} className="mt-4 pt-4 border-t border-[#E4DDD3] flex gap-2">
                    <Input
                      value={focusInput}
                      onChange={(e) => setFocusInput(e.target.value)}
                      placeholder="+ Tambah fokus hari ini..."
                    />
                    <Button type="submit" variant="primary" disabled={!focusInput.trim()}>
                      <Plus strokeWidth={2} className="w-4 h-4" />
                      <span className="hidden sm:inline">Tambah</span>
                    </Button>
                  </form>
                )}
              </Card>

              {/* 2. Next Action (Single Small Step) */}
              <Card variant="raised" padding="md">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles strokeWidth={1.75} className="w-4 h-4 text-[#B65E44]" />
                    <h2 className="text-sm font-semibold text-[#22211F]">
                      Next Action (Langkah Kecil Berikutnya)
                    </h2>
                  </div>
                  {!isEditingNext && (
                    <button
                      type="button"
                      onClick={() => {
                        setNextDraft(state.nextAction);
                        setIsEditingNext(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-[#655F59] hover:text-[#22211F] transition-colors"
                    >
                      <Edit3 strokeWidth={1.5} className="w-3.5 h-3.5" />
                      <span>Ubah</span>
                    </button>
                  )}
                </div>

                {!isEditingNext ? (
                  <p
                    onClick={() => {
                      setNextDraft(state.nextAction);
                      setIsEditingNext(true);
                    }}
                    className="text-sm text-[#22211F] leading-relaxed cursor-pointer py-1"
                  >
                    {state.nextAction
                      ? state.nextAction
                      : "Belum ditentukan — klik Ubah untuk menulis 1 tindakan fisik paling dekat (mis. 'Kirim draft demo 80% ke klien')."}
                  </p>
                ) : (
                  <form onSubmit={handleSaveNextAction} className="flex flex-col sm:flex-row gap-2 mt-2">
                    <Input
                      value={nextDraft}
                      onChange={(e) => setNextDraft(e.target.value)}
                      placeholder="Contoh: Review 5 jurnal Sinta 2 dan catat tanggal Accepted..."
                      autoFocus
                    />
                    <div className="flex gap-2 shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingNext(false)}
                      >
                        Batal
                      </Button>
                      <Button type="submit" variant="terracotta" size="sm">
                        <Save strokeWidth={1.75} className="w-3.5 h-3.5" />
                        <span>Simpan</span>
                      </Button>
                    </div>
                  </form>
                )}
              </Card>

              {/* 3. Upcoming / Sprint Minggu Ini */}
              <Card padding="lg">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-base font-semibold text-[#22211F]">
                      Sprint Minggu Ini
                    </h2>
                    <p className="text-xs text-[#655F59] mt-0.5">
                      {openWeeklyItems.length} item terbuka dari roadmap minggu ini
                    </p>
                  </div>
                  <Link
                    to="/roadmap"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B65E44] hover:text-[#9F4F37] transition-colors"
                  >
                    <span>Semua Roadmap</span>
                    <ArrowRight strokeWidth={1.75} className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {weeklyItems.length === 0 ? (
                  <p className="text-sm text-[#655F59] py-4">
                    Belum ada item di roadmap minggu ini.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E4DDD3]/70">
                    {weeklyItems.slice(0, 4).map((item) => (
                      <TaskRow
                        key={item.id}
                        text={item.text}
                        completed={item.completed}
                        tag={item.tag}
                        priority={item.priority}
                        onToggle={() => toggleChecklistItem("minggu-ini", item.id)}
                        actions={
                          !item.completed && state.todayFocus.length < 3 ? (
                            <button
                              type="button"
                              onClick={() => addTodayFocus(item.text, item.tag, "minggu-ini")}
                              className="opacity-0 group-hover:opacity-100 focus:opacity-100 px-2.5 py-1 rounded-lg bg-[#F1ECE3] text-[#22211F] text-[11px] font-medium hover:bg-[#E4DDD3] transition-all"
                              title="Jadikan Top 3 Focus hari ini"
                            >
                              + Today
                            </button>
                          ) : null
                        }
                      />
                    ))}
                  </div>
                )}
              </Card>
            </div>

            {/* RIGHT COLUMN (5 cols): Quick Capture Inbox & Career/Ops Quick Entry */}
            <div className="lg:col-span-5 space-y-6">
              {/* 1. Brain Dump / Quick Capture Inbox */}
              <Card padding="lg">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Inbox strokeWidth={1.75} className="w-4 h-4 text-[#B65E44]" />
                    <h2 className="text-base font-semibold text-[#22211F]">
                      Brain Dump / Quick Capture
                    </h2>
                  </div>
                  <span className="text-xs text-[#655F59]">
                    {state.inboxItems.length} tersimpan
                  </span>
                </div>
                <p className="text-xs text-[#655F59] mb-4 leading-relaxed">
                  Tangkap ide, tugas mendadak, atau tautan sebelum memutuskan kapan dikerjakan.
                </p>

                <form onSubmit={handleCaptureSubmit} className="space-y-2.5 mb-5">
                  <Input
                    value={captureText}
                    onChange={(e) => setCaptureText(e.target.value)}
                    placeholder="Tulis apa saja yang terlintas..."
                  />
                  <div className="flex gap-2">
                    <Input
                      value={captureTag}
                      onChange={(e) => setCaptureTag(e.target.value)}
                      placeholder="Tag opsional (mis. TA, Ide, Loker)"
                      className="flex-1 text-xs py-1.5"
                    />
                    <Button
                      type="submit"
                      variant="terracotta"
                      size="sm"
                      disabled={!captureText.trim()}
                      className="shrink-0"
                    >
                      <Plus strokeWidth={2} className="w-3.5 h-3.5" />
                      <span>Tangkap</span>
                    </Button>
                  </div>
                </form>

                {state.inboxItems.length === 0 ? (
                  <EmptyState
                    illustrationSrc="/assets/illustrations/clear-inbox.svg"
                    illustrationAlt="Kotak masuk bersih"
                    title="Inbox bersih"
                    description="Belum ada catatan yang menunggu dipilah. Gunakan kolom di atas untuk menangkap ide baru."
                  />
                ) : (
                  <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {state.inboxItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E4DDD3] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm text-[#22211F] leading-snug">{item.text}</p>
                          <button
                            type="button"
                            onClick={() => deleteInboxItem(item.id)}
                            className="p-1 rounded-lg text-[#8C857D] hover:text-[#B65E44] hover:bg-[#FFFDF9] transition-colors shrink-0"
                            title="Hapus dari inbox"
                          >
                            <Trash2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E4DDD3]/70">
                          <div className="flex items-center gap-2 text-[11px] text-[#655F59]">
                            {item.tag && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FFFDF9] border border-[#E4DDD3] font-medium text-[#22211F]">
                                {item.tag}
                              </span>
                            )}
                            <span>{formatDate(item.createdAt)}</span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {state.todayFocus.length < 3 && (
                              <button
                                type="button"
                                onClick={() => promoteInboxToToday(item.id)}
                                className="px-2 py-1 rounded-lg bg-[#FFFDF9] border border-[#E4DDD3] text-[11px] font-medium text-[#22211F] hover:border-[#B65E44] transition-colors"
                              >
                                → Today
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => promoteInboxToRoadmap(item.id, "minggu-ini")}
                              className="px-2 py-1 rounded-lg bg-[#FFFDF9] border border-[#E4DDD3] text-[11px] font-medium text-[#655F59] hover:text-[#22211F] hover:border-[#D8CDBE] transition-colors"
                            >
                              → Roadmap
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* 2. Active Ops & Career Quick Entry */}
              <Card padding="lg" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[#22211F]">
                    Ringkasan Operasi &amp; Karir
                  </h2>
                  <Link
                    to="/ops"
                    className="text-xs font-medium text-[#B65E44] hover:text-[#9F4F37] inline-flex items-center gap-1"
                  >
                    <span>Kelola Ops</span>
                    <ArrowRight strokeWidth={1.75} className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Real State Rows (No fake metrics) */}
                <div className="space-y-2.5 text-sm">
                  <div className="p-3 rounded-xl bg-[#F8F6F1] border border-[#E4DDD3] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-[#655F59]">Tugas Akhir &amp; Sinta 2</div>
                      <div className="font-medium text-[#22211F] mt-0.5">
                        {state.activeOps.academic.sintaStatus}
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#E4DDD3] text-[#22211F]">
                      {state.activeOps.academic.taProgress}% TA
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8F6F1] border border-[#E4DDD3] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-[#655F59]">Freelance Aktif</div>
                      <div className="font-medium text-[#22211F] mt-0.5 truncate">
                        {state.activeOps.freelance.projectName}
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#788A75]/15 text-[#788A75] border border-[#788A75]/25 shrink-0">
                      {state.activeOps.freelance.progress}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <Link
                      to="/karir"
                      className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] hover:border-[#B65E44] transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Compass strokeWidth={1.75} className="w-4 h-4 text-[#B65E44]" />
                        <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5 text-[#8C857D] group-hover:text-[#22211F]" />
                      </div>
                      <div className="text-xs font-semibold text-[#22211F]">Jalur Karir</div>
                      <div className="text-[11px] text-[#655F59] mt-0.5">
                        {state.careerTracks.length} opsi terpetakan
                      </div>
                    </Link>

                    <Link
                      to="/portal"
                      className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] hover:border-[#B65E44] transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Globe strokeWidth={1.75} className="w-4 h-4 text-[#788A75]" />
                        <ArrowRight strokeWidth={1.5} className="w-3.5 h-3.5 text-[#8C857D] group-hover:text-[#22211F]" />
                      </div>
                      <div className="text-xs font-semibold text-[#22211F]">Portal Loker</div>
                      <div className="text-[11px] text-[#655F59] mt-0.5">
                        {bookmarkedPortals} favorit · {applicationsCount} lamaran ({interviewCount} interview)
                      </div>
                    </Link>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
