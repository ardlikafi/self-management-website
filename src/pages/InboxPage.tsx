import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  ArchiveRestore,
  CheckCircle2,
  Compass,
  Inbox,
  ImagePlus,
  Lightbulb,
  ListTodo,
  NotebookPen,
  Search,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import type { CaptureItem, CaptureKind, CaptureStatus } from "../types";
import { supabase } from "../lib/supabaseClient";

const KIND_META: Record<
  CaptureKind,
  { label: string; icon: React.ElementType; chip: string; dot: string }
> = {
  ide: { label: "Ide", icon: Lightbulb, chip: "bg-lavender-50 text-brand-strong", dot: "bg-brand" },
  tugas: { label: "Tugas", icon: ListTodo, chip: "bg-lavender-100 text-brand-strong", dot: "bg-brand" },
  peluang: { label: "Peluang", icon: Compass, chip: "bg-mint-pale text-mint", dot: "bg-mint-soft" },
  refleksi: { label: "Refleksi", icon: NotebookPen, chip: "bg-coral-pale text-coral-strong", dot: "bg-coral" },
};

const KINDS = Object.keys(KIND_META) as CaptureKind[];

type StatusFilter = "aktif" | "selesai" | "arsip" | "semua";

const STATUS_TABS: { id: StatusFilter; label: string }[] = [
  { id: "aktif", label: "Perlu dipilah" },
  { id: "selesai", label: "Selesai" },
  { id: "arsip", label: "Arsip" },
  { id: "semua", label: "Semua" },
];

function statusOf(capture: CaptureItem): CaptureStatus {
  return capture.status ?? "aktif";
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  const time = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  if (sameDay) return `Hari ini ${time}`;
  return `${d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} ${time}`;
}

// GIF tetap utuh agar animasinya tidak hilang. Gambar lain diperkecil sebelum masuk snapshot.
async function prepareImage(file: File): Promise<NonNullable<CaptureItem["image"]>> {
  const read = (blob: Blob) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Gambar tidak dapat dibaca."));
    reader.onerror = () => reject(new Error("Gambar tidak dapat dibaca."));
    reader.readAsDataURL(blob);
  });
  if (file.type === "image/gif") {
    if (file.size > 512 * 1024) throw new Error("GIF maksimal 512 KB agar animasinya tetap utuh.");
    return { dataUrl: await read(file), name: file.name, contentType: file.type, size: file.size };
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("Gambar tidak dapat dibaca.");
    let scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    for (let attempt = 0; attempt < 5; attempt++) {
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Perangkat tidak dapat memproses gambar ini.");
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.78));
      if (blob && blob.size <= 350 * 1024) {
        const ext = blob.type === "image/webp" ? ".webp" : ".png";
        return { dataUrl: await read(blob), name: file.name.replace(/\.[^.]+$/, "") + ext, contentType: blob.type, size: blob.size };
      }
      scale *= 0.72;
    }
    throw new Error("Gambar belum bisa diperkecil hingga 350 KB. Coba gambar lain.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

const CaptureRow: React.FC<{ capture: CaptureItem }> = ({ capture }) => {
  const { deleteCapture, updateCapture, convertCaptureToTask } = useApp();
  const reduceMotion = useReducedMotion();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageUrl, setImageUrl] = useState(capture.image?.dataUrl ?? "");
  useEffect(() => {
    let active = true;
    if (capture.image?.dataUrl) { setImageUrl(capture.image.dataUrl); return () => { active = false; }; }
    if (capture.image?.storagePath && supabase) {
      void supabase.storage.from("capture-images").createSignedUrl(capture.image.storagePath, 3600)
        .then(({ data }) => { if (active && data?.signedUrl) setImageUrl(data.signedUrl); });
    }
    return () => { active = false; };
  }, [capture.image?.dataUrl, capture.image?.storagePath]);
  const meta = KIND_META[capture.kind];
  const status = statusOf(capture);
  const Icon = meta.icon;

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: status === "aktif" ? 1 : 0.78, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, x: 24, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[1.3rem] bg-white p-4 ring-1 ring-border-hairline shadow-card sm:p-5"
      aria-label={`Tangkapan ${meta.label}: ${capture.text}`}
    >
      <div className="flex items-start gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${meta.chip}`} aria-hidden>
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className={`whitespace-pre-wrap break-words text-[15px] font-medium leading-relaxed text-ink ${
              status === "selesai" ? "line-through decoration-coral decoration-2" : ""
            }`}
          >
            {capture.text}
          </p>
          {capture.image && imageUrl && (
            <a href={imageUrl} download={capture.image.name} className="mt-3 block w-fit" aria-label={`Unduh gambar ${capture.image.name}`}>
              <img src={imageUrl} alt={capture.image.name} className="max-h-64 max-w-full rounded-xl object-contain" />
            </a>
          )}
          <p className="mt-1 text-[12px] font-medium text-ink-light">
            {formatTime(capture.createdAt)}
            {capture.processedAt && status !== "aktif"
              ? ` · diproses ${formatTime(capture.processedAt)}`
              : ""}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            status === "aktif"
              ? "bg-lavender-100 text-brand-strong"
              : status === "selesai"
                ? "bg-mint-pale text-mint"
                : "bg-lavender-50 text-ink-muted"
          }`}
        >
          {status === "aktif" ? "Perlu dipilah" : status === "selesai" ? "Selesai" : "Arsip"}
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3.5">
        <label className="sr-only" htmlFor={`kind-${capture.id}`}>
          Jenis tangkapan
        </label>
        <select
          id={`kind-${capture.id}`}
          value={capture.kind}
          onChange={(e) => updateCapture(capture.id, { kind: e.target.value as CaptureKind })}
          className="h-9 rounded-full border border-border-hairline bg-white px-3 text-[12px] font-bold text-ink focus:border-brand focus:outline-none"
        >
          {KINDS.map((kind) => (
            <option key={kind} value={kind}>
              {KIND_META[kind].label}
            </option>
          ))}
        </select>

        {status === "aktif" && (
          <>
            <button
              onClick={() => convertCaptureToTask(capture.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 text-[12px] font-bold text-white shadow-pop transition-transform hover:scale-[1.03] active:scale-95"
            >
              <ListTodo className="h-3.5 w-3.5" /> Masukkan ke checklist minggu ini
            </button>
            <button
              onClick={() => updateCapture(capture.id, { status: "selesai" })}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-mint-pale px-3.5 text-[12px] font-bold text-mint transition-colors hover:bg-mint-pale/70"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Selesai
            </button>
            <button
              onClick={() => updateCapture(capture.id, { status: "arsip" })}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B7B9EC] bg-[#E9E7FA] px-3.5 text-[12px] font-bold text-[#373293] transition-colors hover:bg-[#DAD8F7]"
            >
              <Archive className="h-3.5 w-3.5" /> Arsipkan
            </button>
          </>
        )}
        {status !== "aktif" && (
          <button
            onClick={() => updateCapture(capture.id, { status: "aktif" })}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-lavender-50 px-3.5 text-[12px] font-bold text-brand-strong transition-colors hover:bg-lavender-100"
          >
            <ArchiveRestore className="h-3.5 w-3.5" /> Kembalikan ke Inbox
          </button>
        )}

        <span className="ml-auto">
          {confirmDelete ? (
            <span className="inline-flex items-center gap-1.5">
              <button
                onClick={() => deleteCapture(capture.id)}
                className="h-9 rounded-full bg-red-600 px-3.5 text-[12px] font-bold text-white"
              >
                Hapus permanen
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="h-9 rounded-full px-3 text-[12px] font-bold text-ink-muted hover:bg-lavender-50"
              >
                Batal
              </button>
            </span>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              aria-label={`Hapus tangkapan: ${capture.text}`}
              className="grid h-9 w-9 place-items-center rounded-full text-ink-light transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </span>
      </div>
    </motion.article>
  );
};

export const InboxPage: React.FC = () => {
  const { state, addCapture, addChecklistItem } = useApp();
  const reduceMotion = useReducedMotion();
  const [draft, setDraft] = useState("");
  const [kind, setKind] = useState<CaptureKind>("ide");
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<CaptureKind | "semua">("semua");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("aktif");
  const [feedback, setFeedback] = useState("");
  const [image, setImage] = useState<CaptureItem["image"]>();
  const [imageError, setImageError] = useState("");

  const [processingImage, setProcessingImage] = useState(false);
  const imageRequest = useRef(0);

  const selectImage = async (file?: File) => {
    if (!file) return;
    const request = ++imageRequest.current;
    setImageError("");
    setProcessingImage(false);
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
      setImageError("Pilih gambar JPG, PNG, WebP, atau GIF.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setImageError("Ukuran gambar sebelum kompresi maksimal 15 MB.");
      return;
    }
    setProcessingImage(true);
    try {
      const result = await prepareImage(file);
      if (request === imageRequest.current) setImage(result);
    } catch (error) {
      if (request === imageRequest.current) setImageError(error instanceof Error ? error.message : "Gambar tidak dapat diproses.");
    } finally {
      if (request === imageRequest.current) setProcessingImage(false);
    }
  };

  const captures = useMemo(
    () =>
      [...(state.captures ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [state.captures]
  );
  const activeCount = captures.filter((c) => statusOf(c) === "aktif").length;
  const doneCount = captures.filter((c) => statusOf(c) === "selesai").length;
  const archivedCount = captures.filter((c) => statusOf(c) === "arsip").length;

  const filtered = captures.filter((c) => {
    if (statusFilter !== "semua" && statusOf(c) !== statusFilter) return false;
    if (kindFilter !== "semua" && c.kind !== kindFilter) return false;
    const q = query.trim().toLowerCase();
    if (q && !c.text.toLowerCase().includes(q)) return false;
    return true;
  });

  const submit = () => {
    const trimmed = draft.trim();
    if (processingImage || (!trimmed && !image)) return;
    const text = trimmed || `Gambar: ${image!.name}`;
    if (!addCapture(kind, text, image)) {
      setImageError("Gagal menyimpan. Penyimpanan perangkat mungkin penuh; hapus data yang tidak diperlukan lalu coba lagi.");
      return;
    }
    setImage(undefined);
    setImageError("");
    if (kind === "tugas") addChecklistItem("minggu-ini", text, "p1", "Inbox");
    setDraft("");
    setStatusFilter("aktif");
    setKindFilter("semua");
    setFeedback(
      kind === "tugas"
        ? "Tersimpan dan masuk checklist minggu ini."
        : "Tersimpan di Inbox, pilah nanti saat sempat."
    );
    window.setTimeout(() => setFeedback(""), 3200);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[980px] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-8"
    >
      <header className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#354777] via-plum-900 to-plum-950 px-6 py-7 text-white sm:px-8">
        <img
          src="/assets/opportunity-os/creative-assets.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-8 top-1/2 hidden h-[160%] -translate-y-1/2 opacity-30 [mask-image:radial-gradient(closest-side,black,transparent)] sm:block"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lavender-200">
            <Inbox className="h-3.5 w-3.5" /> Inbox
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-[40px]">
            {activeCount > 0
              ? `${activeCount} catatan menunggu`
              : captures.length > 0
                ? "Semua catatan sudah ditangani"
                : "Apa yang perlu dicatat?"}
          </h1>
          <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-lavender-100/85">
            {activeCount > 0
              ? "Pilih catatan untuk dijadikan tugas, tandai selesai, atau arsipkan."
              : captures.length > 0
                ? "Tambahkan catatan baru di sini saat ada hal yang ingin kamu simpan."
                : "Tulis tugas, ide, atau peluang yang ingin kamu ingat. Pilah saat kamu siap."}
          </p>
          {captures.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 text-[12.5px] font-semibold">
              <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{activeCount} perlu dipilah</span>
              <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{doneCount} selesai</span>
              <span className="rounded-full bg-white/12 px-3.5 py-1.5 backdrop-blur">{archivedCount} diarsipkan</span>
            </div>
          )}
        </div>
      </header>

      <section
        className="mt-6 rounded-[1.4rem] bg-white p-4 ring-1 ring-border-hairline shadow-card sm:p-5"
        aria-label="Catatan baru"
      >
        <label htmlFor="inbox-capture" className="font-display text-[17px] font-extrabold text-ink">
          Apa yang sedang ada di pikiranmu?
        </label>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <textarea
            id="inbox-capture"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                submit();
              }
            }}
            rows={2}
            placeholder="Tulis ide, tugas, peluang, atau refleksi. Tempel URL juga boleh."
            className="min-h-[52px] flex-1 resize-y rounded-2xl border border-border-hairline bg-lavender-50/60 px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-light focus:border-brand focus:bg-white focus:outline-none"
          />
          <button
            onClick={submit}
            disabled={processingImage || (!draft.trim() && !image)}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-pop transition-all hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:saturate-75 disabled:shadow-none"
          >
            <Send className="h-4 w-4" /> Simpan catatan
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#B7B9EC] bg-[#E9E7FA] px-4 text-sm font-semibold text-[#373293] hover:bg-[#DAD8F7]">
            <ImagePlus className="h-4 w-4" /> {image ? "Ganti gambar" : "Tambahkan gambar"}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={(e) => { selectImage(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          <span className="text-xs text-ink-muted">JPG, PNG, WebP hingga 15 MB dikompresi otomatis · GIF maks. 512 KB</span>
        </div>
        {processingImage && <p className="mt-2 text-sm text-ink-muted" role="status">Mengompresi gambar…</p>}
        {image && <div className="mt-3 flex items-center gap-3"><img src={image.dataUrl} alt={image.name} className="h-20 w-20 rounded-lg object-cover" /><span className="min-w-0 break-all text-sm text-ink">{image.name}</span><button type="button" onClick={() => { imageRequest.current++; setProcessingImage(false); setImage(undefined); }} className="rounded-full px-3 py-2 text-sm font-semibold text-[#5146B5] hover:bg-lavender-100">Hapus gambar</button></div>}
        {imageError && <p role="alert" className="mt-2 text-sm font-medium text-red-700">{imageError}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Jenis tangkapan baru">
          {KINDS.map((k) => {
            const meta = KIND_META[k];
            const Icon = meta.icon;
            return (
              <button
                key={k}
                onClick={() => setKind(k)}
                aria-pressed={kind === k}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
                  kind === k ? "bg-plum-900 text-white" : "bg-lavender-50 text-ink-muted hover:bg-lavender-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {meta.label}
              </button>
            );
          })}
          <span className="ml-auto hidden text-[11.5px] font-medium text-ink-light sm:block">
            Ctrl/⌘ + Enter untuk menyimpan
          </span>
        </div>
        <AnimatePresence>
          {feedback && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint-pale px-3.5 py-1.5 text-[12.5px] font-bold text-mint"
              role="status"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> {feedback}
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-border-hairline" role="tablist" aria-label="Status tangkapan">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={statusFilter === tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`relative rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
                  statusFilter === tab.id ? "text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {statusFilter === tab.id && (
                  <motion.span
                    layoutId="inbox-status"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
          <label className="relative ml-auto w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-light" />
            <span className="sr-only">Cari tangkapan</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tangkapan…"
              className="h-10 w-full rounded-full border border-border-hairline bg-white pl-10 pr-9 text-[13px] text-ink placeholder:text-ink-light focus:border-brand focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Bersihkan pencarian"
                className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:bg-lavender-50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter jenis tangkapan">
          <button
            onClick={() => setKindFilter("semua")}
            aria-pressed={kindFilter === "semua"}
            className={`rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
              kindFilter === "semua" ? "bg-coral text-plum-950" : "bg-white text-ink-muted ring-1 ring-border-hairline hover:text-ink"
            }`}
          >
            Semua jenis
          </button>
          {KINDS.map((k) => (
            <button
              key={k}
              onClick={() => setKindFilter(k)}
              aria-pressed={kindFilter === k}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-colors ${
                kindFilter === k ? "bg-coral text-plum-950" : "bg-white text-ink-muted ring-1 ring-border-hairline hover:text-ink"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${KIND_META[k].dot}`} aria-hidden />
              {KIND_META[k].label}
              <span className="opacity-70">
                {captures.filter((c) => c.kind === k && (statusFilter === "semua" || statusOf(c) === statusFilter)).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-[13px] font-semibold text-ink-muted" aria-live="polite">
        Menampilkan {filtered.length} tangkapan
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-[1.6rem] border border-border-hairline bg-white px-6 py-12 text-center shadow-card">
          <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
            {captures.length === 0
              ? "Belum ada catatan"
              : query.trim() || kindFilter !== "semua"
                ? "Tidak ada yang cocok"
                : statusFilter === "aktif"
                  ? "Tidak ada catatan yang perlu dipilah"
                  : statusFilter === "selesai"
                    ? "Belum ada catatan selesai"
                    : statusFilter === "arsip"
                      ? "Belum ada catatan di arsip"
                      : "Belum ada catatan"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            {captures.length === 0
              ? "Tulis tugas, ide, atau peluang di kotak atas. Setelah tersimpan, kamu bisa memilih apa yang perlu dilakukan."
              : query.trim() || kindFilter !== "semua"
                ? "Coba kata kunci lain atau hapus pencarian dan filter jenis."
                : statusFilter === "aktif"
                  ? "Semua catatan sudah ditangani. Buka tab Selesai atau Arsip untuk melihatnya."
                  : "Belum ada catatan di bagian ini."}
          </p>
          {captures.length > 0 && (
            <button
              onClick={() => {
                setQuery("");
                setKindFilter("semua");
                setStatusFilter("semua");
              }}
              className="mt-4 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-pop"
            >
              Tampilkan semua tangkapan
            </button>
          )}
        </div>
      ) : (
        <motion.div layout={!reduceMotion} className="mt-4 flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((capture) => (
              <CaptureRow key={capture.id} capture={capture} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
};
