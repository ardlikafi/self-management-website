import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, Bookmark, BookmarkCheck, CheckCircle2, ExternalLink, Library, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  DIRECTORY_SEED,
  KNOWLEDGE_CATEGORIES,
  RESOURCE_CATEGORIES,
  dailyKnowledgeEntry,
  domainOf,
  normalizeDirectoryEntry,
  type KnowledgeEntry,
} from "../data/knowledge";
import type { DirectoryCost, DirectoryLevel, DirectorySection as Section } from "../types";

const inputCls =
  "mt-1 min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20";
const LEVELS: ("semua" | DirectoryLevel)[] = ["semua", "Pemula", "Menengah", "Lanjutan", "Semua"];
const COSTS: ("semua" | DirectoryCost)[] = ["semua", "Gratis", "Freemium", "Berbayar"];

export const DirectorySection: React.FC<{ section: Section }> = ({ section }) => {
  const { state, addKnowledgeSite, deleteKnowledgeSite, updateDirectoryProgress } = useApp();
  const reduceMotion = useReducedMotion();
  const [searchParams] = useSearchParams();
  const categories = section === "knowledge" ? KNOWLEDGE_CATEGORIES : RESOURCE_CATEGORIES;
  const catParam = searchParams.get("cat");
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>(
    categories.some((c) => c.id === catParam) ? (catParam as string) : "semua"
  );
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("semua");
  const [cost, setCost] = useState<(typeof COSTS)[number]>("semua");
  const [onlySaved, setOnlySaved] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>(categories[0].id);
  const [formLevel, setFormLevel] = useState<DirectoryLevel>("Semua");
  const [formCost, setFormCost] = useState<DirectoryCost>("Gratis");
  const [minutes, setMinutes] = useState("10");
  const [formError, setFormError] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const entries: KnowledgeEntry[] = useMemo(
    () =>
      [
        ...(state.knowledgeSites ?? []).map((site) => ({ ...normalizeDirectoryEntry(site), custom: true })),
        ...DIRECTORY_SEED,
      ].filter((entry) => entry.section === section),
    [state.knowledgeSites, section]
  );
  const progress = state.knowledgeProgress ?? {};
  const freeCount = entries.filter((entry) => entry.cost === "Gratis").length;
  const exploredCount = entries.filter((entry) => progress[entry.id]?.exploredAt).length;
  const daily = section === "knowledge" ? dailyKnowledgeEntry(entries) : undefined;

  const visible = entries.filter((entry) => {
    const q = query.trim().toLowerCase();
    const catTitle = categories.find((c) => c.id === entry.category)?.title ?? "";
    return (
      (activeCat === "semua" || entry.category === activeCat) &&
      (level === "semua" || entry.level === level) &&
      (cost === "semua" || entry.cost === cost) &&
      (!onlySaved || progress[entry.id]?.saved) &&
      (!q || `${entry.name} ${domainOf(entry.url)} ${entry.description} ${catTitle}`.toLowerCase().includes(q))
    );
  });

  const submit = () => {
    const raw = url.trim();
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    let valid = false;
    try {
      valid = new URL(normalized).hostname.includes(".");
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
      description: description.trim() || "Situs pilihan yang ditambahkan secara manual.",
      category: category as KnowledgeEntry["category"],
      access: formCost === "Gratis" ? "gratis" : "sebagian-berbayar",
      section,
      level: formLevel,
      cost: formCost,
      minutes: Math.max(1, Number(minutes) || 10),
      language: "Inggris",
    });
    setName(""); setUrl(""); setDescription(""); setFormError(""); setShowForm(false);
    setActiveCat("semua"); setQuery("");
  };

  const isKnowledge = section === "knowledge";

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[24px] border border-[#111827]/35 bg-[#111827] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"
      >
        <div className="absolute inset-y-0 left-0 w-[6px] bg-gradient-to-b from-[#2447F9] to-[#2447F9]" aria-hidden="true" />
        <div className="p-6 sm:p-9">
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-lavender-300">
            {isKnowledge ? <BookOpen className="h-4 w-4" /> : <Library className="h-4 w-4" />}
            {isKnowledge ? "Knowledge Corner · Pusat Pengetahuan" : "Resources · Tools dan Referensi Kerja"}
          </p>
          <h1 className="mt-3 max-w-[20ch] text-[36px] font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-[52px]">
            {isKnowledge ? (
              "Pusat Pengetahuan"
            ) : (
              "Tools dan Referensi Kerja"
            )}
          </h1>
          <p className="mt-3 max-w-[56ch] text-base font-light leading-relaxed text-[#EEF2FF]">
            {isKnowledge
              ? `${entries.length} situs pilihan di bidang psikologi, sains, teknologi, desain, bisnis, dan pengembangan diri.`
              : `${entries.length} tautan tools, layanan, dan komunitas untuk mendukung proyek, produksi konten, dan pengembangan karier.`}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 sm:flex sm:flex-wrap">
            {[
              { n: entries.length, label: isKnowledge ? "Situs pilihan" : "Tools dan referensi" },
              { n: categories.length, label: "Kategori" },
              { n: freeCount, label: "Gratis" },
              { n: exploredCount, label: "Sudah dijelajahi" },
            ].map((stat, index) => (
              <div key={stat.label} className={index ? "sm:ml-9 sm:border-l sm:border-white/15 sm:pl-9" : ""}>
                <dd className="text-[29px] font-medium leading-none tabular-nums">{stat.n}</dd>
                <dt className="mt-1 text-[13px] font-light text-[#DCE4FF]">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to={isKnowledge ? "/resources" : "/knowledge"} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 text-[14px] font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              {isKnowledge ? "Buka Resources" : "Buka Knowledge Corner"}
            </Link>
            <Link to="/milestone" className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 text-[14px] font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Program Kesiapan Kerja
            </Link>
          </div>
        </div>
      </motion.header>

      {daily && (
        <section aria-label="Bacaan hari ini" className="mt-5 rounded-[16px] border border-[#2447F9]/20 bg-[#F4F0FD] p-5 sm:p-6">
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2447F9]">
            <Sparkles className="h-4 w-4" /> Bacaan hari ini · {categories.find((c) => c.id === daily.category)?.title}
          </p>
          <div className="mt-2 flex flex-wrap items-start gap-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-[24px] font-semibold tracking-tight text-[#1B1426]">{daily.name}</h2>
              <p className="mt-1 max-w-[64ch] text-[15px] font-light leading-relaxed text-[#34364A]">{daily.description}</p>
              <p className="mt-2 text-[13px] font-light text-[#34364A]">{daily.level} · {daily.cost} · sekitar {daily.minutes} menit · {domainOf(daily.url)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={daily.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#2447F9] px-5 text-[14px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
                Buka bacaan <ExternalLink className="h-4 w-4" />
              </a>
              <button
                onClick={() => updateDirectoryProgress(daily.id, { exploredAt: progress[daily.id]?.exploredAt ? undefined : new Date().toISOString() })}
                aria-pressed={Boolean(progress[daily.id]?.exploredAt)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-5 text-[14px] font-medium text-[#3B2A63] ring-1 ring-black/10 transition hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
              >
                <CheckCircle2 className="h-4 w-4" /> {progress[daily.id]?.exploredAt ? "Sudah dijelajahi" : "Tandai dijelajahi"}
              </button>
            </div>
          </div>
        </section>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <label className="sr-only" htmlFor={`${section}-search`}>Cari situs</label>
          <input
            id={`${section}-search`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari situs, kategori, atau kegunaan…"
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20"
          />
        </div>
        <button
          onClick={() => setShowForm((value) => !value)}
          aria-expanded={showForm}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2447F9] px-6 text-[15px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2"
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
            onSubmit={(event) => { event.preventDefault(); submit(); }}
          >
            <div className="mt-4 grid gap-3 rounded-2xl border border-black/10 bg-white p-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-name`}>Nama situs</label>
                <input id={`${section}-name`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Mis. Godly" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-url`}>Alamat situs</label>
                <input id={`${section}-url`} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="godly.website" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-desc`}>Kegunaan</label>
                <input id={`${section}-desc`} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Satu kalimat kegunaannya" className={inputCls} />
              </div>
              <div>
                <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-category`}>Kategori</label>
                <select id={`${section}-category`} value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-level`}>Level</label>
                  <select id={`${section}-level`} value={formLevel} onChange={(e) => setFormLevel(e.target.value as DirectoryLevel)} className={inputCls}>
                    {LEVELS.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-cost`}>Biaya</label>
                  <select id={`${section}-cost`} value={formCost} onChange={(e) => setFormCost(e.target.value as DirectoryCost)} className={inputCls}>
                    {COSTS.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#3B2A63]" htmlFor={`${section}-minutes`}>Menit</label>
                  <input id={`${section}-minutes`} inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} className={inputCls} />
                </div>
              </div>
              {formError && <p className="text-sm font-light text-[#B33A28] sm:col-span-2" role="alert">{formError}</p>}
              <div className="flex gap-2 sm:col-span-2">
                <button type="submit" className="min-h-11 rounded-full bg-[#2447F9] px-6 text-[15px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">Simpan situs</button>
                <button type="button" onClick={() => setShowForm(false)} className="min-h-11 rounded-full bg-[#EEF2FF] px-6 text-[15px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">Batal</button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5" role="tablist" aria-label="Saring kategori">
        {[{ id: "semua", title: "Semua" }, ...categories].map((cat) => {
          const count = cat.id === "semua" ? entries.length : entries.filter((entry) => entry.category === cat.id).length;
          const selected = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveCat(cat.id)}
              className={`flex min-h-[76px] flex-col items-start justify-between gap-2 rounded-[18px] border p-3.5 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${selected ? "border-[#2447F9] bg-[#EFF6FF] text-[#1B1426] ring-1 ring-[#2447F9]" : "border-black/[0.07] bg-white text-[#1B1426] hover:border-[#2447F9]/40 hover:shadow-[0_10px_24px_-16px_rgba(37,99,235,.45)]"}`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-[11px] text-[15px] font-semibold text-white ${["bg-[#2447F9]","bg-[#2447F9]","bg-[#0D9488]","bg-[#F27474]","bg-[#D97706]","bg-[#2447F9]"][count % 6]}`} aria-hidden="true">{cat.title.charAt(0)}</span>
              <span>{cat.title} <span className="tabular-nums text-[#2447F9]">{count}</span></span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="text-[13px] font-light text-[#34364A]" htmlFor={`${section}-filter-level`}>Level</label>
        <select id={`${section}-filter-level`} value={level} onChange={(e) => setLevel(e.target.value as typeof level)} className="min-h-11 rounded-full border border-black/15 bg-white px-4 text-sm font-normal text-[#1B1426] outline-none focus:border-[#2447F9]">
          {LEVELS.map((item) => <option key={item} value={item}>{item === "semua" ? "Semua level" : item}</option>)}
        </select>
        <label className="text-[13px] font-light text-[#34364A]" htmlFor={`${section}-filter-cost`}>Biaya</label>
        <select id={`${section}-filter-cost`} value={cost} onChange={(e) => setCost(e.target.value as typeof cost)} className="min-h-11 rounded-full border border-black/15 bg-white px-4 text-sm font-normal text-[#1B1426] outline-none focus:border-[#2447F9]">
          {COSTS.map((item) => <option key={item} value={item}>{item === "semua" ? "Semua biaya" : item}</option>)}
        </select>
        <button
          onClick={() => setOnlySaved((value) => !value)}
          aria-pressed={onlySaved}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${onlySaved ? "bg-[#2447F9] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"}`}
        >
          <Bookmark className="h-4 w-4" /> Tersimpan
        </button>
        <span className="text-[13px] font-light tabular-nums text-[#6B7280]">Menampilkan {visible.length} dari {entries.length}</span>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-black/20 bg-white py-12 text-center">
          <p className="text-lg font-medium text-[#1B1426]">Tidak ada daftar yang sesuai</p>
          <p className="mx-auto mt-1 max-w-sm text-[15px] font-light text-[#34364A]">Periksa kembali kata pencarian, kategori, level, atau biaya.</p>
        </div>
      ) : (
        categories.map((cat) => {
          const items = visible.filter((entry) => entry.category === cat.id);
          if (!items.length) return null;
          return (
            <section key={cat.id} className="mt-9" aria-label={cat.title}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-black/15 pb-3">
                <span className="text-[13px] font-semibold tabular-nums text-[#2447F9]">{cat.no}</span>
                <h2 className="text-[25px] font-medium tracking-tight text-[#1B1426]">{cat.title}</h2>
                <p className="text-sm font-light text-[#34364A]">{cat.desc}</p>
              </div>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((entry) => {
                  const itemProgress = progress[entry.id] ?? {};
                  const noteValue = noteDrafts[entry.id] ?? itemProgress.note ?? "";
                  return (
                    <article key={entry.id} className="flex flex-col overflow-hidden rounded-[20px] border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-14px_rgba(43,39,51,.22)] transition duration-200 hover:-translate-y-0.5 hover:border-[#2447F9]/30">
                      <div className="-mx-5 -mt-5 mb-4 flex h-[92px] items-end justify-between bg-gradient-to-br from-[#111827] via-[#2447F9] to-[#2447F9] p-4" aria-hidden="true">
                        <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-white/15 text-[22px] font-semibold text-white ring-1 ring-white/25">{entry.name.charAt(0)}</span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827]">{cat.title}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate text-[17px] font-medium leading-tight tracking-tight text-[#1B1426]">{entry.name}</h3>
                          <span className="text-[12.5px] font-normal text-[#2447F9]">{domainOf(entry.url)}</span>
                        </div>
                        {entry.custom && (
                          <button onClick={() => deleteKnowledgeSite(entry.id)} aria-label={`Hapus situs ${entry.name}`} className="ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-[#6B7280] transition hover:bg-[#FDECEC] hover:text-[#B33A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <p className="mt-3 flex-1 text-[14.5px] font-light leading-relaxed text-[#2A2338]">{entry.description}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5 text-[11.5px] font-medium">
                        <span className="rounded-full border border-[#2447F9]/20 bg-[#EFEAFB] px-2 py-0.5 text-[#2447F9]">{entry.level}</span>
                        <span className={`rounded-full border px-2 py-0.5 ${entry.cost === "Gratis" ? "border-[#0B5C40]/20 bg-[#E3F4EC] text-[#0B5C40]" : "border-[#8A4B00]/20 bg-[#FFF3E0] text-[#8A4B00]"}`}>{entry.cost}</span>
                        <span className="rounded-full border border-black/10 bg-[#F6F8FD] px-2 py-0.5 text-[#34364A]">{entry.minutes} menit</span>
                        {entry.isNew && <span className="rounded-full bg-[#111827] px-2 py-0.5 text-white">Baru</span>}
                        {entry.custom && <span className="rounded-full bg-[#111827] px-2 py-0.5 text-white">Ditambahkan manual</span>}
                        {itemProgress.exploredAt && <span className="rounded-full bg-[#2447F9] px-2 py-0.5 text-white">Sudah dijelajahi</span>}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <a href={entry.url} target="_blank" rel="noreferrer" aria-label={`Buka ${entry.name} di tab baru`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#2447F9] px-4 text-[13.5px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
                          Buka <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          onClick={() => updateDirectoryProgress(entry.id, { saved: !itemProgress.saved })}
                          aria-pressed={Boolean(itemProgress.saved)}
                          aria-label={`${itemProgress.saved ? "Hapus" : "Simpan"} ${entry.name}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                        >
                          {itemProgress.saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                          {itemProgress.saved ? "Tersimpan" : "Simpan"}
                        </button>
                        <button
                          onClick={() => updateDirectoryProgress(entry.id, { exploredAt: itemProgress.exploredAt ? undefined : new Date().toISOString() })}
                          aria-pressed={Boolean(itemProgress.exploredAt)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                        >
                          <CheckCircle2 className="h-4 w-4" /> Dijelajahi
                        </button>
                      </div>
                      <label className="mt-3 text-[12.5px] font-light text-[#34364A]" htmlFor={`note-${entry.id}`}>Catatan pribadi</label>
                      <div className="mt-1 flex gap-2">
                        <input
                          id={`note-${entry.id}`}
                          value={noteValue}
                          onChange={(event) => setNoteDrafts((drafts) => ({ ...drafts, [entry.id]: event.target.value }))}
                          placeholder="Catatan hasil penjelajahan"
                          className="min-h-11 min-w-0 flex-1 rounded-xl border border-black/10 bg-white px-3 text-[14px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9]"
                        />
                        <button
                          onClick={() => updateDirectoryProgress(entry.id, { note: noteValue.trim() })}
                          className="min-h-11 shrink-0 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
                        >
                          Simpan catatan
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};
