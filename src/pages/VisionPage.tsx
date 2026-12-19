import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Heart, Leaf, Pencil, Plus, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { TimeHorizon } from "../types";
import { quotes } from "../data/quotes";
import { PageHero, ThinRing, btnPrimary, btnSoft, cardCls, inputCls } from "../components/PageShell";

/* Vision & Reflection: visi dari roadmap lima horizon yang sudah ada,
   refleksi dari capture jenis refleksi, review mingguan lima pertanyaan,
   kutipan favorit dan kutipan sendiri. Tidak ada pencapaian karangan. */

const HORIZONS: { id: TimeHorizon; label: string; span: string }[] = [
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
    addCapture, addReview, deleteReview, addCustomQuote, deleteCustomQuote, toggleFavoriteQuote,
  } = useApp();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<TimeHorizon>("minggu-ini");
  const [editingFocus, setEditingFocus] = useState(false);
  const [focusDraft, setFocusDraft] = useState("");
  const [newItem, setNewItem] = useState("");
  const [reflection, setReflection] = useState("");
  const [review, setReview] = useState({ worked: "", drained: "", followUp: "", drop: "", focus: "" });
  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showQuoteForm, setShowQuoteForm] = useState(false);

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
  const isFav = (state.favoriteQuotes ?? []).includes(quote?.text ?? "");
  const totalDone = HORIZONS.reduce(
    (sum, h) => sum + state.roadmaps[h.id].checklist.filter((i) => i.completed).length, 0
  );
  const totalItems = HORIZONS.reduce((sum, h) => sum + state.roadmaps[h.id].checklist.length, 0);

  const saveReview = () => {
    addReview(review);
    setReview({ worked: "", drained: "", followUp: "", drop: "", focus: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <PageHero
        variant="paper"
        eyebrow={<><Leaf className="h-4 w-4" /> Visi dan refleksi</>}
        title="Arah dan tujuan"
        desc={totalItems === 0
          ? "Belum ada langkah tersimpan. Tambahkan satu target untuk mulai menyusun rencana."
          : totalDone === totalItems
            ? "Semua langkah yang direncanakan sudah selesai. Catat tujuan berikutnya atau tulis refleksi minggu ini."
            : totalDone > 0
              ? "Sebagian langkah sudah selesai. Pilih periode rencana untuk melanjutkan atau meninjau target yang tersisa."
              : "Pilih periode rencana untuk melihat target dan langkah yang sudah kamu susun."}
        stats={[
          { n: `${totalDone}/${totalItems}`, label: "Langkah selesai" },
          { n: reflections.length, label: "Refleksi" },
          { n: (state.reviews ?? []).length, label: "Review mingguan" },
        ]}
      />

      {/* Timeline horizon */}
      <section aria-label="Rencana berdasarkan jangka waktu" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#231637]">Rencana per periode</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[#4A4457]">Pilih jangka waktu untuk melihat target dan langkah yang sudah kamu catat.</p>
          </div>
          <Link to="/today" className={btnSoft}>Kerjakan hari ini <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5" role="tablist" aria-label="Pilih jangka waktu">
          {HORIZONS.map((h) => {
            const rm = state.roadmaps[h.id];
            const d = rm.checklist.filter((i) => i.completed).length;
            const p = rm.checklist.length ? (d / rm.checklist.length) * 100 : 0;
            const selected = active === h.id;
            return (
              <button
                key={h.id} role="tab" aria-selected={selected} onClick={() => { setActive(h.id); setEditingFocus(false); }}
                className={`${cardCls} min-h-11 p-4 text-left transition hover:border-[#5865D9]/40 ${selected ? "border-[#7038E8]/60 ring-2 ring-[#7038E8]/15" : ""}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block text-[15px] font-semibold text-[#231637]">{h.label}</span>
                    <span className="mt-0.5 block text-[12.5px] font-light text-[#626781]">{h.span}</span>
                  </span>
                  <ThinRing progress={p} size={44} label={h.label} />
                </span>
                <span className="mt-3 block text-[13px] font-light leading-snug text-[#4A4457]">{rm.title}</span>
                <span className="mt-2 block text-[12.5px] font-light tabular-nums text-[#675E75]">{d} dari {rm.checklist.length} selesai</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Detail horizon aktif */}
      <section aria-label={`Detail ${current.title}`} className={`${cardCls} mt-4 p-5 sm:p-7`}>
        <div className="flex flex-wrap items-start gap-5">
          <ThinRing progress={pct} size={80} label={current.title} />
          <div className="min-w-0 flex-1">
            <h2 className="text-[24px] font-semibold leading-tight tracking-tight text-[#231637]">{current.title}</h2>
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
                <p className="mt-2 max-w-[62ch] text-[15px] font-light leading-relaxed text-[#4A4457]">{current.focusStatement}</p>
                <button className={`${btnSoft} mt-3`} onClick={() => { setFocusDraft(current.focusStatement); setEditingFocus(true); }}>
                  <Pencil className="h-4 w-4" /> Ubah pernyataan fokus
                </button>
              </>
            )}
          </div>
        </div>

        <ul className="mt-6 divide-y divide-[#231637]/[0.07] border-t border-[#231637]/[0.07]">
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
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${item.completed ? "border-[#2563EB] bg-[#2563EB] text-white" : "border-[#231637]/25 bg-white text-transparent hover:border-[#7038E8]"}`}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </button>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[15px] font-light leading-relaxed ${item.completed ? "text-[#8A8496] line-through" : "text-[#30334C]"}`}>{item.text}</span>
                  {item.tag && <span className="mt-1 inline-block rounded-full bg-[#F1EEF8] px-2.5 py-0.5 text-[12px] font-medium text-[#30385F]">{item.tag}</span>}
                </span>
                <button
                  onClick={() => deleteChecklistItem(active, item.id)}
                  aria-label={`Hapus: ${item.text}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#675E75] transition hover:bg-[#E8EDFA] hover:text-[#354C9A]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {current.checklist.length === 0 && (
            <li className="py-6 text-[14.5px] font-light text-[#4A4457]">Belum ada checklist di horizon ini. Tambahkan langkah pertama di bawah.</li>
          )}
        </ul>
        <form
          className="mt-4 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => { e.preventDefault(); if (newItem.trim()) { addChecklistItem(active, newItem.trim(), "p1", "Vision"); setNewItem(""); } }}
        >
          <label className="sr-only" htmlFor="vision-new-item">Langkah baru di horizon ini</label>
          <input id="vision-new-item" value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder="Tambah langkah di horizon ini…" className={inputCls} />
          <button type="submit" disabled={!newItem.trim()} className={`${btnPrimary} shrink-0`}><Plus className="h-4 w-4" /> Tambah langkah</button>
        </form>
      </section>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        {/* Review mingguan */}
        <section aria-label="Review mingguan" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="text-[20px] font-semibold tracking-tight text-[#231637]">Review mingguan</h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">Lima pertanyaan, jawab seperlunya. Tersimpan lokal dan ikut backup, tidak dibagikan ke mana pun.</p>
          <div className="mt-4 space-y-3">
            {REVIEW_PROMPTS.map((p) => (
              <div key={p.key}>
                <label htmlFor={`review-${p.key}`} className="text-[13.5px] font-medium text-[#3B2A63]">{p.label}</label>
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
            <ul className="mt-6 space-y-3 border-t border-[#231637]/[0.07] pt-5">
              {(state.reviews ?? []).map((r) => (
                <li key={r.id} className="rounded-[12px] bg-[#F1F4FC] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[13px] font-medium tabular-nums text-[#675E75]">
                      {new Date(r.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <button onClick={() => deleteReview(r.id)} aria-label="Hapus review ini" className="grid h-9 w-9 place-items-center rounded-full text-[#675E75] hover:bg-[#EDE4FD] hover:text-[#4C1D95]">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  {REVIEW_PROMPTS.filter((p) => r[p.key]?.trim()).map((p) => (
                    <p key={p.key} className="mt-2 text-[14px] font-light leading-relaxed text-[#241D36]">
                      <span className="font-medium text-[#3B2A63]">{p.label.replace("?", "")}: </span>{r[p.key]}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="space-y-4">
          {/* Kutipan */}
          <section aria-label="Kutipan pilihan" className="relative overflow-hidden rounded-[20px] border border-[#DCE4F3] bg-gradient-to-br from-[#F0F5FC] via-white to-[#F1EFFB] p-5 text-[#242744] shadow-[0_8px_24px_-18px_rgba(37,39,72,.22)] sm:p-6">
            <div className="absolute inset-y-5 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#5865D9] to-[#8B83E8]" aria-hidden="true" />
            <div className="relative">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#5865D9]">
                {quote?.id ? "Kutipanmu" : "Kutipan pilihan"}
              </p>
              {quote && (
                <>
                  <blockquote className="mt-3 max-w-[38ch] font-serif text-[22px] font-medium leading-[1.35] text-[#24162F] sm:text-[24px]">
                    “{quote.text}”
                  </blockquote>
                  <p className="mt-2 text-[13px] font-medium text-[#6D6278]">— {quote.author}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#24162F]/10 pt-3">
                    <button
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-[#3B2A63] transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#874BEC]"
                      onClick={() => setQuoteIndex((i) => (i + 1) % allQuotes.length)}
                    >
                      Kutipan lain <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-[#3B2A63] transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#874BEC]"
                      aria-pressed={isFav}
                      aria-label={isFav ? "Hapus kutipan dari favorit" : "Simpan kutipan ke favorit"}
                      onClick={() => toggleFavoriteQuote(quote.text)}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? "fill-[#874BEC] text-[#874BEC]" : "text-[#3B2A63]"}`} />
                      {isFav ? "Tersimpan" : "Simpan favorit"}
                    </button>
                    {quote.id && (
                      <button
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-[#6D6278] transition hover:bg-white/70 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#874BEC]"
                        onClick={() => { if (quote.id) deleteCustomQuote(quote.id); setQuoteIndex(0); }}
                      >
                        <Trash2 className="h-4 w-4" /> Hapus kutipan
                      </button>
                    )}
                  </div>
                </>
              )}
              <div className="mt-3">
                <button
                  type="button"
                  aria-expanded={showQuoteForm}
                  aria-controls="custom-quote-form"
                  onClick={() => setShowQuoteForm((open) => !open)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-[13px] font-medium text-[#3B2A63] transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#874BEC]"
                >
                  <Plus className="h-4 w-4" /> {showQuoteForm ? "Tutup" : "Tambah kutipan"}
                </button>
                <AnimatePresence initial={false}>
                  {showQuoteForm && (
                    <motion.form
                      id="custom-quote-form"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="mt-3 space-y-2 overflow-hidden"
                      onSubmit={(e) => { e.preventDefault(); if (quoteText.trim()) { addCustomQuote({ text: quoteText, author: quoteAuthor }); setQuoteText(""); setQuoteAuthor(""); setShowQuoteForm(false); } }}
                    >
                      <label htmlFor="quote-text" className="text-[13px] font-medium text-[#3B2A63]">Tulis kutipan</label>
                      <input id="quote-text" value={quoteText} onChange={(e) => setQuoteText(e.target.value)} placeholder="Kalimat yang ingin kamu simpan" className={inputCls} />
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <label className="sr-only" htmlFor="quote-author">Sumber atau penulis</label>
                        <input id="quote-author" value={quoteAuthor} onChange={(e) => setQuoteAuthor(e.target.value)} placeholder="Penulis atau sumber (opsional)" className={inputCls} />
                        <button type="submit" disabled={!quoteText.trim()} className={`${btnPrimary} shrink-0`}><Plus className="h-4 w-4" /> Simpan</button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* Refleksi */}
          <section aria-label="Jurnal refleksi" className={`${cardCls} p-5 sm:p-7`}>
            <h2 className="text-[20px] font-semibold tracking-tight text-[#231637]">Jurnal refleksi</h2>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">
              Catatan refleksi dari Inbox tampil di sini. Pribadi, tersimpan lokal, tidak dibagikan.
            </p>
            <form
              className="mt-4 space-y-2"
              onSubmit={(e) => { e.preventDefault(); if (reflection.trim()) { addCapture("refleksi", reflection.trim()); setReflection(""); } }}
            >
              <label className="sr-only" htmlFor="vision-reflection">Tulis refleksi baru</label>
              <textarea id="vision-reflection" rows={3} value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="Hari ini aku belajar…" className={inputCls} />
              <button type="submit" disabled={!reflection.trim()} className={btnPrimary}><Plus className="h-4 w-4" /> Simpan refleksi</button>
            </form>
            {reflections.length === 0 ? (
              <p className="mt-5 border-t border-[#231637]/[0.07] pt-4 text-[14px] font-light text-[#4A4457]">
                Belum ada refleksi tercatat. Tulis satu kalimat saja, atau tangkap lewat <Link className="font-medium text-[#4653C2] underline" to="/inbox">Inbox</Link> dengan jenis refleksi.
              </p>
            ) : (
              <ul className="mt-5 space-y-3 border-t border-[#231637]/[0.07] pt-5">
                {reflections.map((c) => (
                  <li key={c.id} className="rounded-[12px] bg-[#F7F4FF] p-4">
                    <p className="text-[12.5px] font-light tabular-nums text-[#675E75]">
                      {new Date(c.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-light leading-relaxed text-[#241D36]">{c.text}</p>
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
