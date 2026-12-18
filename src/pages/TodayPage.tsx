import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  Flag,
  Inbox,
  Layers,
  ListTodo,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Timer,
  Trash2,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type Priority = "p0" | "p1" | "p2";
type View = "semua" | "belum" | "selesai";

const PRIORITY_META: Record<Priority, { label: string; chip: string }> = {
  p0: { label: "Prioritas utama", chip: "bg-coral-pale text-coral-strong" },
  p1: { label: "Penting", chip: "bg-lavender-100 text-brand-strong" },
  p2: { label: "Santai", chip: "bg-mint-pale text-mint" },
};


const FOCUS_KEY = "creative-opportunity-os:focus-timer";
const PRESETS = [15, 25, 50];

const FocusTimer: React.FC<{
  tasks: { id: string; text: string }[];
  onCompleteTask: (id: string) => void;
}> = ({ tasks, onCompleteTask }) => {
  const reduceMotion = useReducedMotion();
  const [preset, setPreset] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(FOCUS_KEY);
      const v = raw ? JSON.parse(raw).preset : 25;
      return PRESETS.includes(v) ? v : 25;
    } catch { return 25; }
  });
  const [taskId, setTaskId] = useState<string>("");
  const [remaining, setRemaining] = useState(preset * 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const endAt = useRef<number | null>(null);

  const activeTask = tasks.find((t) => t.id === taskId) ?? tasks[0];

  useEffect(() => {
    try { localStorage.setItem(FOCUS_KEY, JSON.stringify({ preset })); } catch { /* abaikan */ }
  }, [preset]);

  useEffect(() => {
    if (!running) return;
    endAt.current = Date.now() + remaining * 1000;
    const tick = () => {
      const left = Math.max(0, Math.round(((endAt.current ?? Date.now()) - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) { setRunning(false); setFinished(true); }
    };
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
    // remaining sengaja tidak jadi dependensi: endAt jadi acuan selama berjalan
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const choosePreset = (m: number) => {
    setPreset(m); setRemaining(m * 60); setRunning(false); setFinished(false);
  };
  const reset = () => { setRemaining(preset * 60); setRunning(false); setFinished(false); };
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const total = preset * 60;
  const frac = total ? remaining / total : 0;
  const R = 52;
  const CIRC = 2 * Math.PI * R;

  return (
    <section aria-label="Timer fokus" className="mt-6 rounded-bento border border-border-hairline bg-plum-900 p-6 text-white shadow-lift">
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" role="progressbar" aria-valuenow={Math.round((1 - frac) * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Progres timer fokus">
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
            <circle cx="64" cy="64" r={R} fill="none" stroke={finished ? "#4ADE80" : "#A87FEE"} strokeWidth="10" strokeLinecap="round"
              strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - frac)}
              style={{ transition: reduceMotion ? "none" : "stroke-dashoffset 0.3s linear" }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-extrabold tabular-nums" aria-live="off">{mm}:{ss}</span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-lavender-300">{finished ? "Selesai" : running ? "Fokus" : "Siap"}</span>
          </div>
        </div>
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <h2 className="flex items-center justify-center gap-2 font-display text-lg font-bold sm:justify-start">
            <Timer className="h-5 w-5 text-coral" /> Timer fokus
          </h2>
          {tasks.length === 0 ? (
            <p className="mt-2 text-sm text-lavender-100/90">Tidak ada tugas terbuka. Tambahkan tugas dulu, lalu fokuskan timer ke sana.</p>
          ) : (
            <>
              <label className="mt-3 block text-xs font-bold text-lavender-300" htmlFor="focus-task">Fokus ke tugas</label>
              <select id="focus-task" value={activeTask?.id ?? ""} onChange={(e) => setTaskId(e.target.value)}
                className="mt-1 w-full max-w-md rounded-full border border-white/20 bg-plum-800 px-4 py-2.5 text-sm font-semibold text-white outline-none focus:border-coral">
                {tasks.map((t) => <option key={t.id} value={t.id}>{t.text}</option>)}
              </select>
            </>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start" role="group" aria-label="Durasi fokus">
            {PRESETS.map((m) => (
              <button key={m} onClick={() => choosePreset(m)} aria-pressed={preset === m}
                className={`rounded-full px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${preset === m ? "bg-coral text-plum-950" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {m} menit
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {running ? (
              <button onClick={() => setRunning(false)} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-plum-950 shadow-pop transition hover:bg-lavender-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
                <Pause className="h-4 w-4" /> Jeda
              </button>
            ) : (
              <button onClick={() => { if (finished) reset(); setFinished(false); setRunning(true); }} disabled={tasks.length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-2.5 text-sm font-bold text-plum-950 shadow-pop transition hover:brightness-105 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <Play className="h-4 w-4" /> {remaining < total && !finished ? "Lanjut fokus" : "Mulai fokus"}
              </button>
            )}
            <button onClick={reset} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>
          {finished && (
            <div className="mt-4 rounded-2xl bg-mint/20 px-4 py-3 text-sm" role="status">
              <p className="font-bold text-mint-pale">Waktu fokus selesai. Kerja bagus.</p>
              {activeTask && (
                <button onClick={() => { onCompleteTask(activeTask.id); setFinished(false); reset(); }}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2 text-xs font-bold text-plum-950 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  <Check className="h-4 w-4" /> Tandai tugas selesai
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const TodayPage: React.FC = () => {
  const { state, toggleChecklistItem, addChecklistItem, deleteChecklistItem, updateChecklistItem, convertCaptureToTask } =
    useApp();
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState<View>("semua");
  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] = useState<Priority>("p1");

  const week = state.roadmaps["minggu-ini"];
  const tasks = week.checklist;
  const done = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const open = useMemo(
    () =>
      tasks
        .filter((t) => !t.completed)
        .slice()
        .sort((a, b) => (a.priority ?? "p1").localeCompare(b.priority ?? "p1")),
    [tasks]
  );
  const top3 = open.slice(0, 3);
  const oneThing = open[0];

  const visible = tasks.filter((t) =>
    view === "semua" ? true : view === "belum" ? !t.completed : t.completed
  );

  const taskCaptures = (state.captures ?? []).filter(
    (c) => c.kind === "tugas" && (c.status ?? "aktif") === "aktif"
  );
  const { academic, freelance } = state.activeOps;

  const todayLabel = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const submitTask = () => {
    if (!newTask.trim()) return;
    addChecklistItem("minggu-ini", newTask.trim(), newPriority, "Today");
    setNewTask("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      {/* Header */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-[1.8rem] bg-plum-900 text-white shadow-lift"
      >
        <img
          src="/assets/opportunity-os/hero-creator.webp"
          alt=""
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 object-cover opacity-35 [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div className="relative p-6 sm:p-9">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-lavender-300">
            <CalendarCheck2 className="h-4 w-4" /> Today · {todayLabel}
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Satu hari, <span className="italic text-coral">satu fokus</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-lavender-100/90">{week.focusStatement}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold">
            <span>{done} dari {tasks.length} tugas selesai</span>
            <span>{open.length} masih terbuka</span>
            <span>{taskCaptures.length} tangkapan tugas di Inbox</span>
          </div>
          <div className="mt-4 h-2.5 max-w-md overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progres tugas minggu ini">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-coral to-lavender-300" animate={{ width: `${pct}%` }} transition={{ duration: reduceMotion ? 0 : 0.4 }} />
          </div>
        </div>
      </motion.header>

      {/* One thing + Top 3 */}
      <div className="mt-6 grid gap-5 lg:grid-cols-5">
        <section aria-label="Fokus utama" className="rounded-bento border border-border-hairline bg-gradient-to-br from-lavender-50 to-peach/60 p-6 shadow-card lg:col-span-2">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-strong">
            <Sparkles className="h-4 w-4" /> Kalau cuma satu hal hari ini
          </p>
          {oneThing ? (
            <>
              <p className="mt-3 font-display text-2xl font-bold leading-snug text-ink">{oneThing.text}</p>
              <button
                onClick={() => toggleChecklistItem("minggu-ini", oneThing.id)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-plum-900 px-5 py-2.5 text-sm font-bold text-white shadow-pop transition hover:bg-plum-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <Check className="h-4 w-4" /> Tandai selesai
              </button>
            </>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Semua tugas minggu ini sudah selesai. Tambahkan satu prioritas baru di bawah, atau nikmati jedanya.
            </p>
          )}
        </section>

        <section aria-label="Tiga prioritas teratas" className="rounded-bento border border-border-hairline bg-page p-6 shadow-card lg:col-span-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Flag className="h-5 w-5 text-coral-strong" /> Top 3 prioritas
          </h2>
          {top3.length === 0 ? (
            <p className="mt-3 text-sm text-ink-muted">Belum ada prioritas terbuka.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {top3.map((t, i) => (
                <motion.li
                  key={t.id}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : i * 0.07 }}
                  className="flex items-start gap-3 rounded-2xl bg-lavender-50 px-4 py-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-white">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-ink">{t.text}</span>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${PRIORITY_META[t.priority ?? "p1"].chip}`}>
                      {PRIORITY_META[t.priority ?? "p1"].label}{t.tag ? ` · ${t.tag}` : ""}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <FocusTimer tasks={open} onCompleteTask={(id) => toggleChecklistItem("minggu-ini", id)} />

      {/* Add task */}
      <form
        className="mt-6 flex flex-col gap-3 rounded-bento border border-border-hairline bg-page p-4 shadow-card sm:flex-row sm:items-center"
        onSubmit={(e) => { e.preventDefault(); submitTask(); }}
      >
        <label className="sr-only" htmlFor="today-new-task">Tugas baru hari ini</label>
        <input
          id="today-new-task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Tambah tugas hari ini…"
          className="min-w-0 flex-1 rounded-full border border-border-hairline bg-canvas px-5 py-3 text-sm text-ink outline-none placeholder:text-ink-light focus:border-brand focus:ring-2 focus:ring-brand/25"
        />
        <label className="sr-only" htmlFor="today-new-priority">Prioritas tugas baru</label>
        <select
          id="today-new-priority"
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value as Priority)}
          className="rounded-full border border-border-hairline bg-canvas px-4 py-3 text-sm font-semibold text-ink outline-none focus:border-brand"
        >
          <option value="p0">Prioritas utama</option>
          <option value="p1">Penting</option>
          <option value="p2">Santai</option>
        </select>
        <button type="submit" disabled={!newTask.trim()} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-pop transition hover:bg-brand-strong disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <Plus className="h-4 w-4" /> Tambah tugas
        </button>
      </form>

      {/* Checklist */}
      <section aria-label="Daftar tugas minggu ini" className="mt-6 rounded-bento border border-border-hairline bg-page p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <ListTodo className="h-5 w-5 text-brand" /> Tugas minggu ini
          </h2>
          <div className="flex rounded-full bg-lavender-50 p-1" role="tablist" aria-label="Saring tugas">
            {([["semua", "Semua"], ["belum", "Belum selesai"], ["selesai", "Selesai"]] as [View, string][]).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={view === id}
                onClick={() => setView(id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${view === id ? "bg-brand text-white shadow-pop" : "text-ink-muted hover:text-ink"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-10 text-center">
            <img src="/assets/opportunity-os/creative-assets.webp" alt="" className="mx-auto h-28 w-40 rounded-2xl object-cover" loading="lazy" />
            <p className="mt-4 font-display text-lg font-bold text-ink">
              {view === "selesai" ? "Belum ada yang selesai" : "Daftar ini kosong"}
            </p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-ink-muted">
              {view === "selesai"
                ? "Centang satu tugas di atas dan ia akan pindah ke sini."
                : "Tulis satu prioritas kecil di kolom tambah tugas. Satu saja cukup untuk mulai."}
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-border-subtle">
            <AnimatePresence initial={false}>
              {visible.map((t) => (
                <motion.li
                  key={t.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                  className="flex items-start gap-3 py-3.5"
                >
                  <button
                    onClick={() => toggleChecklistItem("minggu-ini", t.id)}
                    aria-label={t.completed ? `Batalkan selesai: ${t.text}` : `Tandai selesai: ${t.text}`}
                    aria-pressed={t.completed}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${t.completed ? "border-mint bg-mint text-white" : "border-lavender-300 bg-page text-transparent hover:border-brand"}`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                  </button>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm font-medium leading-snug ${t.completed ? "text-ink-light line-through" : "text-ink"}`}>{t.text}</span>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${PRIORITY_META[t.priority ?? "p1"].chip}`}>
                      {PRIORITY_META[t.priority ?? "p1"].label}{t.tag ? ` · ${t.tag}` : ""}
                    </span>
                  </span>
                  <label className="sr-only" htmlFor={`prio-${t.id}`}>Ubah prioritas {t.text}</label>
                  <select
                    id={`prio-${t.id}`}
                    value={t.priority ?? "p1"}
                    onChange={(e) => updateChecklistItem("minggu-ini", t.id, { priority: e.target.value as Priority })}
                    className="hidden rounded-full border border-border-hairline bg-canvas px-2.5 py-1.5 text-xs font-semibold text-ink-muted outline-none focus:border-brand sm:block"
                  >
                    <option value="p0">Utama</option>
                    <option value="p1">Penting</option>
                    <option value="p2">Santai</option>
                  </select>
                  <button
                    onClick={() => deleteChecklistItem("minggu-ini", t.id)}
                    aria-label={`Hapus tugas: ${t.text}`}
                    className="rounded-full p-2 text-ink-light transition hover:bg-coral-pale hover:text-coral-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>

      {/* Inbox captures + project next actions */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section aria-label="Tangkapan tugas dari Inbox" className="rounded-bento border border-border-hairline bg-page p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Inbox className="h-5 w-5 text-brand" /> Dari Inbox
          </h2>
          {taskCaptures.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Tidak ada tangkapan tugas yang menunggu dipilah. Tangkap ide atau tugas dari Home, lalu ubah jadi tugas di sini atau di{" "}
              <Link to="/inbox" className="font-bold text-brand-strong underline-offset-2 hover:underline">Inbox</Link>.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {taskCaptures.map((c) => (
                <li key={c.id} className="flex items-center gap-3 rounded-2xl bg-lavender-50 px-4 py-3">
                  <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-ink">{c.text}</span>
                  <button
                    onClick={() => convertCaptureToTask(c.id)}
                    className="shrink-0 rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white shadow-pop transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Jadikan tugas
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-label="Langkah berikutnya proyek" className="rounded-bento border border-border-hairline bg-page p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Layers className="h-5 w-5 text-brand" /> Langkah proyek berikutnya
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="rounded-2xl bg-lavender-50 px-4 py-3">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-strong">Tugas akhir · {academic.sintaStatus}</span>
              <span className="mt-1 block leading-snug text-ink">{academic.notes}</span>
            </li>
            <li className="rounded-2xl bg-lavender-50 px-4 py-3">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-strong">{freelance.projectName}</span>
              <span className="mt-1 block leading-snug text-ink">{freelance.nextMilestone}</span>
            </li>
          </ul>
          <Link to="/projects" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-strong underline-offset-2 hover:underline">
            Buka Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};
