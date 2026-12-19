import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Leaf, Pencil, Plus, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { TimeHorizon } from "../types";
import { quotes } from "../data/quotes";
import { PageHero, ThinRing, btnPrimary, btnSoft, cardCls, inputCls } from "../components/PageShell";

/* Vision & Reflection: periode rencana, refleksi, review mingguan, dan kutipan yang berganti otomatis. */

const PLAN_PERIODS: { id: TimeHorizon; label: string; span: string }[] = [
  { id: "minggu-ini", label: "Minggu Ini", span: "Fokus terdekat" },
  { id: "bulan-depan", label: "Bulan Depan", span: "Target berikutnya" },
  { id: "3-6-bulan", label: "3–6 Bulan", span: "Target menengah" },
  { id: "1-tahun", label: "1 Tahun", span: "Target tahunan" },
  { id: "visi-karir", label: "Visi Karier", span: "Arah karier" },
];

const REVIEW_PROMPTS = [
  { key: "worked", label: "Apa yang berjalan baik minggu ini?" },
  { key: "drained", label: "Apa yang paling menguras energi?" },
  { key: "followUp", label: "Peluang apa yang perlu ditindaklanjuti?" },
  { key: "drop", label: "Apa yang sebaiknya dilepas atau ditunda?" },
  { key: "focus", label: "Fokus utama minggu depan apa?" },
] as const;

export const VisionPage: React.FC = () => {
  const {
    state, updateRoadmapFocus, toggleChecklistItem, addChecklistItem, deleteChecklistItem,
    addCapture, addReview, deleteReview,
  } = useApp();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<TimeHorizon>("minggu-ini");
  const [editingFocus, setEditingFocus] = useState(false);
  const [focusDraft, setFocusDraft] = useState("");
  const [newItem, setNewItem] = useState("");
  const [reflection, setReflection] = useState("");
  const [review, setReview] = useState({ worked: "", drained: "", followUp: "", drop: "", focus: "" });
  const [quoteIndex, setQuoteIndex] = useState(0);

  const vision = state.roadmaps["visi-karir"];
  const current = state.roadmaps[active];
  const done = current.checklist.filter((i) => i.completed).length;
  const pct = current.checklist.length ? (done / current.checklist.length) * 100 : 0;
  const reflections = (state.captures ?? []).filter((c) => c.kind === "refleksi");
  const allQuotes: { text: string; author: string; id?: string }[] = useMemo(
    () => [...quotes, ...(state.customQuotes ?? []).map((q) => ({ text: q.text, author: q.author, id: q.id }))],
    [state.customQuotes]
  );
  const quote = allQuotes[quoteIndex % allQuotes.length];
  useEffect(() => {
    if (allQuotes.length < 2) return;
    const timer = window.setInterval(() => setQuoteIndex((index) => (index + 1) % allQuotes.length), 9000);
    return () => window.clearInterval(timer);
  }, [allQuotes.length]);

  const totalDone = PLAN_PERIODS.reduce(
    (sum, h) => sum + state.roadmaps[h.id].checklist.filter((i) => i.completed).length, 0
  );
  const totalItems = PLAN_PERIODS.reduce((sum, h) => sum + state.roadmaps[h.id].checklist.length, 0);

  const saveReview = () => {
    addReview(review);
    setReview({ worked: "", drained: "", followUp: "", drop: "", focus: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <PageHero
        backgroundImage="/assets/opportunity-os/career-growth.webp"
        eyebrow={<><Leaf className="h-4 w-4" /> Vision & Reflection</>}
        title="Visi dan Evaluasi"
        desc={totalItems === 0
          ? "Tujuan jangka pendek hingga jangka panjang, evaluasi mingguan, dan catatan perkembangan secara berkala."
          : totalDone === totalItems
            ? "Tujuan jangka pendek hingga jangka panjang, evaluasi mingguan, dan catatan perkembangan secara berkala."
            : totalDone > 0
              ? "Tujuan jangka pendek hingga jangka panjang, evaluasi mingguan, dan catatan perkembangan secara berkala."
              : "Tujuan jangka pendek hingga jangka panjang, evaluasi mingguan, dan catatan perkembangan secara berkala."}
        stats={[
          { n: `${totalDone}/${totalItems}`, label: "Langkah selesai" },
          { n: reflections.length, label: "Refleksi" },
          { n: (state.reviews ?? []).length, label: "Review mingguan" },
        ]}
      >
        <div className="mt-6 max-w-xl border-l-[3px] border-[#3D58FF] pl-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8C3FF]">Visi karier</p>
          <p className="mt-1 text-[15px] font-semibold leading-snug text-white">{vision.title}</p>
          {vision.focusStatement && <p className="mt-1 max-w-[42ch] text-[14px] leading-relaxed text-[#E5EAF7]">{vision.focusStatement}</p>}
        </div>
      </PageHero>

      {/* Periode rencana */}
      <section aria-label="Rencana berdasarkan periode rencana" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#111827]">Rencana per periode</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[#34364A]">Daftar target dan langkah pada setiap rentang waktu.</p>
          </div>
          <Link to="/today" className={btnSoft}>Kerjakan hari ini <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5" role="tablist" aria-label="Pilih periode rencana">
          {PLAN_PERIODS.map((h) => {
            const rm = state.roadmaps[h.id];
            const d = rm.checklist.filter((i) => i.completed).length;
            const p = rm.checklist.length ? (d / rm.checklist.length) * 100 : 0;
            const selected = active === h.id;
            return (
              <button
                key={h.id} role="tab" aria-selected={selected} onClick={() => { setActive(h.id); setEditingFocus(false); }}
                className={`${cardCls} min-h-11 p-4 text-left transition hover:border-[#2447F9]/40 ${selected ? "border-[#2447F9]/60 ring-2 ring-[#2447F9]/15" : ""}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block text-[15px] font-semibold text-[#111827]">{h.label}</span>
                    <span className="mt-0.5 block text-[12.5px] font-light text-[#34364A]">{h.span}</span>
                  </span>
                  <ThinRing progress={p} size={44} label={h.label} />
                </span>
                <span className="mt-3 block text-[13px] font-light leading-snug text-[#34364A]">{rm.title}</span>
                <span className="mt-2 block text-[12.5px] font-light tabular-nums text-[#34364A]">{d} dari {rm.checklist.length} selesai</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Detail periode rencana aktif */}
      <section aria-label={`Detail ${current.title}`} className={`${cardCls} mt-4 p-5 sm:p-7`}>
        <div className="flex flex-wrap items-start gap-5">
          <ThinRing progress={pct} size={80} label={current.title} />
          <div className="min-w-0 flex-1">
            <h2 className="text-[24px] font-semibold leading-tight tracking-tight text-[#111827]">{current.title}</h2>
            {editingFocus ? (
              <div className="mt-3 space-y-2">
                <label className="sr-only" htmlFor="vision-focus">Pernyataan fokus</label>
                <textarea id="vision-focus" value={focusDraft} onChange={(e) => setFocusDraft(e.target.value)} rows={3} className={inputCls} />
                <div className="flex gap-2">
                  <button className={btnPrimary} onClick={() => { if (focusDraft.trim()) updateRoadmapFocus(active, focusDraft.trim()); setEditingFocus(false); }}>Simpan fokus</button>
                  <button className={btnSoft} onClick={() => setEditingFocus(false)}>Batal</button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-2 max-w-[62ch] text-[15px] font-light leading-relaxed text-[#34364A]">{current.focusStatement}</p>
                <button className={`${btnSoft} mt-3`} onClick={() => { setFocusDraft(current.focusStatement); setEditingFocus(true); }}>
                  <Pencil className="h-4 w-4" /> Ubah pernyataan fokus
                </button>
              </>
            )}
          </div>
        </div>

        <ul className="mt-6 divide-y divide-[#111827]/[0.07] border-t border-[#111827]/[0.07]">
          <AnimatePresence initial={false}>
            {current.checklist.map((item) => (
              <motion.li
                key={item.id} layout initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-start gap-3 py-3.5"
              >
                <button
                  onClick={() => toggleChecklistItem(active, item.id)}
                  aria-pressed={item.completed}
                  aria-label={item.completed ? `Tandai belum selesai: ${item.text}` : `Tandai selesai: ${item.text}`}
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${item.completed ? "border-[#2447F9] bg-[#2447F9] text-white" : "border-[#111827]/25 bg-white text-transparent hover:border-[#2447F9]"}`}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </button>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[15px] font-light leading-relaxed ${item.completed ? "text-[#6B7280] line-through" : "text-[#30334C]"}`}>{item.text}</span>
                  {item.tag && <span className="mt-1 inline-block rounded-full bg-[#EEF1FA] px-2.5 py-0.5 text-[12px] font-medium text-[#30385F]">{item.tag}</span>}
                </span>
                <button
                  onClick={() => deleteChecklistItem(active, item.id)}
                  aria-label={`Hapus: ${item.text}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#34364A] transition hover:bg-[#EEF2FF] hover:text-[#354C9A]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {current.checklist.length === 0 && (
            <li className="py-6 text-[14.5px] font-light text-[#34364A]">Belum ada daftar pada rentang waktu ini. Tambahkan daftar pertama untuk memulai.</li>
          )}
        </ul>
        <form
          className="mt-4 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => { e.preventDefault(); if (newItem.trim()) { addChecklistItem(active, newItem.trim(), "p1", "Vision"); setNewItem(""); } }}
        >
          <label className="sr-only" htmlFor="vision-new-item">Langkah baru untuk periode rencana ini</label>
          <input id="vision-new-item" value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder="Tambah langkah untuk periode rencana ini…" className={inputCls} />
          <button type="submit" disabled={!newItem.trim()} className={`${btnPrimary} shrink-0`}><Plus className="h-4 w-4" /> Tambah langkah</button>
        </form>
      </section>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        {/* Review mingguan */}
        <section aria-label="Review mingguan" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="text-[20px] font-semibold tracking-tight text-[#111827]">Review mingguan</h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">Lima pertanyaan, jawab seperlunya. Tersimpan lokal dan ikut backup, tidak dibagikan ke mana pun.</p>
          <div className="mt-4 space-y-3">
            {REVIEW_PROMPTS.map((p) => (
              <div key={p.key}>
                <label htmlFor={`review-${p.key}`} className="text-[13.5px] font-medium text-[#30385F]">{p.label}</label>
                <textarea
                  id={`review-${p.key}`} rows={2} value={review[p.key]}
                  onChange={(e) => setReview((r) => ({ ...r, [p.key]: e.target.value }))}
                  className={`${inputCls} mt-1`} placeholder="Tulis singkat saja…"
                />
              </div>
            ))}
          </div>
          <button className={`${btnPrimary} mt-4`} disabled={!review.worked.trim() && !review.focus.trim()} onClick={saveReview}>
            Simpan review
          </button>

          {(state.reviews ?? []).length > 0 && (
            <ul className="mt-6 space-y-3 border-t border-[#111827]/[0.07] pt-5">
              {(state.reviews ?? []).map((r) => (
                <li key={r.id} className="rounded-[12px] bg-[#F6F8FD] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[13px] font-medium tabular-nums text-[#34364A]">
                      {new Date(r.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <button onClick={() => deleteReview(r.id)} aria-label="Hapus review ini" className="grid h-9 w-9 place-items-center rounded-full text-[#34364A] hover:bg-[#EEF2FF] hover:text-[#354C9A]">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  {REVIEW_PROMPTS.filter((p) => r[p.key]?.trim()).map((p) => (
                    <p key={p.key} className="mt-2 text-[14px] font-light leading-relaxed text-[#30334C]">
                      <span className="font-medium text-[#30385F]">{p.label.replace("?", "")}: </span>{r[p.key]}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="space-y-4">
          {/* Kutipan berganti otomatis, tanpa kontrol interaktif */}
          <section aria-label="Kutipan pilihan" aria-live="polite" className="relative overflow-hidden border-l-[3px] border-[#2447F9] bg-[#111827] px-5 py-5 text-white sm:px-7 sm:py-6">
            <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3">
              <span aria-hidden="true" className="font-display text-[58px] leading-[0.8] text-[#3D58FF]">“</span>
              <AnimatePresence mode="wait" initial={false}>
                {quote && (
                  <motion.div key={quoteIndex} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: reduceMotion ? 0 : 0.35 }} className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9D4FF]">Kutipan pilihan</p>
                    <blockquote className="mt-3 max-w-[38ch] font-display text-[23px] font-medium leading-[1.38] text-white sm:text-[27px]">“{quote.text}”</blockquote>
                    <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.1em] text-[#E5E9F2]">— {quote.author}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Refleksi */}
          <section aria-label="Jurnal refleksi" className={`${cardCls} p-5 sm:p-7`}>
            <h2 className="text-[20px] font-semibold tracking-tight text-[#111827]">Jurnal refleksi</h2>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">
              Catatan refleksi dari Inbox tampil di sini. Pribadi, tersimpan lokal, tidak dibagikan.
            </p>
            <form
              className="mt-4 space-y-2"
              onSubmit={(e) => { e.preventDefault(); if (reflection.trim()) { addCapture("refleksi", reflection.trim()); setReflection(""); } }}
            >
              <label className="sr-only" htmlFor="vision-reflection">Tulis refleksi baru</label>
              <textarea id="vision-reflection" rows={3} value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="Catatan pembelajaran hari ini" className={inputCls} />
              <button type="submit" disabled={!reflection.trim()} className={btnPrimary}><Plus className="h-4 w-4" /> Simpan refleksi</button>
            </form>
            {reflections.length === 0 ? (
              <p className="mt-5 border-t border-[#111827]/[0.07] pt-4 text-[14px] font-light text-[#34364A]">
                Belum ada daftar refleksi. Tambahkan catatan melalui <Link className="font-medium text-[#2447F9] underline" to="/inbox">Inbox</Link> dengan jenis refleksi.
              </p>
            ) : (
              <ul className="mt-5 space-y-3 border-t border-[#111827]/[0.07] pt-5">
                {reflections.map((c) => (
                  <li key={c.id} className="rounded-[12px] bg-[#F6F8FD] p-4">
                    <p className="text-[12.5px] font-light tabular-nums text-[#34364A]">
                      {new Date(c.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-light leading-relaxed text-[#30334C]">{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
