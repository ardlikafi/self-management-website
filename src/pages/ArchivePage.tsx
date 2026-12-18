import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Archive, RotateCcw, Search, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { EmptyState, PageHero, btnPrimary, btnSoft, cardCls } from "../components/PageShell";

/* Archive: riwayat yang bisa dibalikkan.
   Item nyata dari proyek, capture, portal, eksperimen income, dan lamaran
   yang berstatus arsip/selesai/ditolak. Pulihkan satu klik, hapus hanya
   dengan konfirmasi, tidak ada penghapusan diam-diam. */

type Kind = "proyek" | "capture" | "portal" | "eksperimen" | "lamaran";

interface ArchiveItem {
  key: string;
  kind: Kind;
  kindLabel: string;
  title: string;
  detail: string;
  statusLabel: string;
  restore: () => void;
  remove?: () => void;
}

const KIND_FILTERS: { id: Kind | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "proyek", label: "Proyek" },
  { id: "capture", label: "Capture" },
  { id: "portal", label: "Portal" },
  { id: "eksperimen", label: "Eksperimen" },
  { id: "lamaran", label: "Lamaran" },
];

export const ArchivePage: React.FC = () => {
  const {
    state, updateProject, deleteProject, setBuiltinProjectStatus, updateCapture, deleteCapture,
    setPortalPipeline, updateIncomeExperiment, deleteIncomeExperiment, updateApplicationStatus, deleteApplication,
  } = useApp();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | "semua">("semua");
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const items: ArchiveItem[] = useMemo(() => {
    const list: ArchiveItem[] = [];

    (state.projects ?? [])
      .filter((p) => p.status === "arsip" || p.status === "selesai")
      .forEach((p) => list.push({
        key: `project-${p.id}`, kind: "proyek", kindLabel: "Proyek pribadi",
        title: p.title,
        detail: `${p.progress}% · langkah berikutnya: ${p.nextAction || "belum ditentukan"}`,
        statusLabel: p.status === "arsip" ? "Arsip" : "Selesai",
        restore: () => updateProject(p.id, { status: "berjalan" }),
        remove: () => deleteProject(p.id),
      }));

    const builtin: { which: "academic" | "freelance"; title: string }[] = [
      { which: "academic", title: state.activeOps.academic.taTitle },
      { which: "freelance", title: state.activeOps.freelance.projectName },
    ];
    builtin.forEach(({ which, title }) => {
      const status = state.builtinProjectStatus?.[which];
      if (status === "arsip" || status === "selesai") {
        list.push({
          key: `builtin-${which}`, kind: "proyek", kindLabel: which === "academic" ? "Tugas akhir" : "Freelance",
          title, detail: "Proyek bawaan dari Active Ops.",
          statusLabel: status === "arsip" ? "Arsip" : "Selesai",
          restore: () => setBuiltinProjectStatus(which, "berjalan"),
        });
      }
    });

    (state.captures ?? [])
      .filter((c) => c.status === "arsip" || c.status === "selesai")
      .forEach((c) => list.push({
        key: `capture-${c.id}`, kind: "capture", kindLabel: `Capture · ${c.kind}`,
        title: c.text,
        detail: `Dicatat ${new Date(c.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`,
        statusLabel: c.status === "arsip" ? "Arsip" : "Selesai",
        restore: () => updateCapture(c.id, { status: "aktif" }),
        remove: () => deleteCapture(c.id),
      }));

    state.portals
      .filter((p) => p.pipelineStatus === "arsip")
      .forEach((p) => list.push({
        key: `portal-${p.id}`, kind: "portal", kindLabel: "Portal peluang",
        title: p.name, detail: p.category, statusLabel: "Arsip",
        restore: () => setPortalPipeline(p.id, "dievaluasi"),
      }));

    (state.incomeExperiments ?? [])
      .filter((e) => e.stage === "arsip")
      .forEach((e) => list.push({
        key: `income-${e.id}`, kind: "eksperimen", kindLabel: `Eksperimen · ${e.track}`,
        title: e.title,
        detail: e.platform ? `Platform ${e.platform}` : "Platform belum ditentukan",
        statusLabel: "Arsip",
        restore: () => updateIncomeExperiment(e.id, { stage: "ide" }),
        remove: () => deleteIncomeExperiment(e.id),
      }));

    state.activeOps.applications
      .filter((a) => a.status === "Rejected")
      .forEach((a) => list.push({
        key: `app-${a.id}`, kind: "lamaran", kindLabel: "Lamaran",
        title: `${a.role} · ${a.company}`,
        detail: `Lewat ${a.portalOrChannel}${a.appliedDate ? ` · ${a.appliedDate}` : ""}`,
        statusLabel: "Ditolak",
        restore: () => updateApplicationStatus(a.id, "Wishlist"),
        remove: () => deleteApplication(a.id),
      }));

    return list;
  }, [state, updateProject, deleteProject, setBuiltinProjectStatus, updateCapture, deleteCapture, setPortalPipeline, updateIncomeExperiment, deleteIncomeExperiment, updateApplicationStatus, deleteApplication]);

  const q = query.trim().toLowerCase();
  const visible = items.filter(
    (i) => (kind === "semua" || i.kind === kind) && (!q || `${i.title} ${i.detail} ${i.kindLabel}`.toLowerCase().includes(q))
  );

  const act = (item: ArchiveItem, action: "restore" | "remove") => {
    if (action === "restore") item.restore();
    else item.remove?.();
    setConfirmKey(null);
    setNotice(action === "restore" ? `“${item.title}” dipulihkan.` : `“${item.title}” dihapus permanen.`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <PageHero
        eyebrow={<><Archive className="h-4 w-4" /> Archive · Riwayat yang Bisa Dibalikkan</>}
        title={<>Selesai bukan <span className="text-[#874BEC]">hilang.</span></>}
        desc="Proyek, capture, portal, eksperimen, dan lamaran yang sudah diarsipkan, selesai, atau ditolak berkumpul di sini. Pulihkan satu klik, hapus permanen hanya dengan konfirmasi."
        stats={[
          { n: items.length, label: "Item di arsip" },
          { n: items.filter((i) => i.statusLabel === "Selesai").length, label: "Selesai" },
          { n: items.filter((i) => i.statusLabel === "Arsip").length, label: "Diarsipkan" },
        ]}
      />

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8496]" />
          <label className="sr-only" htmlFor="archive-search">Cari di arsip</label>
          <input
            id="archive-search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, jenis, atau keterangan…"
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white py-3 pl-11 pr-5 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#8A8496] focus:border-[#7038E8] focus:ring-2 focus:ring-[#7038E8]/20"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter jenis arsip">
          {KIND_FILTERS.map((f) => {
            const count = f.id === "semua" ? items.length : items.filter((i) => i.kind === f.id).length;
            return (
              <button
                key={f.id} role="tab" aria-selected={kind === f.id} onClick={() => setKind(f.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-[13.5px] font-medium tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${kind === f.id ? "bg-[#24143B] text-white" : "bg-[#F1EEF8] text-[#3B2A63] hover:bg-[#E6DFF7]"}`}
              >
                {f.label} · {count}
              </button>
            );
          })}
        </div>
      </div>

      {notice && <p className="mt-4 text-[14px] font-light text-[#159A73]" role="status">{notice}</p>}

      {visible.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={items.length === 0 ? "Arsip masih kosong" : "Tidak ada yang cocok"}
            desc={
              items.length === 0
                ? "Belum ada proyek, capture, portal, eksperimen, atau lamaran yang diarsipkan atau selesai. Begitu ada, riwayatnya tampil di sini dan bisa dipulihkan."
                : "Coba kata pencarian atau filter jenis yang lain."
            }
          >
            <Link to="/projects" className={btnPrimary}>Lihat Projects</Link>
            <Link to="/inbox" className={btnSoft}>Lihat Inbox</Link>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 grid items-start gap-3 lg:grid-cols-2">
          {visible.map((item) => (
            <li key={item.key} className={`${cardCls} p-5`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F1EEF8] px-2.5 py-0.5 text-[12px] font-medium text-[#3B2A63]">{item.kindLabel}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${item.statusLabel === "Selesai" ? "bg-[#CBEFE1] text-[#0B5C43]" : item.statusLabel === "Ditolak" ? "bg-[#EDE4FD] text-[#4C1D95]" : "bg-[#EDE4FD] text-[#4C1D9E]"}`}>
                  {item.statusLabel}
                </span>
              </div>
              <h2 className="mt-3 text-[17px] font-semibold leading-snug text-[#231637]">{item.title}</h2>
              <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">{item.detail}</p>
              {confirmKey === item.key ? (
                <div className="mt-4 rounded-[12px] bg-[#FFF1F2] p-4" role="alert">
                  <p className="text-[14px] font-light text-[#881337]">Hapus permanen “{item.title}”? Ini tidak bisa dibalikkan.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-[14px] font-medium text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                      onClick={() => act(item, "remove")}
                    >
                      Ya, hapus permanen
                    </button>
                    <button className={btnSoft} onClick={() => setConfirmKey(null)}>Batal</button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className={btnPrimary} onClick={() => act(item, "restore")}>
                    <RotateCcw className="h-4 w-4" /> Pulihkan
                  </button>
                  {item.remove && (
                    <button className={`${btnSoft} !bg-[#EDE4FD] !text-[#4C1D95] hover:!bg-[#DFD0FA]`} onClick={() => setConfirmKey(item.key)}>
                      <Trash2 className="h-4 w-4" /> Hapus
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
