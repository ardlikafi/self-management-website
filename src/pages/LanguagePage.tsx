import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BookOpen, CheckCircle2, Circle, ExternalLink, Headphones,
  Languages, Mic, PenLine, Save,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { LanguagePractice } from "../components/LanguagePractice";
import {
  ENGLISH_THEMES, ENGLISH_TOOLS, OTHER_LANGUAGES, OTHER_LANGUAGE_TOOLS,
  PLACEMENT_TESTS, type LanguageTool,
} from "../data/language";

const inputCls =
  "min-h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] font-light text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20";
const pillSoft =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]";

const BlueRing: React.FC<{ progress: number; size?: number; label: string }> = ({ progress, size = 96, label }) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${pct} persen`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#E7E7EB" strokeWidth="9" />
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#2447F9" strokeWidth="9"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (pct / 100) * circumference}
          style={{ transition: "stroke-dashoffset .45s ease" }} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-medium tabular-nums text-[#1B1426]" style={{ fontSize: size * 0.26 }}>
        {pct}<small className="font-medium text-[#2447F9]" style={{ fontSize: size * 0.15 }}>%</small>
      </span>
    </div>
  );
};

const ToolCard: React.FC<{ tool: LanguageTool }> = ({ tool }) => (
  <article className="flex flex-col overflow-hidden rounded-[20px] border border-black/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(30,15,56,.04),0_8px_22px_-14px_rgba(43,39,51,.18)]">
    <div className="-mx-5 -mt-5 mb-4 flex h-[84px] items-end justify-between bg-gradient-to-br from-[#111827] via-[#2447F9] to-[#2447F9] p-4" aria-hidden="true">
      <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-white/15 text-[20px] font-semibold text-white ring-1 ring-white/25">{tool.name.charAt(0)}</span>
      <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827]">{tool.skill}</span>
    </div>
    <div className="flex items-start gap-3">
      <div className="min-w-0">
        <h3 className="text-[17px] font-medium leading-tight tracking-tight text-[#1B1426]">{tool.name}</h3>
        <p className="mt-0.5 text-[12.5px] font-light text-[#34364A]">{tool.language} · {tool.skill}</p>
      </div>
      <span className={`ml-auto shrink-0 rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${tool.cost === "Gratis" ? "border-[#0B5C40]/20 bg-[#E3F4EC] text-[#0B5C40]" : "border-[#8A4B00]/20 bg-[#FFF3E0] text-[#8A4B00]"}`}>
        {tool.cost}
      </span>
    </div>
    <p className="mt-3 flex-1 text-[14.5px] font-light leading-relaxed text-[#2A2338]">{tool.use}</p>
    <a href={tool.url} target="_blank" rel="noreferrer" aria-label={`Buka ${tool.name} di tab baru`}
      className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-full bg-[#2447F9] px-5 text-[13.5px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
      Buka situs <ExternalLink className="h-3.5 w-3.5" />
    </a>
  </article>
);

export const LanguagePage: React.FC = () => {
  const { state, updateLanguageProgress } = useApp();
  const reduceMotion = useReducedMotion();
  const progress = state.languageProgress ?? {};
  const todayKey = new Date().toISOString().slice(0, 10);
  const minutesToday = progress.minutesByDate?.[todayKey] ?? 0;
  const skillsToday = progress.dailySkillsByDate?.[todayKey] ?? [];
  const completedThemes = progress.completedThemes ?? [];
  const selectedLanguages = progress.selectedLanguages ?? [];

  const [initialLevel, setInitialLevel] = useState(progress.englishInitialLevel ?? "");
  const [target6, setTarget6] = useState(progress.englishTarget6Months ?? "B1");
  const [target12, setTarget12] = useState(progress.englishTarget12Months ?? "B2");
  const [vocabulary, setVocabulary] = useState(String(progress.vocabularyMastered ?? 0));
  const [recordingUrl, setRecordingUrl] = useState(progress.recordingUrl ?? "");
  const [note, setNote] = useState(progress.note ?? "");
  const [saved, setSaved] = useState(false);

  const totalMinutes = useMemo(
    () => Object.values(progress.minutesByDate ?? {}).reduce((sum, value) => sum + value, 0),
    [progress.minutesByDate]
  );

  const toggleSkill = (skill: string) => {
    const done = skillsToday.includes(skill);
    const nextSkills = done ? skillsToday.filter((item) => item !== skill) : [...skillsToday, skill];
    updateLanguageProgress({
      dailySkillsByDate: { ...(progress.dailySkillsByDate ?? {}), [todayKey]: nextSkills },
      minutesByDate: {
        ...(progress.minutesByDate ?? {}),
        [todayKey]: Math.max(0, minutesToday + (done ? -5 : 5)),
      },
    });
  };

  const toggleTheme = (id: string) => {
    updateLanguageProgress({
      completedThemes: completedThemes.includes(id)
        ? completedThemes.filter((item) => item !== id)
        : [...completedThemes, id],
    });
  };

  const toggleLanguage = (language: string) => {
    updateLanguageProgress({
      selectedLanguages: selectedLanguages.includes(language)
        ? selectedLanguages.filter((item) => item !== language)
        : [...selectedLanguages, language],
    });
  };

  const saveProgress = () => {
    updateLanguageProgress({
      englishInitialLevel: initialLevel.trim(),
      englishTarget6Months: target6.trim() || "B1",
      englishTarget12Months: target12.trim() || "B2",
      vocabularyMastered: Math.max(0, Number(vocabulary) || 0),
      recordingUrl: recordingUrl.trim(),
      note: note.trim(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const dailySkills = [
    { id: "kosakata", title: "Kosakata", detail: "5 menit kartu kosakata dan pengulangan terjadwal.", icon: BookOpen },
    { id: "mendengar", title: "Mendengar", detail: "5 menit audio atau video dengan teks pendamping.", icon: Headphones },
    { id: "membaca", title: "Membaca", detail: "5 menit artikel, dokumentasi, atau materi berdasarkan level.", icon: Languages },
    { id: "berbicara-menulis", title: "Berbicara atau menulis", detail: "5 menit rekaman suara atau penulisan kalimat profesional.", icon: Mic },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[24px] border border-[#111827]/35 bg-[#111827] text-white shadow-[0_1px_2px_rgba(30,15,56,.05),0_10px_28px_-14px_rgba(91,33,182,.20)]"
      >
        <div className="absolute inset-y-0 left-0 w-[6px] bg-gradient-to-b from-[#2447F9] to-[#2447F9]" aria-hidden="true" />
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:flex-wrap sm:items-center sm:p-9">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-lavender-300">
              <Languages className="h-4 w-4" /> Belajar Bahasa
            </p>
            <h1 className="mt-3 max-w-[20ch] text-[36px] font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-[52px]">
              Belajar Bahasa
            </h1>
            <p className="mt-3 max-w-[58ch] text-base font-light leading-relaxed text-[#EEF2FF]">
              Program belajar bahasa Inggris untuk keperluan profesional, dilengkapi pilihan bahasa lain untuk eksplorasi.
            </p>
            <p className="mt-4 text-[14px] font-light text-[#DCE4FF]">
              Target rencana bahasa Inggris: B1 dalam jangka 6 bulan dan B2 dalam jangka 12 bulan. Level awal dicatat berdasarkan hasil tes penempatan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/milestone" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/10 px-5 text-[14px] font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Program Kesiapan Kerja <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/today" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/10 px-5 text-[14px] font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Agenda dan Prioritas Harian <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="self-start rounded-[16px] bg-white p-5 text-center sm:self-auto">
            <BlueRing progress={(minutesToday / 20) * 100} size={112} label="Latihan bahasa hari ini" />
            <p className="mt-2 text-[13px] font-light text-[#34364A]">Latihan hari ini</p>
            <p className="text-[12px] font-light tabular-nums text-[#6B7280]">{minutesToday} dari 20 menit · total {totalMinutes} menit</p>
          </div>
        </div>
      </motion.header>

      <section aria-label="Latihan harian dua puluh menit" className="mt-5 rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-6">
        <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1426]">Latihan harian 20 menit</h2>
        <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">
          Empat sesi masing-masing 5 menit. Tandai sesi setelah selesai untuk mencatat menit latihan hari ini.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {dailySkills.map((skill) => {
            const done = skillsToday.includes(skill.id);
            return (
              <button key={skill.id} onClick={() => toggleSkill(skill.id)} aria-pressed={done}
                className={`min-h-11 rounded-[14px] border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${done ? "border-[#2447F9]/40 bg-[#EFF6FF]" : "border-black/10 bg-white hover:border-[#2447F9]/40"}`}>
                <span className="flex items-center gap-2 text-[15px] font-medium text-[#1B1426]">
                  <skill.icon className="h-4 w-4 text-[#2447F9]" /> {skill.title}
                  {done ? <CheckCircle2 className="ml-auto h-5 w-5 text-[#2447F9]" /> : <Circle className="ml-auto h-5 w-5 text-[#6B7280]" />}
                </span>
                <span className="mt-1 block text-[13.5px] font-light leading-relaxed text-[#34364A]">{skill.detail}</span>
                <span className="mt-2 block text-[12.5px] font-medium text-[#2447F9]">{done ? "Selesai · 5 menit tercatat" : "Tandai selesai"}</span>
              </button>
            );
          })}
        </div>
      </section>

      <LanguagePractice progress={progress} todayKey={todayKey} minutesToday={minutesToday} update={updateLanguageProgress} />

      <section aria-label="Level dan catatan progres" className="mt-5 grid items-start gap-4 lg:grid-cols-2">
        <div className="rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-6">
          <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1426]">Level dan target</h2>
          <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">
            Gunakan tes penempatan untuk menentukan level awal. Target B1 dan B2 merupakan target rencana, bukan pernyataan level saat ini.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PLACEMENT_TESTS.map((test) => (
              <a key={test.url} href={test.url} target="_blank" rel="noreferrer" title={test.note} className={pillSoft}>
                {test.name} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-initial-level">Level awal</label>
              <input id="language-initial-level" value={initialLevel} onChange={(event) => setInitialLevel(event.target.value)} placeholder="Mis. A2" className={`${inputCls} mt-1`} />
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-target-6">Target 6 bulan</label>
              <input id="language-target-6" value={target6} onChange={(event) => setTarget6(event.target.value)} placeholder="B1" className={`${inputCls} mt-1`} />
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-target-12">Target 12 bulan</label>
              <input id="language-target-12" value={target12} onChange={(event) => setTarget12(event.target.value)} placeholder="B2" className={`${inputCls} mt-1`} />
            </div>
          </div>
        </div>

        <div className="rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#1B1426]">
            <PenLine className="h-5 w-5 text-[#2447F9]" /> Catatan progres
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-vocabulary">Kosakata dikuasai</label>
              <input id="language-vocabulary" inputMode="numeric" value={vocabulary} onChange={(event) => setVocabulary(event.target.value)} className={`${inputCls} mt-1`} />
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-recording">Tautan rekaman berbicara</label>
              <input id="language-recording" value={recordingUrl} onChange={(event) => setRecordingUrl(event.target.value)} placeholder="https://…" className={`${inputCls} mt-1`} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[13px] font-medium text-[#3B2A63]" htmlFor="language-note">Catatan</label>
              <input id="language-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Catatan hasil latihan atau kendala" className={`${inputCls} mt-1`} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button onClick={saveProgress}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#2447F9] px-6 text-[14px] font-medium text-white transition hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
              <Save className="h-4 w-4" /> Simpan progres
            </button>
            {saved && <span className="text-[13.5px] font-light text-[#0B5C40]" role="status">Progres bahasa tersimpan.</span>}
            {progress.recordingUrl && (
              <a href={progress.recordingUrl} target="_blank" rel="noreferrer" className={pillSoft}>
                Buka rekaman <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Tema mingguan bahasa Inggris" className="mt-9">
        <div className="border-b border-black/15 pb-3">
          <h2 className="text-[25px] font-medium tracking-tight text-[#1B1426]">Tema mingguan bahasa Inggris</h2>
          <p className="mt-1 text-sm font-light text-[#34364A]">
            {completedThemes.length} dari {ENGLISH_THEMES.length} tema selesai. Tema disusun untuk keperluan profesional dan produksi konten.
          </p>
        </div>
        <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {ENGLISH_THEMES.map((theme) => {
            const done = completedThemes.includes(theme.id);
            return (
              <article key={theme.id} className="rounded-[15px] border border-black/10 bg-white p-5">
                <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#2447F9]">{theme.week}</p>
                <h3 className="mt-1 text-[17px] font-medium tracking-tight text-[#1B1426]">{theme.title}</h3>
                <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">{theme.detail}</p>
                <button onClick={() => toggleTheme(theme.id)} aria-pressed={done}
                  className={`mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${done ? "bg-[#2447F9] text-white" : "bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]"}`}>
                  {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                  {done ? "Tema selesai" : "Tandai selesai"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-label="Tools bahasa Inggris" className="mt-9">
        <div className="border-b border-black/15 pb-3">
          <h2 className="text-[25px] font-medium tracking-tight text-[#1B1426]">Resources eksternal bahasa Inggris</h2>
          <p className="mt-1 text-sm font-light text-[#34364A]">{ENGLISH_TOOLS.length} tautan tools dan situs belajar eksternal berdasarkan keterampilan dan biaya, terpisah dari latihan internal di atas.</p>
        </div>
        <div className="mt-4 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {ENGLISH_TOOLS.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
        </div>
      </section>

      <section aria-label="Bahasa lain untuk eksplorasi" className="mt-9">
        <div className="border-b border-black/15 pb-3">
          <h2 className="text-[25px] font-medium tracking-tight text-[#1B1426]">Bahasa lain untuk eksplorasi</h2>
          <p className="mt-1 text-sm font-light text-[#34364A]">
            Pilihan bahasa berikut bersifat eksplorasi dan tidak menggantikan target utama bahasa Inggris.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pilih bahasa eksplorasi">
          {OTHER_LANGUAGES.map((language) => {
            const selected = selectedLanguages.includes(language);
            return (
              <button key={language} onClick={() => toggleLanguage(language)} aria-pressed={selected}
                className={`min-h-11 rounded-full px-5 text-[14px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${selected ? "bg-[#1B1426] text-white" : "bg-white text-[#1B1426] ring-1 ring-black/15 hover:ring-[#2447F9]/50"}`}>
                {language}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[13.5px] font-light text-[#34364A]">
          {selectedLanguages.length ? `Bahasa pilihan: ${selectedLanguages.join(", ")}.` : "Belum ada bahasa eksplorasi yang dipilih."}
        </p>
        <div className="mt-4 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {OTHER_LANGUAGE_TOOLS.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
        </div>
      </section>
    </div>
  );
};
