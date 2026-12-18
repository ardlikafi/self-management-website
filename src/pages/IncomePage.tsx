import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FlaskConical, Plus, Search, ShieldAlert, Trash2, Wallet } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { IncomeExperiment, IncomeStage, IncomeTrack, IncomeTxType } from "../types";

/* Income Lab (Modul 4): eksperimen penghasilan jujur. Ringkasan hanya dari
   transaksi yang dicatat pengguna; pending dipisah dari yang sudah diterima.
   Tanpa data hasil, keadaan kosong yang ditampilkan, bukan angka karangan. */

const TRACKS: IncomeTrack[] = [
  "Affiliate", "Microstock", "Freelance", "Survei & Riset Pengguna",
  "User Testing", "Microtask", "Produk Digital", "Lainnya",
];

const STAGES: { id: IncomeStage; label: string }[] = [
  { id: "ide", label: "Ide" },
  { id: "riset", label: "Riset" },
  { id: "uji", label: "Uji" },
  { id: "validasi", label: "Validasi" },
  { id: "aktif", label: "Aktif" },
  { id: "jeda", label: "Jeda" },
  { id: "arsip", label: "Arsip" },
];

const stageLabel = (id: IncomeStage) => STAGES.find((s) => s.id === id)?.label ?? id;
const rp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const sums = (exp: IncomeExperiment) => {
  const tx = exp.transactions ?? [];
  return {
    masuk: tx.filter((t) => t.type === "pemasukan").reduce((a, t) => a + t.amount, 0),
    keluar: tx.filter((t) => t.type === "pengeluaran").reduce((a, t) => a + t.amount, 0),
    pending: tx.filter((t) => t.type === "pending").reduce((a, t) => a + t.amount, 0),
  };
};

const inputCls =
  "mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20";
const pillPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5B21B6] px-5 text-[14px] font-medium text-white transition hover:bg-[#4C1D9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2";
const pillSoft =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F1EEF8] px-5 text-[14px] font-medium text-[#3B2A63] transition hover:bg-[#E7E0F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2";

/* Ring tipis biru, sama seperti Projects, hanya untuk progres kerja existing. */
const ThinRing: React.FC<{ value: number }> = ({ value }) => {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-20 w-20 shrink-0" role="img" aria-label={`Progres ${value} persen`}>
      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#E7E7EB" strokeWidth="3" />
        <circle
          cx="40" cy="40" r={r} fill="none" stroke="#2563EB" strokeWidth="3"
          strokeLinecap="butt" strokeDasharray={c}
          strokeDashoffset={c - (Math.min(100, Math.max(0, value)) / 100) * c}
        />
      </svg>
      <span className="absolute inset-0 flex items-baseline justify-center pt-[27px] text-[17px] font-medium tabular-nums text-[#1B1426]">
        {value}<span className="text-[11px] text-[#2563EB]">%</span>
      </span>
    </div>
  );
};

export const IncomePage: React.FC = () => {
  const {
    state, addIncomeExperiment, updateIncomeExperiment, deleteIncomeExperiment,
    addIncomeTransaction, deleteIncomeTransaction,
  } = useApp();
  const reduceMotion = useReducedMotion();
  const experiments = state.incomeExperiments ?? [];
  const freelance = state.activeOps.freelance;

  const [query, setQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState<IncomeTrack | "semua">("semua");
  const [stageFilter, setStageFilter] = useState<IncomeStage | "semua">("semua");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [track, setTrack] = useState<IncomeTrack>("Affiliate");
  const [platform, setPlatform] = useState("");
  const [hypothesis, setHypothesis] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [timeBudget, setTimeBudget] = useState("");
  const [formError, setFormError] = useState("");
  const [txFor, setTxFor] = useState<string | null>(null);
  const [txType, setTxType] = useState<IncomeTxType>("pemasukan");
  const [txAmount, setTxAmount] = useState("");
  const [txNote, setTxNote] = useState("");
  const [txError, setTxError] = useState("");
  const [nextDraft, setNextDraft] = useState<Record<string, string>>({});

  const totals = useMemo(() => {
    const all = experiments.flatMap((e) => e.transactions ?? []);
    const masuk = all.filter((t) => t.type === "pemasukan").reduce((a, t) => a + t.amount, 0);
    const keluar = all.filter((t) => t.type === "pengeluaran").reduce((a, t) => a + t.amount, 0);
    const pending = all.filter((t) => t.type === "pending").reduce((a, t) => a + t.amount, 0);
    return { masuk, keluar, pending, bersih: masuk - keluar, txCount: all.length };
  }, [experiments]);

  const visible = experiments.filter((e) => {
    const q = query.trim().toLowerCase();
    if (trackFilter !== "semua" && e.track !== trackFilter) return false;
    if (stageFilter !== "semua" && e.stage !== stageFilter) return false;
    if (!q) return true;
    return `${e.title} ${e.track} ${e.platform} ${e.hypothesis} ${e.nextAction}`.toLowerCase().includes(q);
  });

  const startFromTrack = (t: IncomeTrack) => {
    setTrack(t);
    setTitle("");
    setShowForm(true);
  };

  const submitExperiment = () => {
    if (!title.trim() || !nextAction.trim()) {
      setFormError("Isi nama eksperimen dan langkah berikutnya. Hipotesis boleh menyusul.");
      return;
    }
    addIncomeExperiment({
      title: title.trim(),
      track,
      platform: platform.trim(),
      hypothesis: hypothesis.trim(),
      stage: "ide",
      nextAction: nextAction.trim(),
      timeBudget: timeBudget.trim() || undefined,
    });
    setTitle(""); setPlatform(""); setHypothesis(""); setNextAction(""); setTimeBudget("");
    setFormError(""); setShowForm(false); setTrackFilter("semua"); setStageFilter("semua"); setQuery("");
  };

  const submitTx = (expId: string) => {
    const amount = Number(txAmount.replace(/[^\d]/g, ""));
    if (!amount || amount <= 0) {
      setTxError("Isi nominal rupiah dari bukti nyata, misalnya 50000.");
      return;
    }
    addIncomeTransaction(expId, {
      date: new Date().toISOString().slice(0, 10),
      type: txType,
      amount,
      note: txNote.trim(),
    });
    setTxAmount(""); setTxNote(""); setTxError(""); setTxFor(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[18px] border border-[#1E0F38]/35 bg-[#1E0F38] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-[#FF5C47]" aria-hidden="true" />
        <div className="grid sm:grid-cols-[1.25fr_1fr]">
          <div className="p-6 sm:p-9">
            <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.07em] text-[#FF9A8A]">
              <FlaskConical className="h-4 w-4" /> Income Lab · Eksperimen Penghasilan
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-[50px]">
              Bangun penghasilan, <span className="text-[#FF5C47]">satu eksperimen</span>{" "}
              <span className="font-light text-[#D8D0EC]">sekali jalan.</span>
            </h1>
            <p className="mt-3 max-w-[52ch] text-base font-light leading-relaxed text-[#E9E3F7]">
              Uji jalur kecil, catat biaya dan hasil yang benar-benar diterima, lalu putuskan lanjut,
              jeda, atau berhenti. Tanpa janji uang, tanpa angka karangan.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-x-4 gap-y-4 border-t border-white/15 pt-4 sm:flex sm:flex-wrap">
              {[
                { n: experiments.length, label: "Eksperimen tercatat" },
                { n: experiments.filter((e) => e.stage === "aktif" || e.stage === "uji" || e.stage === "validasi").length, label: "Sedang diuji / aktif" },
                { n: totals.txCount, label: "Transaksi dicatat" },
              ].map((s, i) => (
                <div key={s.label} className={i ? "sm:ml-8 sm:border-l sm:border-white/15 sm:pl-8" : ""}>
                  <dd className="text-[28px] font-medium leading-none tabular-nums">{s.n}</dd>
                  <dt className="mt-1 text-[13px] font-light text-[#CFC6E4]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative hidden min-h-[260px] sm:block" aria-hidden="true">
            <img
              src="/assets/opportunity-os/income-experiments.webp"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E0F38] via-transparent to-transparent" />
          </div>
        </div>
      </motion.header>

      {/* Ringkasan jujur */}
      <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Ringkasan transaksi tercatat">
        {[
          { label: "Sudah diterima", value: rp(totals.masuk), note: "Hanya pemasukan yang kamu catat" },
          { label: "Biaya tercatat", value: rp(totals.keluar), note: "Pengeluaran eksperimen" },
          { label: "Bersih tercatat", value: rp(totals.bersih), note: "Diterima dikurangi biaya" },
          { label: "Masih pending", value: rp(totals.pending), note: "Belum diterima, tidak dihitung bersih" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#7038E8]">{s.label}</p>
            <p className="mt-1.5 text-[24px] font-medium leading-none tabular-nums text-[#1B1426]">{s.value}</p>
            <p className="mt-1.5 text-[13px] font-light text-[#6D6084]">{s.note}</p>
          </div>
        ))}
      </section>
      {totals.txCount === 0 && (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-black/[0.07] bg-white px-4 py-3 text-[13.5px] font-light leading-relaxed text-[#4A4258]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F9734F]" aria-hidden="true" />
          <span>
            Belum ada transaksi yang dicatat, jadi semua ringkasan di atas memang nol.
            Catat hanya uang yang benar-benar masuk, biaya yang benar-benar keluar, dan pending secara terpisah.
            Hindari skema bayar untuk bergabung dan janji penghasilan pasti.
          </span>
        </p>
      )}

      {/* Kerja freelance existing */}
      <section className="mt-5 rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04)] sm:p-6" aria-labelledby="freelance-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <ThinRing value={freelance.progress} />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#7038E8]">Kerja freelance berjalan</p>
            <h2 id="freelance-heading" className="mt-1 text-[20px] font-semibold leading-snug tracking-tight text-[#1B1426]">
              {freelance.projectName}
            </h2>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4258]">
              {freelance.client} · tenggat {freelance.deadline}. Langkah berikutnya: {freelance.nextMilestone}
            </p>
            <p className="mt-2 text-[13px] font-light text-[#6D6084]">
              Estimasi pembayaran catatan lama <span className="font-medium tabular-nums text-[#3B2A63]">{freelance.payoutEstimation}</span> —
              ini estimasi, <strong className="font-medium text-[#1B1426]">belum diterima</strong> dan tidak masuk ringkasan di atas.
              Begitu uangnya masuk, catat sebagai transaksi eksperimen freelance.
            </p>
          </div>
          <Link to="/projects" className={`${pillSoft} shrink-0`}>Lihat di Projects</Link>
        </div>
      </section>

      {/* Jalur eksperimen */}
      <section className="mt-10" aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="text-[26px] font-semibold tracking-tight text-[#1B1426]">
          Jalur yang bisa diuji
        </h2>
        <p className="mt-1 max-w-[60ch] text-[14.5px] font-light text-[#6D6084]">
          Pilihan jalur saja, belum tentu aktif. Tekan satu jalur untuk memulai eksperimenmu sendiri,
          lalu periksa ketersediaan dan syaratnya di platform resmi.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TRACKS.map((t) => (
            <button
              key={t}
              onClick={() => startFromTrack(t)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E7E0F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
            >
              <Plus className="h-4 w-4" /> {t}
              <span className="tabular-nums opacity-60">{experiments.filter((e) => e.track === t).length}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Daftar eksperimen */}
      <section className="mt-10" aria-labelledby="experiments-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="experiments-heading" className="text-[26px] font-semibold tracking-tight text-[#1B1426]">
              Eksperimenmu
            </h2>
            <p className="mt-1 max-w-[56ch] text-[14.5px] font-light text-[#6D6084]">
              Hipotesis, tahap, langkah berikutnya, dan transaksi nyata dalam satu tempat.
            </p>
          </div>
          <button onClick={() => setShowForm((v) => !v)} aria-expanded={showForm} className={pillPrimary}>
            <Plus className="h-4 w-4" /> Eksperimen baru
          </button>
        </div>

        <div className="mt-4 relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8496]" />
          <label className="sr-only" htmlFor="income-search">Cari eksperimen</label>
          <input
            id="income-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari eksperimen, platform, atau langkah berikutnya…"
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter tahap eksperimen">
          <button
            onClick={() => setStageFilter("semua")}
            aria-pressed={stageFilter === "semua"}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${
              stageFilter === "semua" ? "bg-[#1E0F38] text-white" : "bg-[#F1EEF8] text-[#3B2A63] hover:bg-[#E7E0F7]"
            }`}
          >
            Semua tahap <span className="tabular-nums opacity-70">{experiments.length}</span>
          </button>
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => setStageFilter(s.id)}
              aria-pressed={stageFilter === s.id}
              className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${
                stageFilter === s.id ? "bg-[#1E0F38] text-white" : "bg-[#F1EEF8] text-[#3B2A63] hover:bg-[#E7E0F7]"
              }`}
            >
              {s.label} <span className="tabular-nums opacity-70">{experiments.filter((e) => e.stage === s.id).length}</span>
            </button>
          ))}
          {trackFilter !== "semua" && (
            <button
              onClick={() => setTrackFilter("semua")}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#5B21B6] px-4 text-[13.5px] font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
            >
              Jalur: {trackFilter} · hapus filter
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {showForm && (
            <motion.form
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden"
              onSubmit={(e) => { e.preventDefault(); submitExperiment(); }}
            >
              <div className="mt-4 grid gap-3 rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04)] sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-title">Nama eksperimen</label>
                  <input id="exp-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mis. Uji affiliate bawang hitam" className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-track">Jalur</label>
                  <select id="exp-track" value={track} onChange={(e) => setTrack(e.target.value as IncomeTrack)} className={inputCls}>
                    {TRACKS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-platform">Platform</label>
                  <input id="exp-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} placeholder="Mis. TikTok Shop, Upwork, Adobe Stock" className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-budget">Anggaran waktu</label>
                  <input id="exp-budget" value={timeBudget} onChange={(e) => setTimeBudget(e.target.value)} placeholder="Mis. 3 jam per minggu" className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-hypothesis">Hipotesis</label>
                  <input id="exp-hypothesis" value={hypothesis} onChange={(e) => setHypothesis(e.target.value)} placeholder="Mis. Video pendek edukasi bisa menghasilkan klik dan penjualan pertama" className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="exp-next">Langkah berikutnya</label>
                  <input id="exp-next" value={nextAction} onChange={(e) => setNextAction(e.target.value)} placeholder="Mis. Buat satu video uji dan catat hasilnya" className={inputCls} />
                </div>
                {formError && <p className="text-sm font-medium text-red-600 sm:col-span-2">{formError}</p>}
                <div className="flex gap-2 sm:col-span-2">
                  <button type="submit" className={pillPrimary}>Simpan eksperimen</button>
                  <button type="button" onClick={() => setShowForm(false)} className={pillSoft}>Batal</button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {visible.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
            <Wallet className="mx-auto h-8 w-8 text-[#C5ACF9]" aria-hidden="true" />
            <p className="mt-3 text-[17px] font-medium text-[#1B1426]">
              {experiments.length === 0 ? "Belum ada eksperimen tercatat" : "Tidak ada eksperimen yang cocok"}
            </p>
            <p className="mx-auto mt-1 max-w-[48ch] text-[14px] font-light leading-relaxed text-[#6D6084]">
              {experiments.length === 0
                ? "Mulai dari satu jalur di atas, tulis hipotesis dan langkah berikutnya, lalu catat biaya serta hasil yang benar-benar kamu terima. Belum ada hasil bukan kegagalan, itu titik awal yang jujur."
                : "Coba kata kunci, jalur, atau tahap lain."}
            </p>
            {experiments.length === 0 && (
              <button onClick={() => setShowForm(true)} className={`${pillPrimary} mt-4`}>
                <Plus className="h-4 w-4" /> Mulai eksperimen pertama
              </button>
            )}
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {visible.map((exp) => {
              const s = sums(exp);
              const draft = nextDraft[exp.id] ?? exp.nextAction;
              return (
                <article
                  key={exp.id}
                  className="flex flex-col rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-16px_rgba(43,39,51,.25)] sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#7038E8]">
                      {exp.track}{exp.platform ? ` · ${exp.platform}` : ""}
                    </p>
                    <span className="shrink-0 rounded-full bg-[#F1EEF8] px-2.5 py-1 text-[11.5px] font-medium text-[#3B2A63]">
                      {stageLabel(exp.stage)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-semibold leading-snug tracking-tight text-[#1B1426] [text-wrap:balance]">
                    {exp.title}
                  </h3>
                  {exp.hypothesis && (
                    <p className="mt-2 text-[14px] font-light leading-relaxed text-[#4A4258]">{exp.hypothesis}</p>
                  )}
                  {exp.timeBudget && (
                    <p className="mt-1 text-[13px] font-light text-[#6D6084]">Anggaran waktu: {exp.timeBudget}</p>
                  )}

                  <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-black/[0.06] py-3 text-center">
                    <div>
                      <dd className="text-[15px] font-medium tabular-nums text-[#1B1426]">{rp(s.masuk)}</dd>
                      <dt className="mt-0.5 text-[11.5px] font-light text-[#6D6084]">Diterima</dt>
                    </div>
                    <div>
                      <dd className="text-[15px] font-medium tabular-nums text-[#1B1426]">{rp(s.keluar)}</dd>
                      <dt className="mt-0.5 text-[11.5px] font-light text-[#6D6084]">Biaya</dt>
                    </div>
                    <div>
                      <dd className="text-[15px] font-medium tabular-nums text-[#1B1426]">{rp(s.pending)}</dd>
                      <dt className="mt-0.5 text-[11.5px] font-light text-[#6D6084]">Pending</dt>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor={`next-${exp.id}`}>
                      Langkah berikutnya
                    </label>
                    <div className="mt-1 flex gap-2">
                      <input
                        id={`next-${exp.id}`}
                        value={draft}
                        onChange={(e) => setNextDraft((d) => ({ ...d, [exp.id]: e.target.value }))}
                        className="min-h-11 min-w-0 flex-1 rounded-xl border border-black/10 bg-white px-3.5 text-[14px] font-light text-[#1B1426] outline-none focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20"
                      />
                      <button
                        onClick={() => updateIncomeExperiment(exp.id, { nextAction: draft.trim() || exp.nextAction })}
                        disabled={draft.trim() === exp.nextAction}
                        className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] transition enabled:hover:bg-[#E7E0F7] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>

                  {(exp.transactions ?? []).length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {(exp.transactions ?? []).slice(0, 4).map((t) => (
                        <li key={t.id} className="flex items-center gap-2 text-[13px] font-light text-[#4A4258]">
                          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            t.type === "pemasukan" ? "bg-[#E6F4EA] text-[#137333]"
                            : t.type === "pengeluaran" ? "bg-[#FCE8E6] text-[#A50E0E]"
                            : "bg-[#FEF7E0] text-[#7A5A00]"
                          }`}>
                            {t.type === "pemasukan" ? "Masuk" : t.type === "pengeluaran" ? "Keluar" : "Pending"}
                          </span>
                          <span className="font-medium tabular-nums text-[#1B1426]">{rp(t.amount)}</span>
                          <span className="min-w-0 flex-1 truncate">{t.note || t.date}</span>
                          <button
                            onClick={() => deleteIncomeTransaction(exp.id, t.id)}
                            aria-label={`Hapus transaksi ${rp(t.amount)}`}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#8A8496] transition hover:bg-[#FFF1EC] hover:text-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <AnimatePresence initial={false}>
                    {txFor === exp.id && (
                      <motion.form
                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                        onSubmit={(e) => { e.preventDefault(); submitTx(exp.id); }}
                      >
                        <div className="mt-4 grid gap-3 rounded-xl bg-[#FAF8FF] p-4 sm:grid-cols-3">
                          <div>
                            <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor={`txtype-${exp.id}`}>Jenis</label>
                            <select id={`txtype-${exp.id}`} value={txType} onChange={(e) => setTxType(e.target.value as IncomeTxType)} className={inputCls}>
                              <option value="pemasukan">Sudah diterima</option>
                              <option value="pengeluaran">Biaya keluar</option>
                              <option value="pending">Masih pending</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor={`txamount-${exp.id}`}>Nominal rupiah</label>
                            <input
                              id={`txamount-${exp.id}`}
                              inputMode="numeric"
                              value={txAmount}
                              onChange={(e) => setTxAmount(e.target.value)}
                              placeholder="50000"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor={`txnote-${exp.id}`}>Catatan bukti</label>
                            <input id={`txnote-${exp.id}`} value={txNote} onChange={(e) => setTxNote(e.target.value)} placeholder="Mis. Payout 18 Des" className={inputCls} />
                          </div>
                          {txError && <p className="text-sm font-medium text-red-600 sm:col-span-3">{txError}</p>}
                          <div className="flex gap-2 sm:col-span-3">
                            <button type="submit" className={pillPrimary}>Catat transaksi</button>
                            <button type="button" onClick={() => setTxFor(null)} className={pillSoft}>Batal</button>
                          </div>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    <label className="sr-only" htmlFor={`stage-${exp.id}`}>Tahap eksperimen {exp.title}</label>
                    <select
                      id={`stage-${exp.id}`}
                      value={exp.stage}
                      onChange={(e) => updateIncomeExperiment(exp.id, { stage: e.target.value as IncomeStage })}
                      className="min-h-11 rounded-full border border-black/10 bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] outline-none focus:border-[#7038E8]"
                    >
                      {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    <button
                      onClick={() => { setTxFor(txFor === exp.id ? null : exp.id); setTxError(""); }}
                      aria-expanded={txFor === exp.id}
                      className={pillSoft}
                    >
                      <Plus className="h-4 w-4" /> Transaksi
                    </button>
                    <button
                      onClick={() => { if (window.confirm(`Hapus eksperimen ${exp.title} beserta transaksinya?`)) deleteIncomeExperiment(exp.id); }}
                      aria-label={`Hapus eksperimen ${exp.title}`}
                      className="ml-auto grid h-11 w-11 place-items-center rounded-full text-[#8A8496] transition hover:bg-[#FFF1EC] hover:text-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p className="mt-8 text-[13.5px] font-light leading-relaxed text-[#6D6084]">
        Peluang tersimpan dari Discover bisa kamu jadikan eksperimen di sini secara manual.
        Periksa syarat, wilayah, biaya, dan cara pembayaran di platform resmi sebelum mulai,
        dan jangan bayar untuk bergabung ke skema yang menjanjikan penghasilan pasti.
      </p>
    </div>
  );
};
