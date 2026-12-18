import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { BookOpen, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_SEED, domainOf, type KnowledgeEntry } from "../data/knowledge";
import type { KnowledgeCategory } from "../types";

/* Knowledge Corner: direktori web berguna terkurasi per kategori.
   Daftar bawaan 44 situs, tambahan pengguna tersimpan lokal. */

const inputCls =
  "mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20";

export const KnowledgePage: React.FC = () => {
  const { state, addKnowledgeSite, deleteKnowledgeSite } = useApp();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get("cat");
  const [activeCat, setActiveCat] = useState<KnowledgeCategory | "semua">(
    KNOWLEDGE_CATEGORIES.some((c) => c.id === catParam) ? (catParam as KnowledgeCategory) : "semua"
  );
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<KnowledgeCategory>("uiux");
  const [access, setAccess] = useState<"gratis" | "sebagian-berbayar">("gratis");
  const [formError, setFormError] = useState("");

  const entries: KnowledgeEntry[] = useMemo(
    () => [
      ...(state.knowledgeSites ?? []).map((s) => ({ ...s, custom: true })),
      ...KNOWLEDGE_SEED,
    ],
    [state.knowledgeSites]
  );
  const freeCount = entries.filter((e) => e.access === "gratis").length;

  const visible = entries.filter((e) => {
    const q = query.trim().toLowerCase();
    const catTitle = KNOWLEDGE_CATEGORIES.find((c) => c.id === e.category)?.title ?? "";
    return (
      (activeCat === "semua" || e.category === activeCat) &&
      (!q || `${e.name} ${domainOf(e.url)} ${e.description} ${catTitle}`.toLowerCase().includes(q))
    );
  });

  const submit = () => {
    const raw = url.trim();
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    let valid = false;
    try {
      const parsed = new URL(normalized);
      valid = parsed.hostname.includes(".");
    } catch {
      valid = false;
    }
    if (!name.trim() || !valid) {
      setFormError("Isi nama dan alamat situs yang valid, misalnya contoh.com.");
      return;
    }
    addKnowledgeSite({
      name: name.trim(),
      url: normalized,
      description: description.trim() || "Situs berguna yang kamu simpan sendiri.",
      category,
      access,
    });
    setName(""); setUrl(""); setDescription(""); setCategory("uiux"); setAccess("gratis");
    setFormError(""); setShowForm(false); setActiveCat("semua"); setQuery("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[18px] border border-[#1E0F38]/35 bg-[#1E0F38] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-[#874BEC]" aria-hidden="true" />
        <div className="p-6 sm:p-9">
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-lavender-300">
            <BookOpen className="h-4 w-4" /> REFERENSI · DIREKTORI BELAJAR
          </p>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.02] tracking-tight sm:text-[52px]">
            Referensi yang kamu butuhkan, <span className="text-lavender-300">tersusun rapi.</span>{" "}
            <span className="font-medium text-[#D8D0EC]">{entries.length} situs.</span>
          </h1>
          <p className="mt-3 max-w-[52ch] text-base font-normal leading-relaxed text-[#E9E3F7]">
            Simpan situs belajar yang berguna, kelompokkan berdasarkan topik, dan buka kembali saat kamu membutuhkannya untuk pekerjaan atau pengembangan diri.
          </p>
          <dl className="mt-6 flex flex-wrap border-t border-white/15 pt-4">
            {[
              { n: entries.length, label: "Situs terkurasi" },
              { n: KNOWLEDGE_CATEGORIES.length, label: "Kategori" },
              { n: freeCount, label: "Gratis diakses" },
            ].map((s, i) => (
              <div key={s.label} className={i ? "ml-7 border-l border-white/15 pl-7 sm:ml-9 sm:pl-9" : ""}>
                <dd className="text-[29px] font-medium leading-none tabular-nums">{s.n}</dd>
                <dt className="mt-1 text-[13px] font-light text-[#CFC6E4]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </motion.header>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8496]" />
          <label className="sr-only" htmlFor="knowledge-search">Cari situs</label>
          <input
            id="knowledge-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari situs, kategori, atau kegunaan…"
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20"
          />
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          aria-expanded={showForm}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5B21B6] px-6 text-[15px] font-medium text-white transition hover:bg-[#4C1D9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" /> Tambah situs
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
            onSubmit={(e) => { e.preventDefault(); submit(); }}
          >
            <div className="mt-4 grid gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-14px_rgba(43,39,51,.22)] sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor="knowledge-name">Nama situs</label>
                <input id="knowledge-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Mis. Godly" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor="knowledge-url">Alamat situs</label>
                <input id="knowledge-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="godly.website" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor="knowledge-desc">Kenapa berguna</label>
                <input id="knowledge-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Satu kalimat kegunaannya buatmu" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor="knowledge-category">Kategori</label>
                <select id="knowledge-category" value={category} onChange={(e) => setCategory(e.target.value as KnowledgeCategory)} className={inputCls}>
                  {KNOWLEDGE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor="knowledge-access">Akses</label>
                <select id="knowledge-access" value={access} onChange={(e) => setAccess(e.target.value as typeof access)} className={inputCls}>
                  <option value="gratis">Gratis</option>
                  <option value="sebagian-berbayar">Sebagian berbayar</option>
                </select>
              </div>
              {formError && <p className="text-sm font-light text-[#B33A28] sm:col-span-2" role="alert">{formError}</p>}
              <div className="flex gap-2 sm:col-span-2">
                <button type="submit" className="min-h-11 rounded-full bg-[#5B21B6] px-6 text-[15px] font-medium text-white transition hover:bg-[#4C1D9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]">Simpan situs</button>
                <button type="button" onClick={() => setShowForm(false)} className="min-h-11 rounded-full bg-[#F1EEF8] px-6 text-[15px] font-medium text-[#3B2A63] transition hover:bg-[#E6DFF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]">Batal</button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Saring kategori situs">
        {[{ id: "semua" as const, title: "Semua" }, ...KNOWLEDGE_CATEGORIES].map((c) => {
          const count = c.id === "semua" ? entries.length : entries.filter((e) => e.category === c.id).length;
          const selected = activeCat === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveCat(c.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-normal transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${selected ? "border-[#1B1426] bg-[#1B1426] text-white" : "border-black/15 bg-white text-[#1B1426] hover:border-[#7038E8]/50"}`}
            >
              {c.title} <span className={`tabular-nums ${selected ? "text-[#874BEC]" : "text-[#5B21B6]"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-black/20 bg-white py-12 text-center">
          <p className="text-lg font-medium text-[#1B1426]">Tidak ada situs yang cocok</p>
          <p className="mx-auto mt-1 max-w-sm text-[15px] font-light text-[#4A4457]">Coba kata kunci atau kategori lain.</p>
        </div>
      ) : (
        KNOWLEDGE_CATEGORIES.map((cat) => {
          const items = visible.filter((e) => e.category === cat.id);
          if (!items.length) return null;
          return (
            <section key={cat.id} className="mt-9" aria-label={cat.title}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-black/15 pb-3">
                <span className="text-[13px] font-semibold tabular-nums text-[#874BEC]">{cat.no}</span>
                <h2 className="text-[25px] font-medium tracking-tight text-[#1B1426]">{cat.title}</h2>
                <p className="text-sm font-light text-[#4A4457]">{cat.desc}</p>
              </div>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((entry) => (
                  <article
                    key={entry.id}
                    className={`flex flex-col rounded-[15px] border bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-14px_rgba(43,39,51,.22)] transition duration-200 hover:-translate-y-0.5 hover:border-[#7038E8]/30 ${entry.featured ? "border-[#7038E8]/25 sm:col-span-2" : "border-black/10"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-black/10 text-[17px] font-semibold text-white ${entry.featured ? "bg-[#1E0F38]" : "bg-[#5B21B6]"}`} aria-hidden="true">
                        {entry.name.charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-[17px] font-medium leading-tight tracking-tight text-[#1B1426]">{entry.name}</h3>
                        <span className="text-[12.5px] font-normal text-[#5B21B6]">{domainOf(entry.url)}</span>
                      </div>
                      {entry.custom && (
                        <button
                          onClick={() => deleteKnowledgeSite(entry.id)}
                          aria-label={`Hapus situs ${entry.name}`}
                          className="ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-[#8A8496] transition hover:bg-[#FFF1EC] hover:text-[#B33A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#874BEC]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <p className="mt-3 flex-1 text-[14.5px] font-light leading-relaxed text-[#2A2338]">{entry.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md border border-[#7038E8]/20 bg-[#EFEAFB] px-2 py-0.5 text-[11.5px] font-medium text-[#5B21B6]">{cat.title}</span>
                      <span className={`rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${entry.access === "gratis" ? "border-[#0B5C40]/20 bg-[#E3F4EC] text-[#0B5C40]" : "border-[#8A4B00]/20 bg-[#FFF3E0] text-[#8A4B00]"}`}>
                        {entry.access === "gratis" ? "Gratis" : "Sebagian berbayar"}
                      </span>
                      {entry.featured && <span className="rounded-md bg-[#1E0F38] px-2 py-0.5 text-[11.5px] font-medium text-white">Baru kamu pakai</span>}
                      {entry.isNew && <span className="rounded-md bg-[#1E0F38] px-2 py-0.5 text-[11.5px] font-medium text-white">Hasil tesmu</span>}
                      {entry.custom && <span className="rounded-md bg-[#1E0F38] px-2 py-0.5 text-[11.5px] font-medium text-white">Koleksimu</span>}
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#F1EEF8] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E6DFF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8]"
                        aria-label={`Buka ${entry.name} di tab baru`}
                      >
                        Buka <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};
