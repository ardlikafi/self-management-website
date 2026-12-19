import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bookmark, BookmarkCheck, Briefcase, ChevronDown, ExternalLink, Plus,
  Search, ShieldAlert, Trash2,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import type { ApplicationStatus, CareerCategory } from "../types";
import { DailyChangePanel } from "../components/DailyChangePanel";
import { isExpired } from "../lib/dailyChanges";

/* Career (Modul 4): jalur eksplorasi dari data existing, pipeline lamaran nyata,
   dan portal tersimpan. Jalur bukan lowongan aktif; angka gaji lama tidak
   ditampilkan karena belum terverifikasi dari sumber lowongan. */

const CATEGORIES: CareerCategory[] = [
  "Semua", "Corporate Industri", "High-Value Freelance",
  "Community & Web3", "AI & Data", "Quick Cash",
];

const STAGES: { id: ApplicationStatus; label: string }[] = [
  { id: "Wishlist", label: "Akan dilamar" },
  { id: "Applied", label: "Dikirim" },
  { id: "Interview", label: "Interview" },
  { id: "Offer", label: "Offer" },
  { id: "Rejected", label: "Ditolak / Arsip" },
];

const inputCls =
  "mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20";
const pillPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#2447F9] px-5 text-[14px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2";
const pillSoft =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#EEF2FF] px-5 text-[14px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2";

const fmtDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

export const CareerPage: React.FC = () => {
  const { state, toggleSavedCareerTrack, addApplication, updateApplicationStatus, deleteApplication } = useApp();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CareerCategory>("Semua");
  const [onlySaved, setOnlySaved] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState<ApplicationStatus | "semua" | "expired">("semua");
  const [showExpiredTracks, setShowExpiredTracks] = useState(false);
  const [deadline, setDeadline] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [channel, setChannel] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");

  const savedIds = state.savedCareerTrackIds ?? [];
  const applications = state.activeOps.applications;
  const savedPortals = state.portals.filter((p) => p.isBookmarked && !isExpired(p));
  const expiredTracks = state.careerTracks.filter((t) => isExpired(t));

  const tracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.careerTracks.filter((t) => {
      if (isExpired(t) !== showExpiredTracks) return false;
      if (category !== "Semua" && t.category !== category) return false;
      if (onlySaved && !savedIds.includes(t.id)) return false;
      if (!q) return true;
      return `${t.title} ${t.category} ${t.frontSummary} ${t.targetEntities.join(" ")}`
        .toLowerCase().includes(q);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.careerTracks, query, category, onlySaved, showExpiredTracks, savedIds.join(",")]);

  const visibleApps = applications.filter((a) => stageFilter === "expired" ? isExpired(a) : !isExpired(a) && (stageFilter === "semua" || a.status === stageFilter));

  const submitApplication = () => {
    if (!company.trim() || !role.trim()) {
      setFormError("Isi nama perusahaan dan posisi yang dilamar atau dituju.");
      return;
    }
    addApplication({
      company: company.trim(),
      role: role.trim(),
      portalOrChannel: channel.trim() || "Dicatat manual",
      appliedDate: new Date().toISOString().slice(0, 10),
      status: "Wishlist",
      notes: notes.trim(),
      discoveredAt: new Date().toISOString().slice(0, 10),
      expiresAt: deadline || undefined,
    });
    setCompany(""); setRole(""); setChannel(""); setNotes(""); setDeadline("");
    setFormError(""); setShowForm(false); setStageFilter("semua");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[18px] border border-[#111827]/35 bg-[#111827] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-[#2447F9]" aria-hidden="true" />
        <div className="grid sm:grid-cols-[1.25fr_1fr]">
          <div className="p-6 sm:p-9">
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-lavender-300">
              <Briefcase className="h-4 w-4" /> CAREER · PENGEMBANGAN KARIER
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-[50px]">
              Pengembangan Karier
            </h1>
            <p className="mt-3 max-w-[52ch] text-base font-normal leading-relaxed text-[#EEF2FF]">
              {state.careerTracks.filter((track) => !isExpired(track)).length} jalur karier yang relevan beserta persyaratan kompetensi, bukti portofolio, dan tahapan persiapan.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/15 pt-4 sm:flex sm:flex-wrap">
              {[
                { n: state.careerTracks.length, label: "Jalur eksplorasi" },
                { n: applications.length, label: "Lamaran tercatat" },
                { n: savedPortals.length, label: "Portal tersimpan" },
                { n: savedIds.length, label: "Jalur disimpan" },
              ].map((s, i) => (
                <div key={s.label} className={i ? "sm:ml-6 sm:border-l sm:border-white/15 sm:pl-6" : ""}>
                  <dd className="text-[28px] font-medium leading-none tabular-nums">{s.n}</dd>
                  <dt className="mt-1 text-[13px] font-light text-[#DCE4FF]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative hidden min-h-[260px] sm:block" aria-hidden="true">
            <img
              src="/assets/opportunity-os/career-growth.webp"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-transparent to-transparent" />
          </div>
        </div>
      </motion.header>

      <p className="mt-4 flex items-start gap-2 rounded-xl border border-black/[0.07] bg-white px-4 py-3 text-[13.5px] font-light leading-relaxed text-[#34364A]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#2447F9]" aria-hidden="true" />
        <span>
          Jalur di bawah adalah <strong className="font-medium text-[#1B1426]">arah eksplorasi, bukan lowongan aktif</strong> dan
          bukan janji penghasilan. Nama perusahaan adalah contoh target untuk diteliti, bukan bukti ada
          pembukaan. Angka gaji catatan lama tidak ditampilkan karena belum terverifikasi dari sumber lowongan;
          cek selalu di portal resmi sebelum melamar.
        </span>
      </p>

      <DailyChangePanel entries={[...state.careerTracks, ...applications]} label="Career" />
      {(showExpiredTracks || stageFilter === "expired") && <p className="mt-4 rounded-xl border border-black/[0.07] bg-white px-4 py-3 text-[13.5px] font-light text-[#34364A]">Kedaluwarsa. Daftar ini pernah ditampilkan dan kini tersimpan sebagai riwayat.</p>}

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <label className="sr-only" htmlFor="career-search">Cari jalur karir</label>
          <input
            id="career-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari jalur, kategori, atau target perusahaan…"
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter kategori jalur">
          {CATEGORIES.map((cat) => {
            const count = cat === "Semua" ? state.careerTracks.length : state.careerTracks.filter((t) => t.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
                  active ? "bg-[#111827] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"
                }`}
              >
                {cat} <span className="tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
          <button
            onClick={() => setOnlySaved((v) => !v)}
            aria-pressed={onlySaved}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
              onlySaved ? "bg-[#2447F9] text-white" : "bg-white text-[#3B2A63] ring-1 ring-black/10 hover:bg-[#EEF2FF]"
            }`}
          >
            <Bookmark className="h-4 w-4" /> Tersimpan <span className="tabular-nums opacity-70">{savedIds.length}</span>
          </button>
          <button
            onClick={() => setShowExpiredTracks((v) => !v)}
            aria-pressed={showExpiredTracks}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${showExpiredTracks ? "bg-[#B33A28] text-white" : "bg-white text-[#3B2A63] ring-1 ring-black/10 hover:bg-[#FDECEC]"}`}
          >
            Riwayat Kedaluwarsa <span className="tabular-nums opacity-70">{expiredTracks.length}</span>
          </button>
        </div>
      </div>

      {tracks.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
          <p className="text-[17px] font-medium text-[#1B1426]">Tidak ada daftar yang sesuai</p>
          <p className="mx-auto mt-1 max-w-[44ch] text-[14px] font-light text-[#34364A]">
            {onlySaved && savedIds.length === 0
              ? "Belum ada daftar jalur tersimpan. Gunakan tombol Simpan pada jalur yang dipilih."
              : "Periksa kembali kata pencarian atau kategori."}
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {tracks.map((track) => {
            const saved = savedIds.includes(track.id);
            const open = openId === track.id;
            return (
              <article
                key={track.id}
                className="flex flex-col rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-16px_rgba(43,39,51,.25)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(30,15,56,.05),0_14px_30px_-16px_rgba(91,33,182,.28)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#2447F9]">{track.category}</p>
                  <span className="shrink-0 rounded-full bg-[#FDECEC] px-2.5 py-1 text-[11.5px] font-medium text-[#2447F9]">
                    {track.urgencyLevel === "High" ? "Prioritas tinggi" : track.urgencyLevel === "Strategic" ? "Strategis" : "Menengah"}
                  </span>
                </div>
                <h2 className="mt-2 text-[21px] font-semibold leading-snug tracking-tight text-[#1B1426] [text-wrap:balance]">
                  {track.title}
                </h2>
                <p className="mt-2 text-[14.5px] font-light leading-relaxed text-[#34364A] [text-wrap:pretty]">
                  {track.frontSummary}
                </p>
                <p className="mt-3 text-[13px] font-light text-[#34364A]">
                  <span className="font-medium text-[#3B2A63]">Contoh target diteliti:</span>{" "}
                  {track.targetEntities.join(" · ")}
                </p>
                <p className="mt-1 text-[12.5px] font-light text-[#6B7280]">
                  {track.discoveredAt ? `Ditemukan ${fmtDate(track.discoveredAt)}` : "Data awal"}
                  {track.expiresAt ? ` · tenggat ${fmtDate(track.expiresAt)}` : " · tanpa tenggat"}
                  {isExpired(track) && <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600">Kedaluwarsa</span>}
                </p>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-4 border-t border-black/[0.06] pt-4">
                        <div>
                          <h3 className="text-[13px] font-medium uppercase tracking-[0.05em] text-[#3B2A63]">Bukti portofolio</h3>
                          <ul className="mt-1.5 space-y-1">
                            {track.highlightPortfolio.map((h) => (
                              <li key={h} className="flex gap-2 text-[14px] font-light leading-relaxed text-[#34364A]">
                                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#2447F9]" aria-hidden="true" />{h}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-[13px] font-medium uppercase tracking-[0.05em] text-[#3B2A63]">Langkah masuk</h3>
                          <ol className="mt-1.5 space-y-1">
                            {track.entryTactics.map((t, i) => (
                              <li key={t} className="flex gap-2 text-[14px] font-light leading-relaxed text-[#34364A]">
                                <span className="shrink-0 font-medium tabular-nums text-[#2447F9]">{i + 1}.</span>{t}
                              </li>
                            ))}
                          </ol>
                        </div>
                        {track.warningRedFlags && (
                          <p className="rounded-xl bg-[#FFF7F3] px-3.5 py-2.5 text-[13.5px] font-light leading-relaxed text-[#7C3A21]">
                            <strong className="font-medium">Waspada:</strong> {track.warningRedFlags}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <button
                    onClick={() => setOpenId(open ? null : track.id)}
                    aria-expanded={open}
                    className={pillPrimary}
                  >
                    {open ? "Tutup detail" : "Lihat detail"}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  </button>
                  <button
                    onClick={() => toggleSavedCareerTrack(track.id)}
                    aria-pressed={saved}
                    className={pillSoft}
                  >
                    {saved ? <BookmarkCheck className="h-4 w-4 text-[#2447F9]" /> : <Bookmark className="h-4 w-4" />}
                    {saved ? "Tersimpan" : "Simpan jalur"}
                  </button>
                  <Link to={track.category === "AI & Data" ? "/resources?cat=data-peta" : track.category === "Quick Cash" ? "/resources?cat=seo-konten" : "/resources?cat=coding-belajar"} className={pillSoft}>Resource terkait</Link>
                  {track.url && (
                    <a href={track.url} target="_blank" rel="noreferrer" className={pillSoft}>Sumber resmi <ExternalLink className="h-4 w-4" /></a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="mt-10" aria-labelledby="pipeline-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="pipeline-heading" className="text-[26px] font-semibold tracking-tight text-[#1B1426]">
              Pipeline lamaran
            </h2>
            <p className="mt-1 max-w-[56ch] text-[14.5px] font-light text-[#34364A]">
              Catatan lamaranmu sendiri. Geser statusnya begitu ada kabar, tanpa mengarang balasan perusahaan.
            </p>
          </div>
          <button onClick={() => setShowForm((v) => !v)} aria-expanded={showForm} className={pillPrimary}>
            <Plus className="h-4 w-4" /> Catat lamaran
          </button>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter tahap lamaran">
          <button
            onClick={() => setStageFilter("semua")}
            aria-pressed={stageFilter === "semua"}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
              stageFilter === "semua" ? "bg-[#111827] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"
            }`}
          >
            Semua <span className="tabular-nums opacity-70">{applications.length}</span>
          </button>
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => setStageFilter(s.id)}
              aria-pressed={stageFilter === s.id}
              className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
                stageFilter === s.id ? "bg-[#111827] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"
              }`}
            >
              {s.label} <span className="tabular-nums opacity-70">{applications.filter((a) => a.status === s.id).length}</span>
            </button>
          ))}
          <button
            onClick={() => setStageFilter("expired")}
            aria-pressed={stageFilter === "expired"}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${stageFilter === "expired" ? "bg-[#B33A28] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#FDECEC]"}`}
          >
            Riwayat Kedaluwarsa <span className="tabular-nums opacity-70">{applications.filter((a) => isExpired(a)).length}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showForm && (
            <motion.form
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden"
              onSubmit={(e) => { e.preventDefault(); submitApplication(); }}
            >
              <div className="mt-4 grid gap-3 rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04)] sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="app-company">Perusahaan</label>
                  <input id="app-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Mis. PT Contoh Sejahtera" className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="app-role">Posisi</label>
                  <input id="app-role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Mis. IT Staff" className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="app-channel">Sumber peluang</label>
                  <input id="app-channel" value={channel} onChange={(e) => setChannel(e.target.value)} placeholder="Mis. Website resmi perusahaan" className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="app-deadline">Tenggat, bila ada di sumber</label>
                  <input id="app-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor="app-notes">Catatan tindak lanjut</label>
                  <input id="app-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Mis. Periksa kembali jadwal pembukaan pada minggu berikutnya" className={inputCls} />
                </div>
                {formError && <p className="text-sm font-medium text-red-600 sm:col-span-2">{formError}</p>}
                <div className="flex gap-2 sm:col-span-2">
                  <button type="submit" className={pillPrimary}>Simpan lamaran</button>
                  <button type="button" onClick={() => setShowForm(false)} className={pillSoft}>Batal</button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {visibleApps.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
            <p className="text-[17px] font-medium text-[#1B1426]">Belum ada daftar pada tahap ini</p>
            <p className="mx-auto mt-1 max-w-[44ch] text-[14px] font-light text-[#34364A]">
              Tambahkan daftar pertama untuk memulai, atau pilih tahap lain untuk melihat daftar yang tersedia.
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-black/[0.06] rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(30,15,56,.04)]">
            {visibleApps.map((app) => (
              <li key={app.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[16px] font-medium text-[#1B1426]">{app.role}</p>
                  <p className="mt-0.5 text-[13.5px] font-light text-[#34364A]">
                    {app.company} · {app.portalOrChannel} · dicatat <span className="tabular-nums">{fmtDate(app.appliedDate)}</span>
                    {app.expiresAt ? <> · tenggat <span className="tabular-nums">{fmtDate(app.expiresAt)}</span></> : " · tanpa tenggat"}
                    {isExpired(app) && <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600">Kedaluwarsa</span>}
                  </p>
                  {app.notes && (
                    <p className="mt-1 text-[13.5px] font-light leading-relaxed text-[#34364A]">{app.notes}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <label className="sr-only" htmlFor={`stage-${app.id}`}>Tahap lamaran {app.role}</label>
                  <select
                    id={`stage-${app.id}`}
                    value={app.status}
                    onChange={(e) => updateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                    className="min-h-11 rounded-full border border-black/10 bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] outline-none focus:border-[#2447F9]"
                  >
                    {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                  <button
                    onClick={() => { if (window.confirm(`Hapus catatan lamaran ${app.role} di ${app.company}?`)) deleteApplication(app.id); }}
                    aria-label={`Hapus lamaran ${app.role}`}
                    className="grid h-11 w-11 place-items-center rounded-full text-[#6B7280] transition hover:bg-[#FDECEC] hover:text-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="portal-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="portal-heading" className="text-[26px] font-semibold tracking-tight text-[#1B1426]">
              Portal tersimpan
            </h2>
            <p className="mt-1 max-w-[56ch] text-[14.5px] font-light text-[#34364A]">
              {savedPortals.length} daftar peluang yang ditandai pada Opportunities. Status verifikasinya tetap apa adanya,
              periksa sendiri sebelum mengirim data pribadi.
            </p>
          </div>
          <Link to="/discover" className={pillSoft}>Buka Discover</Link>
        </div>
        {savedPortals.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
            <p className="text-[17px] font-medium text-[#1B1426]">Belum ada daftar tersimpan</p>
            <p className="mx-auto mt-1 max-w-[44ch] text-[14px] font-light text-[#34364A]">
              Tandai portal di Discover supaya muncul di sini.
            </p>
          </div>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedPortals.slice(0, 9).map((p) => (
              <li key={p.id} className="rounded-2xl border border-black/[0.07] bg-white p-4 shadow-[0_1px_2px_rgba(30,15,56,.04)]">
                <p className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#2447F9]">{p.category}</p>
                <p className="mt-1 truncate text-[15.5px] font-medium text-[#1B1426]">{p.name}</p>
                <p className="mt-1 line-clamp-2 text-[13.5px] font-light leading-relaxed text-[#34364A]">{p.strategicNote}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${
                    p.verification === "diperiksa" ? "bg-[#E6F4EA] text-[#137333]"
                    : p.verification === "berisiko" ? "bg-[#FCE8E6] text-[#A50E0E]"
                    : "bg-[#FEF7E0] text-[#7A5A00]"
                  }`}>
                    {p.verification === "diperiksa" ? "Diperiksa" : p.verification === "berisiko" ? "Berisiko" : "Belum diverifikasi"}
                  </span>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-[13px] font-medium text-[#2447F9] transition hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                  >
                    Kunjungi <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
        {savedPortals.length > 9 && (
          <p className="mt-3 text-[13.5px] font-light text-[#34364A]">
            Menampilkan 9 dari <span className="tabular-nums">{savedPortals.length}</span> portal tersimpan. Sisanya ada di Discover.
          </p>
        )}
      </section>
    </div>
  );
};
