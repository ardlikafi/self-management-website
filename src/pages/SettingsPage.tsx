import React, { useEffect, useRef, useState } from "react";
import { Cloud, CloudOff, DatabaseBackup, Download, LogOut, Moon, RefreshCw, Settings2, Smartphone, Timer, Upload, UserRound } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useMood, MOOD_LABELS, type MoodMode } from "../components/home/LivingWorkspace";
import { PageHero, btnPrimary, btnSoft, cardCls, inputCls } from "../components/PageShell";
import { applyUpdate, getDeferredInstall, hasWaitingUpdate, isStandalone, promptInstall } from "../lib/pwa";

/* Settings: preferensi nyata yang sudah ada di aplikasi.
   Mood Living Workspace, preset focus timer, nama tampilan,
   akun dan sinkronisasi Supabase, serta backup/restore/reset.
   Status tersinkron hanya ditampilkan setelah respons server sukses. */

const FOCUS_KEY = "creative-opportunity-os:focus-timer";
const MOOD_OPTIONS: { id: MoodMode; label: string; desc: string }[] = [
  { id: "auto", label: "Otomatis", desc: "Mengikuti jam perangkatmu." },
  { id: "morning", label: MOOD_LABELS.morning, desc: "05.00–10.59, cahaya pagi." },
  { id: "day", label: MOOD_LABELS.day, desc: "11.00–14.59, siang terang." },
  { id: "evening", label: MOOD_LABELS.evening, desc: "15.00–17.59, sore hangat." },
  { id: "night", label: MOOD_LABELS.night, desc: "18.00–04.59, malam tenang." },
];

export const SettingsPage: React.FC = () => {
  const { state, updatePreferences, exportBackupJson, importBackupJson, resetToDefaults, sync, signIn, signUp, signOut, syncNow, resolveSyncConflict } = useApp();
  const { mode, mood, setMode } = useMood();
  const [name, setName] = useState(state.preferences?.displayName ?? "Ardli Kafi");
  const [nameSaved, setNameSaved] = useState(false);
  const [preset, setPreset] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(FOCUS_KEY);
      const v = raw ? JSON.parse(raw).preset : 25;
      return [15, 25, 50].includes(v) ? v : 25;
    } catch { return 25; }
  });
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<"idle" | "confirm" | "success" | "error">("idle");
  const [resetArmed, setResetArmed] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [installMessage, setInstallMessage] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => {
      setCanInstall(Boolean(getDeferredInstall()));
      setInstalled(isStandalone());
      setUpdateReady(hasWaitingUpdate());
    };
    refresh();
    window.addEventListener("lifeos:install-availability", refresh);
    window.addEventListener("lifeos:update-available", refresh);
    return () => {
      window.removeEventListener("lifeos:install-availability", refresh);
      window.removeEventListener("lifeos:update-available", refresh);
    };
  }, []);

  const runAuth = async (mode: "in" | "up") => {
    setAuthBusy(true);
    setAuthMessage(null);
    const result = mode === "in" ? await signIn(authEmail, authPassword) : await signUp(authEmail, authPassword);
    setAuthBusy(false);
    setAuthMessage(result.message);
    if (result.ok) setAuthPassword("");
  };

  const formatTime = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : "belum tercatat";

  const syncStatusText: Record<string, string> = {
    "not-configured": "Belum dikonfigurasi di perangkat ini",
    "signed-out": "Belum masuk",
    syncing: "Menyinkronkan…",
    synced: `Tersinkron ${formatTime(sync.lastSyncedAt)}`,
    conflict: "Ada dua versi data yang berbeda",
    error: "Sinkronisasi gagal",
    offline: "Offline, perubahan menunggu di perangkat ini",
  };
  const fileRef = useRef<HTMLInputElement>(null);

  const counts = [
    { n: (state.captures ?? []).length, label: "Capture Inbox" },
    { n: (state.projects ?? []).length, label: "Proyek pribadi" },
    { n: state.portals.filter((p) => p.isBookmarked).length, label: "Portal tersimpan" },
    { n: (state.incomeExperiments ?? []).length, label: "Eksperimen income" },
    { n: (state.knowledgeSites ?? []).length, label: "Situs Knowledge tambahan" },
    { n: (state.reviews ?? []).length, label: "Review mingguan" },
  ];

  const choosePreset = (v: number) => {
    setPreset(v);
    try { localStorage.setItem(FOCUS_KEY, JSON.stringify({ preset: v })); } catch { /* abaikan */ }
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImportText(String(reader.result ?? ""));
      setImportStatus("confirm");
    };
    reader.readAsText(file);
  };

  const applyImport = () => {
    const ok = importBackupJson(importText);
    setImportStatus(ok ? "success" : "error");
    if (ok) setImportText("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <PageHero
        eyebrow={<><Settings2 className="h-4 w-4" /> Settings · Preferensi &amp; Data</>}
        title={<>Atur sekali, <span className="text-[#874BEC]">tenang</span> <span className="font-light text-[#D8D0EC]">seterusnya.</span></>}
        desc="Preferensi yang benar-benar ada di aplikasi ini: suasana ruang kerja, preset focus timer, nama tampilan, akun sinkronisasi, dan keamanan datamu. Data selalu tersimpan lokal dulu, lalu disinkronkan bila kamu masuk."
      />

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-2">
        <section aria-label="Profil" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <UserRound className="h-5 w-5 text-[#7038E8]" /> Profil
          </h2>
          <label htmlFor="settings-name" className="mt-4 block text-[13.5px] font-medium text-[#3B2A63]">Nama tampilan</label>
          <div className="mt-1 flex flex-col gap-2 sm:flex-row">
            <input id="settings-name" value={name} onChange={(e) => { setName(e.target.value); setNameSaved(false); }} className={inputCls} />
            <button
              className={`${btnPrimary} shrink-0`} disabled={!name.trim()}
              onClick={() => { updatePreferences({ displayName: name.trim() }); setNameSaved(true); }}
            >
              Simpan nama
            </button>
          </div>
          {nameSaved && <p className="mt-2 text-[13.5px] font-light text-[#159A73]" role="status">Nama tampilan tersimpan.</p>}
          <p className="mt-3 text-[13.5px] font-light leading-relaxed text-[#675E75]">
            Bahasa antarmuka Bahasa Indonesia, zona waktu mengikuti perangkatmu. Animasi mengikuti pengaturan reduced motion sistem operasi.
          </p>
        </section>

        <section aria-label="Suasana ruang kerja" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <Moon className="h-5 w-5 text-[#7038E8]" /> Suasana Living Workspace
          </h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">
            Sekarang suasana <span className="font-medium text-[#231637]">{MOOD_LABELS[mood]}</span>
            {mode === "auto" ? " dari jam perangkatmu." : " karena kamu kunci manual."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Mode suasana">
            {MOOD_OPTIONS.map((o) => (
              <button
                key={o.id} role="radio" aria-checked={mode === o.id} onClick={() => setMode(o.id)}
                title={o.desc}
                className={`min-h-11 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${mode === o.id ? "bg-[#24143B] text-white" : "bg-[#F1EEF8] text-[#3B2A63] hover:bg-[#E6DFF7]"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[13.5px] font-light text-[#675E75]">Pilihan manual tersimpan dan tidak mengubah data lain.</p>
        </section>

        <section aria-label="Focus timer" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <Timer className="h-5 w-5 text-[#7038E8]" /> Focus timer
          </h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#4A4457]">Preset durasi yang dipakai halaman Today saat kamu mulai sesi fokus.</p>
          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Preset focus timer">
            {[15, 25, 50].map((v) => (
              <button
                key={v} role="radio" aria-checked={preset === v} onClick={() => choosePreset(v)}
                className={`min-h-11 rounded-full px-5 text-[14px] font-medium tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7038E8] ${preset === v ? "bg-[#24143B] text-white" : "bg-[#F1EEF8] text-[#3B2A63] hover:bg-[#E6DFF7]"}`}
              >
                {v} menit
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Ringkasan data lokal" className={`${cardCls} p-5 sm:p-7`}>
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
            <DatabaseBackup className="h-5 w-5 text-[#7038E8]" /> Data lokalmu
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            {counts.map((c) => (
              <div key={c.label}>
                <dd className="text-[24px] font-medium leading-none tabular-nums text-[#231637]">{c.n}</dd>
                <dt className="mt-1 text-[12.5px] font-light text-[#675E75]">{c.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[13.5px] font-light leading-relaxed text-[#675E75]">
            Tersimpan otomatis di browser ini dengan kunci <code className="font-mono text-[12.5px]">ardli_career_os_v1</code>.
            {state.lastBackupDate
              ? ` Backup terakhir ${new Date(state.lastBackupDate).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.`
              : " Belum ada catatan backup, ekspor snapshot pertamamu di bawah."}
          </p>
        </section>
      </div>


      <section aria-label="Aplikasi di perangkat" className={`${cardCls} mt-4 p-5 sm:p-7`}>
        <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
          <Smartphone className="h-5 w-5 text-[#7038E8]" /> Aplikasi di perangkat
        </h2>
        <p className="mt-1 max-w-[62ch] text-[14px] font-light leading-relaxed text-[#4A4457]">
          Pasang LifeOS sebagai aplikasi supaya terbuka layar penuh dari layar utama dan tetap bisa dibuka saat koneksi putus. Data lokal tetap di perangkat ini, sinkronisasi Supabase tetap berjalan seperti sebelumnya, dan data akun tidak disimpan di cache aplikasi.
        </p>
        <p className="mt-3 text-[14px] font-medium text-[#231637]" role="status">
          {installed ? "Sudah terpasang dan berjalan sebagai aplikasi." : canInstall ? "Siap dipasang di perangkat ini." : "Browser ini belum menawarkan pemasangan otomatis."}
        </p>
        {!installed && !canInstall && (
          <p className="mt-2 max-w-[62ch] text-[13.5px] font-light leading-relaxed text-[#675E75]">
            Di Chrome atau Edge, buka menu browser lalu pilih Pasang aplikasi. Di iPhone atau iPad, buka menu Bagikan di Safari lalu Tambahkan ke Layar Utama.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {canInstall && !installed && (
            <button className={btnPrimary} onClick={async () => {
              const result = await promptInstall();
              setInstallMessage(result === "accepted" ? "LifeOS sedang dipasang." : result === "dismissed" ? "Pemasangan dibatalkan, kamu bisa memasangnya kapan saja dari sini." : "Browser belum menyediakan pemasangan otomatis.");
            }}>
              <Smartphone className="h-4 w-4" /> Pasang LifeOS
            </button>
          )}
          {updateReady && (
            <button className={btnSoft} onClick={applyUpdate}>
              <RefreshCw className="h-4 w-4" /> Muat ulang untuk versi baru
            </button>
          )}
        </div>
        {installMessage && <p className="mt-3 text-[13.5px] font-light text-[#4A4457]" role="status">{installMessage}</p>}
      </section>

      <section aria-label="Akun dan sinkronisasi" className={`${cardCls} mt-4 p-5 sm:p-7`}>
        <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#231637]">
          {sync.configured ? <Cloud className="h-5 w-5 text-[#7038E8]" /> : <CloudOff className="h-5 w-5 text-[#7038E8]" />}
          Akun &amp; sinkronisasi
        </h2>
        <p className="mt-1 max-w-[62ch] text-[14px] font-light leading-relaxed text-[#4A4457]">
          Masuk supaya data yang sama muncul di perangkat lain. Datamu tersimpan sebagai snapshot privat milik akunmu saja, dan salinan lokal di browser ini tetap jadi cadangan.
        </p>
        <p className="mt-3 text-[14px] font-medium text-[#231637]" role="status">
          Status: {syncStatusText[sync.status]}
          {sync.email ? <span className="font-light text-[#675E75]"> · {sync.email}</span> : null}
        </p>
        {sync.error && sync.status !== "conflict" && (
          <p className="mt-2 max-w-[62ch] text-[13.5px] font-light leading-relaxed text-red-600" role="alert">{sync.error}</p>
        )}

        {!sync.configured && (
          <p className="mt-3 max-w-[62ch] text-[13.5px] font-light leading-relaxed text-[#675E75]">
            Sinkronisasi belum aktif di perangkat ini, jadi aplikasi berjalan sepenuhnya lokal seperti sebelumnya. Backup JSON di bawah tetap cara memindahkan data.
          </p>
        )}

        {sync.configured && !sync.email && (
          <div className="mt-5 max-w-md">
            <label htmlFor="sync-email" className="block text-[13.5px] font-medium text-[#3B2A63]">Email</label>
            <input id="sync-email" type="email" autoComplete="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} className={`${inputCls} mt-1`} placeholder="nama@email.com" />
            <label htmlFor="sync-password" className="mt-4 block text-[13.5px] font-medium text-[#3B2A63]">Kata sandi</label>
            <input id="sync-password" type="password" autoComplete="current-password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} className={`${inputCls} mt-1`} placeholder="Minimal 6 karakter" />
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={btnPrimary} disabled={authBusy || !authEmail.trim() || authPassword.length < 6} onClick={() => void runAuth("in")}>Masuk</button>
              <button className={btnSoft} disabled={authBusy || !authEmail.trim() || authPassword.length < 6} onClick={() => void runAuth("up")}>Buat akun</button>
            </div>
            {authMessage && <p className="mt-3 text-[13.5px] font-light leading-relaxed text-[#4A4457]" role="status">{authMessage}</p>}
          </div>
        )}

        {sync.configured && sync.email && sync.status !== "conflict" && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button className={btnSoft} disabled={sync.status === "syncing"} onClick={() => void syncNow()}>
              <RefreshCw className="h-4 w-4" /> Sinkronkan sekarang
            </button>
            <button className={btnSoft} onClick={() => void signOut()}>
              <LogOut className="h-4 w-4" /> Keluar
            </button>
          </div>
        )}

        {sync.status === "conflict" && sync.conflict && (
          <div className="mt-4 rounded-[12px] bg-[#F4EFFF] p-4 sm:p-5" role="alert">
            <p className="text-[14px] font-medium text-[#7C2D12]">Pilih versi yang mau dipakai</p>
            <p className="mt-1 max-w-[62ch] text-[13.5px] font-light leading-relaxed text-[#7C2D12]">
              Data di cloud terakhir berubah {formatTime(sync.conflict.cloudUpdatedAt)}, sedangkan data di perangkat ini terakhir berubah {formatTime(sync.conflict.localUpdatedAt)}.
              Keduanya berbeda, jadi tidak ada yang ditimpa sebelum kamu memilih. Ekspor snapshot JSON dulu di bawah kalau ragu.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className={btnPrimary} onClick={() => void resolveSyncConflict("cloud")}>Pakai data cloud</button>
              <button className={btnSoft} onClick={() => void resolveSyncConflict("local")}>Unggah data perangkat ini</button>
            </div>
          </div>
        )}
      </section>

      <section aria-label="Backup dan restore" className={`${cardCls} mt-4 p-5 sm:p-7`}>
        <h2 className="text-[20px] font-semibold tracking-tight text-[#231637]">Backup &amp; restore</h2>
        <p className="mt-1 max-w-[62ch] text-[14px] font-light leading-relaxed text-[#4A4457]">
          Ekspor mengunduh seluruh data sebagai JSON. Impor mengganti data saat ini dengan isi file, jadi ekspor dulu kalau ragu. Backup lama dari modul sebelumnya tetap bisa diimpor.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className={btnPrimary} onClick={exportBackupJson}><Download className="h-4 w-4" /> Ekspor snapshot JSON</button>
          <button className={btnSoft} onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" /> Pilih file backup</button>
          <input
            ref={fileRef} type="file" accept=".json,application/json" className="hidden" aria-label="Pilih file backup JSON"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) readFile(f); e.target.value = ""; }}
          />
        </div>
        <label htmlFor="settings-import" className="mt-5 block text-[13.5px] font-medium text-[#3B2A63]">Atau tempel JSON backup</label>
        <textarea
          id="settings-import" rows={4} value={importText}
          onChange={(e) => { setImportText(e.target.value); setImportStatus(e.target.value.trim() ? "confirm" : "idle"); }}
          placeholder="Tempel raw JSON di sini…"
          className={`${inputCls} mt-1 font-mono text-[12.5px]`}
        />
        {importStatus === "confirm" && importText.trim() && (
          <div className="mt-3 rounded-[12px] bg-[#F4EFFF] p-4" role="alert">
            <p className="text-[14px] font-light leading-relaxed text-[#7C2D12]">
              Impor akan mengganti seluruh data saat ini dengan isi backup ini. Sudah ekspor data sekarang?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className={btnPrimary} onClick={applyImport}>Ya, terapkan restore</button>
              <button className={btnSoft} onClick={() => { setImportText(""); setImportStatus("idle"); }}>Batal</button>
            </div>
          </div>
        )}
        {importStatus === "success" && <p className="mt-3 text-[14px] font-light text-[#159A73]" role="status">Data berhasil dipulihkan dari backup.</p>}
        {importStatus === "error" && <p className="mt-3 text-[14px] font-light text-red-600" role="alert">Format JSON tidak cocok atau data korup. Data saat ini tidak berubah.</p>}

        <div className="mt-7 border-t border-[#231637]/[0.07] pt-5">
          <h3 className="text-[16px] font-semibold text-[#231637]">Reset data</h3>
          <p className="mt-1 max-w-[62ch] text-[14px] font-light leading-relaxed text-[#4A4457]">
            Mengembalikan seluruh data ke konfigurasi awal. Ini menghapus capture, proyek, eksperimen, dan preferensimu di browser ini.
          </p>
          {!resetArmed ? (
            <button className={`${btnSoft} mt-3 !bg-[#EDE4FD] !text-[#4C1D95] hover:!bg-[#DFD0FA]`} onClick={() => setResetArmed(true)}>
              <RefreshCw className="h-4 w-4" /> Reset ke konfigurasi awal
            </button>
          ) : (
            <div className="mt-3 rounded-[12px] bg-[#FFF1F2] p-4" role="alert">
              <p className="text-[14px] font-light leading-relaxed text-[#881337]">
                Yakin? Ekspor snapshot dulu kalau masih ada data yang mau disimpan.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className={btnSoft} onClick={exportBackupJson}><Download className="h-4 w-4" /> Ekspor dulu</button>
                <button
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-[14px] font-medium text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                  onClick={() => { setResetArmed(false); resetToDefaults(); }}
                >
                  Ya, reset sekarang
                </button>
                <button className={btnSoft} onClick={() => setResetArmed(false)}>Batal</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
