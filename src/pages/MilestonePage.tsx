import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck2, CheckCircle2, Circle, Flag, PlayCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { MILESTONE_PHASES, MILESTONES, READINESS_AREAS, WEEKLY_RHYTHM } from "../data/milestones";
import type { MilestoneStatus } from "../types";

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

const BlueRing: React.FC<{ progress: number; size?: number; label: string }> = ({ progress, size = 96, label }) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${pct} persen`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#E7E7EB" strokeWidth="9" />
        <circle
          cx="50" cy="50" r={radius} fill="none" stroke="#2447F9" strokeWidth="9"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (pct / 100) * circumference}
          style={{ transition: "stroke-dashoffset .45s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-medium tabular-nums text-[#1B1426]" style={{ fontSize: size * 0.26 }}>
        {pct}<small className="font-medium text-[#2447F9]" style={{ fontSize: size * 0.15 }}>%</small>
      </span>
    </div>
  );
};

export const MilestonePage: React.FC = () => {
  const { state, updateMilestoneProgress, addMilestoneReview } = useApp();
  const reduceMotion = useReducedMotion();
  const [jangka, setJangka] = useState<"semua" | "6 bulan" | "12 bulan">("semua");
  const [drafts, setDrafts] = useState<Record<string, { evidenceUrl: string; note: string }>>({});
  const [review, setReview] = useState({ month: new Date().toISOString().slice(0, 7), done: "", late: "", focus: "" });

  const progress = state.milestoneProgress ?? {};
  const statusOf = (id: string): MilestoneStatus => progress[id]?.status ?? "belum";
  const doneCount = MILESTONES.filter((item) => statusOf(item.id) === "selesai").length;
  const overall = MILESTONES.length ? (doneCount / MILESTONES.length) * 100 : 0;

  const areaScores = useMemo(
    () =>
      READINESS_AREAS.map((area) => {
        const items = MILESTONES.filter((item) => item.area === area.id);
        const done = items.filter((item) => statusOf(item.id) === "selesai").length;
        return { ...area, done, total: items.length, score: items.length ? (done / items.length) * 100 : 0 };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(progress)]
  );
  const readiness = areaScores.reduce((sum, area) => sum + area.score, 0) / areaScores.length;
  const todayKey = new Date().toISOString().slice(0, 10);
  const overdue = MILESTONES.filter((item) => item.due < todayKey && statusOf(item.id) !== "selesai");
  const phases = MILESTONE_PHASES.filter((phase) => jangka === "semua" || phase.jangka === jangka);

  const draftFor = (id: string) =>
    drafts[id] ?? { evidenceUrl: progress[id]?.evidenceUrl ?? "", note: progress[id]?.note ?? "" };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[24px] border border-[#111827]/35 bg-[#111827] text-white"
      >
        <div className="absolute inset-y-0 left-0 w-[6px] bg-gradient-to-b from-[#2447F9] to-[#2447F9]" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-6 p-6 sm:p-9">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-lavender-300">
              <Flag className="h-4 w-4" /> Milestone · Program Kesiapan Kerja
            </p>
            <h1 className="mt-3 max-w-[20ch] text-[36px] font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-[52px]">
              Program Kesiapan Kerja
            </h1>
            <p className="mt-3 max-w-[56ch] text-base font-light leading-relaxed text-[#EEF2FF]">
              {MILESTONES.length} milestone terukur dalam jangka 6 hingga 12 bulan, mencakup portofolio, kompetensi teknis, pengalaman profesional, dan kesiapan melamar.
            </p>
            <p className="mt-4 text-[14px] font-light text-[#DCE4FF]">
              {doneCount} dari {MILESTONES.length} milestone selesai
              {overdue.length > 0 ? ` · ${overdue.length} telah melewati tenggat` : " · belum ada yang lewat tenggat"}
            </p>
          </div>
          <div className="rounded-[16px] bg-white p-5 text-center">
            <BlueRing progress={readiness} size={112} label="Skor kesiapan kerja" />
            <p className="mt-2 text-[13px] font-light text-[#34364A]">Skor kesiapan berdasarkan bukti</p>
            <p className="text-[12px] font-light tabular-nums text-[#6B7280]">Kemajuan program {Math.round(overall)}%</p>
          </div>
        </div>
      </motion.header>

      <section aria-label="Skor kesiapan enam area" className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {areaScores.map((area) => (
          <article key={area.id} className="flex items-center gap-4 rounded-[20px] border border-black/[0.07] bg-white p-5 shadow-[0_10px_28px_-22px_rgba(37,99,235,.5)]">
            <BlueRing progress={area.score} size={72} label={area.title} />
            <div className="min-w-0">
              <h2 className="text-[17px] font-medium tracking-tight text-[#1B1426]">{area.title}</h2>
              <p className="mt-0.5 text-[13.5px] font-light leading-relaxed text-[#34364A]">{area.desc}</p>
              <p className="mt-1 text-[12.5px] font-light tabular-nums text-[#6B7280]">{area.done} dari {area.total} bukti selesai</p>
            </div>
          </article>
        ))}
      </section>

      <section aria-label="Ritme mingguan" className="mt-5 rounded-[20px] border border-black/[0.07] bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#1B1426]">
          <CalendarCheck2 className="h-5 w-5 text-[#2447F9]" /> Ritme mingguan
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {WEEKLY_RHYTHM.map((item) => (
            <div key={item.title} className="border-l-2 border-[#F27474] pl-3">
              <p className="text-[14px] font-medium text-[#1B1426]">{item.title}</p>
              <p className="mt-0.5 text-[13.5px] font-light leading-relaxed text-[#34364A]">{item.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { label: "Agenda pada Today", to: "/today" },
            { label: "Pengembangan karier pada Career", to: "/karir" },
            { label: "Pusat pengetahuan pada Knowledge Corner", to: "/knowledge" },
            { label: "Tools dan referensi pada Resources", to: "/resources" },
            { label: "Pengembangan pendapatan pada Income Lab", to: "/income" },
            { label: "Latihan bahasa Inggris pada Belajar Bahasa", to: "/language" },
          ].map((link) => (
            <Link key={link.to} to={link.to} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
              {link.label} <ArrowRight className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Saring jangka waktu milestone">
        {(["semua", "6 bulan", "12 bulan"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setJangka(item)}
            aria-pressed={jangka === item}
            className={`min-h-11 rounded-full px-5 text-[14px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${jangka === item ? "bg-[#1B1426] text-white" : "bg-white text-[#1B1426] ring-1 ring-black/15 hover:ring-[#2447F9]/50"}`}
          >
            {item === "semua" ? "Semua fase" : `Target ${item}`}
          </button>
        ))}
      </div>

      {phases.map((phase) => {
        const items = MILESTONES.filter((item) => item.phaseId === phase.id);
        const phaseDone = items.filter((item) => statusOf(item.id) === "selesai").length;
        return (
          <section key={phase.id} aria-label={phase.title} className="mt-9">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-black/15 pb-3">
              <p className="w-full text-[12px] font-semibold uppercase tracking-[0.07em] text-[#2447F9]">Fase program</p>
              <h2 className="text-[27px] font-semibold tracking-tight text-[#1B1426]">{phase.title}</h2>
              <p className="text-sm font-light text-[#34364A]">{phase.period} · jangka {phase.jangka}</p>
              <p className="text-sm font-light tabular-nums text-[#2447F9]">{phaseDone}/{items.length} selesai</p>
              <p className="w-full text-sm font-light text-[#34364A]">{phase.summary}</p>
            </div>
            <div className="mt-4 grid gap-3.5 lg:grid-cols-2">
              {items.map((item) => {
                const status = statusOf(item.id);
                const draft = draftFor(item.id);
                const late = item.due < todayKey && status !== "selesai";
                return (
                  <article key={item.id} className="flex flex-col rounded-[20px] border border-black/[0.07] bg-white p-5 shadow-[0_10px_28px_-22px_rgba(37,99,235,.45)]">
                    <div className="flex items-start gap-3">
                      {status === "selesai" ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2447F9]" aria-hidden="true" />
                      ) : status === "berjalan" ? (
                        <PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#2447F9]" aria-hidden="true" />
                      ) : (
                        <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#6B7280]" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17px] font-medium leading-snug tracking-tight text-[#1B1426]">{item.title}</h3>
                        <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">{item.detail}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[13px] font-light text-[#34364A]">
                      Tenggat <span className={late ? "font-medium text-[#B33A28]" : "font-medium text-[#3B2A63]"}>{fmtDate(item.due)}{late ? " · lewat tenggat" : ""}</span>
                      {" · "}{READINESS_AREAS.find((area) => area.id === item.area)?.title}
                    </p>
                    <p className="mt-1 text-[13px] font-light text-[#34364A]">Bukti yang diminta: {item.evidence}</p>
                    <div className="mt-3 grid gap-2">
                      <label className="text-[12.5px] font-light text-[#34364A]" htmlFor={`evidence-${item.id}`}>Tautan bukti</label>
                      <input
                        id={`evidence-${item.id}`}
                        value={draft.evidenceUrl}
                        onChange={(event) => setDrafts((all) => ({ ...all, [item.id]: { ...draft, evidenceUrl: event.target.value } }))}
                        placeholder="https://…"
                        className="min-h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]"
                      />
                      <label className="text-[12.5px] font-light text-[#34364A]" htmlFor={`milestone-note-${item.id}`}>Catatan</label>
                      <input
                        id={`milestone-note-${item.id}`}
                        value={draft.note}
                        onChange={(event) => setDrafts((all) => ({ ...all, [item.id]: { ...draft, note: event.target.value } }))}
                        placeholder="Catatan perkembangan"
                        className="min-h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]"
                      />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(["belum", "berjalan", "selesai"] as MilestoneStatus[]).map((option) => (
                        <button
                          key={option}
                          onClick={() => updateMilestoneProgress(item.id, { status: option, evidenceUrl: draft.evidenceUrl.trim(), note: draft.note.trim() })}
                          aria-pressed={status === option}
                          className={`min-h-11 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${status === option ? "bg-[#2447F9] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"}`}
                        >
                          {option === "belum" ? "Belum" : option === "berjalan" ? "Berjalan" : "Selesai"}
                        </button>
                      ))}
                      <button
                        onClick={() => updateMilestoneProgress(item.id, { evidenceUrl: draft.evidenceUrl.trim(), note: draft.note.trim() })}
                        className="min-h-11 rounded-full bg-white px-4 text-[13.5px] font-medium text-[#3B2A63] ring-1 ring-black/15 transition hover:ring-[#2447F9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                      >
                        Simpan bukti
                      </button>
                      {item.links.map((link) => (
                        <Link key={link.to} to={link.to} className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-[13.5px] font-medium text-[#2447F9] transition hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
                          {link.label} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                    {progress[item.id]?.completedAt && (
                      <p className="mt-2 text-[12.5px] font-light text-[#2447F9]">Selesai {fmtDate(progress[item.id]!.completedAt!.slice(0, 10))}</p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <section aria-label="Review bulanan" className="mt-10 rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-6">
        <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1426]">Review bulanan</h2>
        <p className="mt-1 text-[14px] font-light text-[#34364A]">
          Bulan ini {doneCount} milestone selesai, {overdue.length} lewat tenggat. Tulis fokus bulan depan dengan jujur.
        </p>
        <form
          className="mt-4 grid gap-3 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            addMilestoneReview(review);
            setReview({ month: new Date().toISOString().slice(0, 7), done: "", late: "", focus: "" });
          }}
        >
          <div>
            <label className="text-sm font-medium text-[#3B2A63]" htmlFor="review-month">Bulan</label>
            <input id="review-month" type="month" value={review.month} onChange={(e) => setReview({ ...review, month: e.target.value })} className="mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light outline-none focus:border-[#2447F9]" />
          </div>
          <div>
            <label className="text-sm font-medium text-[#3B2A63]" htmlFor="review-focus">Fokus bulan depan</label>
            <input id="review-focus" value={review.focus} onChange={(e) => setReview({ ...review, focus: e.target.value })} placeholder="Satu fokus utama" className="mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]" />
          </div>
          <div>
            <label className="text-sm font-medium text-[#3B2A63]" htmlFor="review-done">Selesai apa</label>
            <input id="review-done" value={review.done} onChange={(e) => setReview({ ...review, done: e.target.value })} placeholder="Bukti yang selesai bulan ini" className="mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]" />
          </div>
          <div>
            <label className="text-sm font-medium text-[#3B2A63]" htmlFor="review-late">Terlambat apa</label>
            <input id="review-late" value={review.late} onChange={(e) => setReview({ ...review, late: e.target.value })} placeholder="Yang lewat tenggat dan sebabnya" className="mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]" />
          </div>
          <button type="submit" className="min-h-11 rounded-full bg-[#2447F9] px-6 text-[14px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] sm:col-span-2 sm:justify-self-start">
            Simpan review
          </button>
        </form>
        {(state.milestoneReviews ?? []).length > 0 && (
          <ul className="mt-5 divide-y divide-[#212529]/[0.07]">
            {(state.milestoneReviews ?? []).map((item) => (
              <li key={item.id} className="py-3 text-[14px] font-light leading-relaxed text-[#34364A]">
                <span className="font-medium text-[#1B1426]">{item.month}</span>
                {item.done && <> · Selesai: {item.done}</>}
                {item.late && <> · Terlambat: {item.late}</>}
                {item.focus && <> · Fokus: {item.focus}</>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
