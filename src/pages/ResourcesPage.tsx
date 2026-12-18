import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Bookmark, Briefcase, ExternalLink, Library, Search } from "lucide-react";
import { useApp } from "../context/AppContext";
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_SEED, domainOf } from "../data/knowledge";
import { EmptyState, PageHero, btnPrimary, btnSoft, cardCls } from "../components/PageShell";

/* Resources: hub sumber belajar dan referensi tersimpan.
   Knowledge Corner tetap rumah direktori situs; halaman ini menghubungkan
   kategori Knowledge, portal peluang tersimpan, dan jalur karier tersimpan
   tanpa menduplikasi datanya. */

export const ResourcesPage: React.FC = () => {
  const { state } = useApp();
  const [query, setQuery] = useState("");

  const knowledge = useMemo(
    () => [...(state.knowledgeSites ?? []), ...KNOWLEDGE_SEED],
    [state.knowledgeSites]
  );
  const savedPortals = state.portals.filter((p) => p.isBookmarked);
  const savedTracks = state.careerTracks.filter((t) => (state.savedCareerTrackIds ?? []).includes(t.id));
  const q = query.trim().toLowerCase();

  const matchedKnowledge = q
    ? knowledge.filter((e) => `${e.name} ${domainOf(e.url)} ${e.description}`.toLowerCase().includes(q)).slice(0, 8)
    : [];
  const matchedPortals = q
    ? savedPortals.filter((p) => `${p.name} ${p.category} ${p.strategicNote}`.toLowerCase().includes(q))
    : savedPortals;

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <PageHero
        eyebrow={<><Library className="h-4 w-4" /> Resources · Sumber Belajar</>}
        title={<>Semua referensi, <span className="text-[#874BEC]">satu pintu.</span></>}
        desc="Knowledge Corner adalah rumah direktori situsnya. Di sini kamu melihat peta kategorinya, portal peluang yang kamu simpan, dan jalur karier yang kamu tandai, tanpa data yang dobel."
        stats={[
          { n: knowledge.length, label: "Situs di Knowledge Corner" },
          { n: savedPortals.length, label: "Portal tersimpan" },
          { n: savedTracks.length, label: "Jalur karier tersimpan" },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/knowledge" className={btnPrimary}><BookOpen className="h-4 w-4" /> Buka Knowledge Corner</Link>
          <Link to="/discover" className={btnSoft}>Jelajahi peluang <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </PageHero>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8496]" />
        <label className="sr-only" htmlFor="resources-search">Cari di semua sumber</label>
        <input
          id="resources-search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari situs, portal tersimpan, atau kegunaan…"
          className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20"
        />
      </div>

      {q && (
        <section aria-label="Hasil pencarian situs" className={`${cardCls} mt-4 p-5 sm:p-7`}>
          <h2 className="text-[20px] font-semibold tracking-tight text-[#231637]">Situs yang cocok</h2>
          {matchedKnowledge.length === 0 ? (
            <p className="mt-2 text-[14.5px] font-light text-[#4A4457]">
              Tidak ada situs yang cocok dengan “{query}”. Coba kata lain, atau tambahkan situsnya di Knowledge Corner.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#231637]/[0.07]">
              {matchedKnowledge.map((e) => (
                <li key={e.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium text-[#231637]">{e.name}</span>
                    <span className="block truncate text-[13px] font-light text-[#675E75]">{domainOf(e.url)} · {KNOWLEDGE_CATEGORIES.find((c) => c.id === e.category)?.title}</span>
                  </span>
                  <a href={e.url} target="_blank" rel="noreferrer" className={btnSoft}>
                    Buka <ExternalLink className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section aria-label="Kategori Knowledge Corner" className="mt-8">
        <h2 className="text-[22px] font-semibold tracking-tight text-[#231637]">Kategori belajar</h2>
        <p className="mt-1 text-[14px] font-light text-[#4A4457]">Delapan kategori, dari UI dan coding sampai psikologi, sains, luar angkasa, dan pengembangan diri.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const count = knowledge.filter((e) => e.category === cat.id).length;
            return (
              <Link
                key={cat.id} to={`/knowledge?cat=${cat.id}`}
                className={`${cardCls} group block p-5 transition hover:border-[#7038E8]/40`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[12px] font-medium tabular-nums text-[#874BEC]">{cat.no}</span>
                  <span className="text-[13px] font-light tabular-nums text-[#675E75]">{count} situs</span>
                </span>
                <span className="mt-2 block text-[17px] font-semibold leading-snug text-[#231637]">{cat.title}</span>
                <span className="mt-1.5 block text-[13.5px] font-light leading-relaxed text-[#4A4457]">{cat.desc}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#5B21B6]">
                  Lihat kategori <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
        <section aria-label="Portal peluang tersimpan" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <Bookmark className="h-5 w-5 text-[#7038E8]" /> Portal tersimpan
          </h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">
            Kanal peluang yang kamu bookmark di Discover, lengkap dengan status verifikasinya apa adanya.
          </p>
          {matchedPortals.length === 0 ? (
            <p className="mt-4 text-[14.5px] font-light text-[#4A4457]">
              {q ? "Tidak ada portal tersimpan yang cocok." : "Belum ada portal tersimpan. Bookmark kanal di Discover, nanti muncul di sini."}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#231637]/[0.07]">
              {matchedPortals.slice(0, 10).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-medium text-[#231637]">{p.name}</span>
                    <span className="block text-[13px] font-light text-[#675E75]">
                      {p.category} · {p.verification === "diperiksa" ? "Sudah diperiksa" : p.verification === "berisiko" ? "Berisiko" : "Belum diverifikasi"}
                    </span>
                  </span>
                  <a href={p.url} target="_blank" rel="noreferrer" className={btnSoft}>Buka <ExternalLink className="h-4 w-4" /></a>
                </li>
              ))}
            </ul>
          )}
          {matchedPortals.length > 10 && (
            <p className="mt-3 text-[13px] font-light tabular-nums text-[#675E75]">Menampilkan 10 dari {matchedPortals.length}. Lihat semuanya di Discover.</p>
          )}
          <Link to="/discover" className={`${btnSoft} mt-4`}>Kelola di Discover <ArrowRight className="h-4 w-4" /></Link>
        </section>

        <section aria-label="Jalur karier tersimpan" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <Briefcase className="h-5 w-5 text-[#7038E8]" /> Jalur karier tersimpan
          </h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">
            Jalur eksplorasi yang kamu tandai di Career. Bukan lowongan aktif dan bukan janji penghasilan.
          </p>
          {savedTracks.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="Belum ada jalur tersimpan"
                desc="Tandai jalur yang menarik di halaman Career, nanti ringkasannya berkumpul di sini."
              >
                <Link to="/karir" className={btnPrimary}>Lihat jalur karier</Link>
              </EmptyState>
            </div>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-[#231637]/[0.07]">
                {savedTracks.map((t) => (
                  <li key={t.id} className="py-3">
                    <p className="text-[15px] font-medium text-[#231637]">{t.title}</p>
                    <p className="mt-0.5 text-[13px] font-light text-[#675E75]">{t.category}</p>
                    <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#4A4457]">{t.frontSummary}</p>
                  </li>
                ))}
              </ul>
              <Link to="/karir" className={`${btnSoft} mt-4`}>Buka Career <ArrowRight className="h-4 w-4" /></Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
