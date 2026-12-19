import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen, CheckCircle2, Copy, Headphones, Languages, Mic, PenLine,
  Play, RotateCcw, Shuffle, Volume2,
} from "lucide-react";
import {
  BASIC_PHRASES, GRAMMAR_QUIZ, LISTENING_ITEMS, READING_PASSAGES,
  SPEAKING_PROMPTS, USEFUL_PHRASES, VOCAB_CARDS, WRITING_PROMPTS,
} from "../data/languagePractice";
import type { LanguageProgress } from "../types";

type Mode = "kosakata" | "kuis" | "membaca" | "mendengar" | "berbicara" | "menulis" | "frasa";

const MODES: { id: Mode; label: string; icon: React.ElementType }[] = [
  { id: "kosakata", label: "Kosakata", icon: BookOpen },
  { id: "kuis", label: "Kuis", icon: CheckCircle2 },
  { id: "membaca", label: "Membaca", icon: BookOpen },
  { id: "mendengar", label: "Mendengar", icon: Headphones },
  { id: "berbicara", label: "Berbicara", icon: Mic },
  { id: "menulis", label: "Menulis", icon: PenLine },
  { id: "frasa", label: "Frasa", icon: Languages },
];

const btn =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-5 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]";
const btnPrimary = `${btn} bg-[#2447F9] text-white hover:bg-[#2447F9]`;
const btnSoft = `${btn} bg-[#EEF2FF] text-[#3B2A63] hover:bg-[#E5E9F2]`;
const selectCls =
  "min-h-11 rounded-full border border-black/10 bg-white px-4 text-[13.5px] font-medium text-[#1B1426] outline-none focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20";

interface Props {
  progress: LanguageProgress;
  todayKey: string;
  minutesToday: number;
  update: (patch: Partial<LanguageProgress>) => void;
}

export const LanguagePractice: React.FC<Props> = ({ progress, todayKey, minutesToday, update }) => {
  const [mode, setMode] = useState<Mode>("kosakata");

  const awardMinute = (skill: string) => {
    const skills = progress.dailySkillsByDate?.[todayKey] ?? [];
    update({
      minutesByDate: { ...(progress.minutesByDate ?? {}), [todayKey]: minutesToday + 1 },
      dailySkillsByDate: {
        ...(progress.dailySkillsByDate ?? {}),
        [todayKey]: skills.includes(skill) ? skills : [...skills, skill],
      },
    });
  };

  return (
    <section aria-label="Latihan bahasa internal" className="mt-5 rounded-[24px] border border-black/[0.07] bg-white p-5 shadow-[0_12px_32px_-24px_rgba(37,99,235,.45)] sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#2447F9]">Latihan internal</p>
          <h2 className="mt-1 text-[26px] font-semibold tracking-tight text-[#1B1426]">Latihan langsung di web</h2>
          <p className="mt-1 max-w-[68ch] text-[14px] font-light leading-relaxed text-[#34364A]">
            {VOCAB_CARDS.length} kartu kosakata, {GRAMMAR_QUIZ.length} soal kuis, {READING_PASSAGES.length} bacaan,{" "}
            {LISTENING_ITEMS.length} latihan mendengar, {SPEAKING_PROMPTS.length} prompt berbicara, {WRITING_PROMPTS.length} prompt
            menulis, dan {USEFUL_PHRASES.length} frasa siap pakai. Hasil latihan tersimpan dan menambah menit latihan hari ini.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-7" role="tablist" aria-label="Mode latihan bahasa">
        {MODES.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`flex min-h-[84px] flex-col items-start justify-between gap-2 rounded-[18px] border p-3.5 text-left text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
              mode === item.id ? "border-[#2447F9] bg-[#EFF6FF] text-[#1B1426] ring-1 ring-[#2447F9]" : "border-black/[0.07] bg-white text-[#1B1426] hover:border-[#2447F9]/40"
            }`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-[#2447F9] to-[#2447F9] text-white"><item.icon className="h-4 w-4" /></span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {mode === "kosakata" && <VocabMode progress={progress} update={update} award={() => awardMinute("kosakata")} />}
        {mode === "kuis" && <QuizMode progress={progress} update={update} award={() => awardMinute("kosakata")} />}
        {mode === "membaca" && <ReadingMode progress={progress} update={update} award={() => awardMinute("membaca")} />}
        {mode === "mendengar" && <ListeningMode progress={progress} update={update} award={() => awardMinute("mendengar")} />}
        {mode === "berbicara" && <SpeakingMode progress={progress} update={update} award={() => awardMinute("berbicara-menulis")} />}
        {mode === "menulis" && <WritingMode progress={progress} update={update} award={() => awardMinute("berbicara-menulis")} />}
        {mode === "frasa" && <PhraseMode />}
      </div>
    </section>
  );
};

const VocabMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const categories = useMemo(() => ["Semua", ...Array.from(new Set(VOCAB_CARDS.map((c) => c.category)))], []);
  const [category, setCategory] = useState("Semua");
  const [order, setOrder] = useState<number[]>(() => VOCAB_CARDS.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const known = progress.knownVocabIds ?? [];

  const deck = useMemo(
    () => order.map((i) => VOCAB_CARDS[i]).filter((c) => category === "Semua" || c.category === category),
    [order, category]
  );
  const card = deck[pos % Math.max(1, deck.length)];

  const mark = (isKnown: boolean) => {
    if (!card) return;
    const nextKnown = isKnown
      ? Array.from(new Set([...known, card.id]))
      : known.filter((id) => id !== card.id);
    update({ knownVocabIds: nextKnown, vocabularyMastered: Math.max(progress.vocabularyMastered ?? 0, nextKnown.length) });
    if (isKnown && !known.includes(card.id)) award();
    setFlipped(false);
    setPos((p) => p + 1);
  };

  if (!card) return <p className="text-sm font-light text-[#34364A]">Belum ada kartu pada kategori ini.</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Kategori kosakata" value={category} onChange={(e) => { setCategory(e.target.value); setPos(0); setFlipped(false); }} className={selectCls}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button className={btnSoft} onClick={() => { setOrder([...order].sort(() => Math.random() - 0.5)); setPos(0); setFlipped(false); }}>
          <Shuffle className="h-4 w-4" /> Acak kartu
        </button>
        <span className="text-[13px] font-light tabular-nums text-[#34364A]">
          {known.length} dari {VOCAB_CARDS.length} kartu ditandai sudah tahu
        </span>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Lihat kata bahasa Inggris" : "Lihat arti bahasa Indonesia"}
        className="mt-4 flex min-h-[190px] w-full flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-[#111827] via-[#2447F9] to-[#2447F9] p-6 text-center text-white transition hover:bg-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
      >
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-lavender-300">{card.category}</span>
        {!flipped ? (
          <>
            <span className="mt-2 text-[34px] font-semibold tracking-tight">{card.english}</span>
            <span className="mt-2 text-[13px] font-light text-[#DCE4FF]">Ketuk untuk melihat arti</span>
          </>
        ) : (
          <>
            <span className="mt-2 text-[28px] font-semibold tracking-tight">{card.indonesian}</span>
            <span className="mt-2 max-w-[52ch] text-[14px] font-light leading-relaxed text-[#EEF2FF]">{card.example}</span>
          </>
        )}
      </button>

      <div className="mt-4 flex flex-wrap gap-2">
        <button className={btnPrimary} onClick={() => mark(true)}>Sudah tahu</button>
        <button className={btnSoft} onClick={() => mark(false)}>Belum tahu</button>
        <button className={btnSoft} onClick={() => { setFlipped(false); setPos((p) => p + 1); }}>Kartu berikutnya</button>
      </div>
    </div>
  );
};

const QuizMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = GRAMMAR_QUIZ[index];

  const pick = (option: number) => {
    if (picked !== null || !question) return;
    setPicked(option);
    if (option === question.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= GRAMMAR_QUIZ.length) {
      setFinished(true);
      update({
        quizBestScore: Math.max(progress.quizBestScore ?? 0, score),
        quizAnswered: (progress.quizAnswered ?? 0) + GRAMMAR_QUIZ.length,
      });
      award();
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  };

  if (finished) {
    return (
      <div className="rounded-[14px] bg-[#EFF6FF] p-5">
        <p className="text-[18px] font-semibold text-[#1B1426]">Skor sesi: {score} dari {GRAMMAR_QUIZ.length}</p>
        <p className="mt-1 text-[14px] font-light text-[#34364A]">Skor terbaik tersimpan: {Math.max(progress.quizBestScore ?? 0, score)}.</p>
        <button className={`${btnPrimary} mt-4`} onClick={() => { setIndex(0); setPicked(null); setScore(0); setFinished(false); }}>
          <RotateCcw className="h-4 w-4" /> Ulangi kuis
        </button>
      </div>
    );
  }
  if (!question) return null;

  return (
    <div>
      <p className="text-[13px] font-light tabular-nums text-[#34364A]">
        Soal {index + 1} dari {GRAMMAR_QUIZ.length} · skor sementara {score}
        {progress.quizBestScore ? ` · skor terbaik ${progress.quizBestScore}` : ""}
      </p>
      <p className="mt-2 text-[19px] font-medium leading-relaxed text-[#1B1426]">{question.question}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const state =
            picked === null ? "bg-white ring-black/10 hover:ring-[#2447F9]/50"
            : i === question.answer ? "bg-[#E3F4EC] ring-[#0B5C40]/40"
            : i === picked ? "bg-[#FDECEA] ring-[#B3261E]/40"
            : "bg-white ring-black/10 opacity-70";
          return (
            <button key={option} onClick={() => pick(i)} aria-pressed={picked === i}
              className={`min-h-11 rounded-[12px] px-4 py-3 text-left text-[14.5px] font-light text-[#1B1426] ring-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${state}`}>
              {option}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-[14px] font-light leading-relaxed text-[#34364A]" role="status">
            {picked === question.answer ? "Benar. " : "Belum tepat. "}{question.explanation}
          </p>
          <button className={btnPrimary} onClick={next}>{index + 1 >= GRAMMAR_QUIZ.length ? "Lihat skor" : "Soal berikutnya"}</button>
        </div>
      )}
    </div>
  );
};

const ReadingMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const done = progress.readingDoneIds ?? [];
  const passage = READING_PASSAGES[index];

  const pick = (option: number) => {
    if (picked !== null || !passage) return;
    setPicked(option);
    if (option === passage.answer && !done.includes(passage.id)) {
      update({ readingDoneIds: [...done, passage.id] });
      award();
    }
  };

  if (!passage) return null;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Pilih bacaan" value={index} onChange={(e) => { setIndex(Number(e.target.value)); setPicked(null); }} className={selectCls}>
          {READING_PASSAGES.map((p, i) => <option key={p.id} value={i}>{p.title}{done.includes(p.id) ? " · selesai" : ""}</option>)}
        </select>
        <span className="text-[13px] font-light tabular-nums text-[#34364A]">{done.length} dari {READING_PASSAGES.length} bacaan selesai</span>
      </div>
      <article className="mt-4 rounded-[14px] bg-[#F6F8FD] p-5">
        <h3 className="text-[18px] font-semibold tracking-tight text-[#1B1426]">{passage.title}</h3>
        <p className="mt-2 max-w-[72ch] text-[15px] font-light leading-[1.75] text-[#2A2338]">{passage.text}</p>
      </article>
      <p className="mt-4 text-[16px] font-medium text-[#1B1426]">{passage.question}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {passage.options.map((option, i) => (
          <button key={option} onClick={() => pick(i)}
            className={`min-h-11 rounded-[12px] px-4 py-3 text-left text-[14.5px] font-light text-[#1B1426] ring-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
              picked === null ? "bg-white ring-black/10 hover:ring-[#2447F9]/50"
              : i === passage.answer ? "bg-[#E3F4EC] ring-[#0B5C40]/40"
              : i === picked ? "bg-[#FDECEA] ring-[#B3261E]/40" : "bg-white ring-black/10 opacity-70"}`}>
            {option}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-[14px] font-light text-[#34364A]" role="status">
            {picked === passage.answer ? "Benar. " : "Belum tepat. "}{passage.explanation}
          </p>
          <button className={btnSoft} onClick={() => { setIndex((index + 1) % READING_PASSAGES.length); setPicked(null); }}>Bacaan berikutnya</button>
        </div>
      )}
    </div>
  );
};

const ListeningMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [rate, setRate] = useState(0.9);
  const done = progress.listeningDoneIds ?? [];
  const item = LISTENING_ITEMS[index];
  const hasSpeech = typeof window !== "undefined" && "speechSynthesis" in window;

  const speak = () => {
    if (!hasSpeech || !item) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.sentence);
    utterance.lang = "en-US";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const pick = (option: number) => {
    if (picked !== null || !item) return;
    setPicked(option);
    if (option === item.answer && !done.includes(item.id)) {
      update({ listeningDoneIds: [...done, item.id] });
      award();
    }
  };

  if (!item) return null;
  return (
    <div>
      <p className="text-[13px] font-light tabular-nums text-[#34364A]">
        Kalimat {index + 1} dari {LISTENING_ITEMS.length} · {done.length} selesai
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className={btnPrimary} onClick={speak} disabled={!hasSpeech}>
          <Volume2 className="h-4 w-4" /> Putar kalimat
        </button>
        <select aria-label="Kecepatan suara" value={rate} onChange={(e) => setRate(Number(e.target.value))} className={selectCls}>
          <option value={0.7}>Lambat</option>
          <option value={0.9}>Normal</option>
          <option value={1.1}>Cepat</option>
        </select>
        {!hasSpeech && <span className="text-[13px] font-light text-[#34364A]">Suara browser tidak tersedia. Baca kalimat berikut lalu pilih artinya: {item.sentence}</span>}
      </div>
      <p className="mt-4 text-[16px] font-medium text-[#1B1426]">Apa arti kalimat yang didengar?</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {item.options.map((option, i) => (
          <button key={option} onClick={() => pick(i)}
            className={`min-h-11 rounded-[12px] px-4 py-3 text-left text-[14.5px] font-light text-[#1B1426] ring-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${
              picked === null ? "bg-white ring-black/10 hover:ring-[#2447F9]/50"
              : i === item.answer ? "bg-[#E3F4EC] ring-[#0B5C40]/40"
              : i === picked ? "bg-[#FDECEA] ring-[#B3261E]/40" : "bg-white ring-black/10 opacity-70"}`}>
            {option}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-[14px] font-light text-[#34364A]" role="status">
            {picked === item.answer ? "Benar. " : "Belum tepat. "}Kalimat: “{item.sentence}”
          </p>
          <button className={btnSoft} onClick={() => { setIndex((index + 1) % LISTENING_ITEMS.length); setPicked(null); }}>Kalimat berikutnya</button>
        </div>
      )}
    </div>
  );
};

const SpeakingMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [showFramework, setShowFramework] = useState(false);
  const timer = useRef<number | null>(null);
  const done = progress.speakingDoneIds ?? [];
  const prompt = SPEAKING_PROMPTS[index];

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  const start = () => {
    if (timer.current) window.clearInterval(timer.current);
    setRemaining(seconds);
    timer.current = window.setInterval(() => {
      setRemaining((value) => {
        if (value === null || value <= 1) {
          if (timer.current) window.clearInterval(timer.current);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
  };

  if (!prompt) return null;
  return (
    <div>
      <p className="text-[13px] font-light tabular-nums text-[#34364A]">
        Prompt {index + 1} dari {SPEAKING_PROMPTS.length} · {done.length} selesai
      </p>
      <p className="mt-2 max-w-[68ch] text-[20px] font-medium leading-relaxed text-[#1B1426]">{prompt.prompt}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[30, 60, 120].map((value) => (
          <button key={value} onClick={() => { setSeconds(value); setRemaining(null); }} aria-pressed={seconds === value}
            className={`min-h-11 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${seconds === value ? "bg-[#1B1426] text-white" : "bg-[#EEF2FF] text-[#3B2A63]"}`}>
            {value} detik
          </button>
        ))}
        <button className={btnPrimary} onClick={start}><Play className="h-4 w-4" /> Mulai timer</button>
        {remaining !== null && (
          <span className="text-[22px] font-semibold tabular-nums text-[#2447F9]" role="timer" aria-label={`Sisa waktu ${remaining} detik`}>
            {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={btnSoft} onClick={() => setShowFramework((v) => !v)}>
          {showFramework ? "Sembunyikan kerangka jawaban" : "Lihat kerangka jawaban"}
        </button>
        <button className={btnSoft} onClick={() => {
          if (!done.includes(prompt.id)) { update({ speakingDoneIds: [...done, prompt.id] }); award(); }
        }}>
          <CheckCircle2 className="h-4 w-4" /> {done.includes(prompt.id) ? "Sudah selesai" : "Tandai selesai"}
        </button>
        <button className={btnSoft} onClick={() => { setIndex((index + 1) % SPEAKING_PROMPTS.length); setRemaining(null); setShowFramework(false); }}>
          Prompt berikutnya
        </button>
      </div>
      {showFramework && (
        <p className="mt-4 max-w-[72ch] rounded-[12px] bg-[#F6F8FD] p-4 text-[14.5px] font-light leading-relaxed text-[#2A2338]">
          {prompt.framework}
        </p>
      )}
    </div>
  );
};

const WritingMode: React.FC<{ progress: LanguageProgress; update: Props["update"]; award: () => void }> = ({ progress, update, award }) => {
  const [index, setIndex] = useState(0);
  const [savedNote, setSavedNote] = useState("");
  const prompt = WRITING_PROMPTS[index];
  const draft = prompt ? progress.writingDrafts?.[prompt.id] ?? "" : "";
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  if (!prompt) return null;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Pilih prompt menulis" value={index} onChange={(e) => setIndex(Number(e.target.value))} className={selectCls}>
          {WRITING_PROMPTS.map((p, i) => <option key={p.id} value={i}>{p.title}</option>)}
        </select>
        <span className="text-[13px] font-light tabular-nums text-[#34364A]">{words} kata · draf tersimpan otomatis</span>
      </div>
      <p className="mt-3 max-w-[72ch] text-[16px] font-medium leading-relaxed text-[#1B1426]">{prompt.prompt}</p>
      <p className="mt-2 text-[14px] font-light text-[#34364A]">Contoh pembuka: “{prompt.opener}”</p>
      <label className="mt-4 block text-[13px] font-medium text-[#3B2A63]" htmlFor="language-writing-draft">Tulisan</label>
      <textarea
        id="language-writing-draft"
        value={draft}
        onChange={(e) => update({ writingDrafts: { ...(progress.writingDrafts ?? {}), [prompt.id]: e.target.value } })}
        rows={7}
        placeholder="Write in English here."
        className="mt-1 w-full rounded-[14px] border border-black/10 bg-white p-4 text-[15px] font-light leading-relaxed text-[#1B1426] outline-none placeholder:text-[#6B7280] focus:border-[#2447F9] focus:ring-2 focus:ring-[#2447F9]/20"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className={btnSoft} onClick={() => update({ writingDrafts: { ...(progress.writingDrafts ?? {}), [prompt.id]: draft ? `${prompt.opener} ${draft}` : `${prompt.opener} ` } })}>
          Pakai kalimat pembuka
        </button>
        <button className={btnPrimary} onClick={() => { award(); setSavedNote("Draf tersimpan dan 1 menit latihan tercatat."); }}>
          Selesai menulis
        </button>
        {savedNote && <span className="text-[13.5px] font-light text-[#0B5C40]" role="status">{savedNote}</span>}
      </div>
    </div>
  );
};

const PhraseMode: React.FC = () => {
  const categories = useMemo(() => ["Semua", ...Array.from(new Set(USEFUL_PHRASES.map((p) => p.category)))], []);
  const languages = useMemo(() => Array.from(new Set(BASIC_PHRASES.map((p) => p.language))), []);
  const [category, setCategory] = useState("Semua");
  const [language, setLanguage] = useState(languages[0] ?? "");
  const [copied, setCopied] = useState("");
  const phrases = USEFUL_PHRASES.filter((p) => category === "Semua" || p.category === category);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
    } catch {
      setCopied("");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Kategori frasa" value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <span className="text-[13px] font-light tabular-nums text-[#34364A]">{phrases.length} frasa ditampilkan</span>
        {copied && <span className="text-[13px] font-light text-[#0B5C40]" role="status">Frasa disalin.</span>}
      </div>
      <div className="mt-4 grid gap-2.5 md:grid-cols-2">
        {phrases.map((phrase) => (
          <article key={phrase.id} className="rounded-[12px] bg-[#F6F8FD] p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#2447F9]">{phrase.category}</p>
            <p className="mt-1 text-[15px] font-medium leading-relaxed text-[#1B1426]">{phrase.english}</p>
            <p className="mt-1 text-[13.5px] font-light text-[#34364A]">{phrase.indonesian}</p>
            <button className={`${btnSoft} mt-3`} onClick={() => copy(phrase.english)}>
              <Copy className="h-4 w-4" /> Salin frasa
            </button>
          </article>
        ))}
      </div>

      <h3 className="mt-8 text-[19px] font-semibold tracking-tight text-[#1B1426]">Frasa dasar bahasa lain</h3>
      <p className="mt-1 text-[14px] font-light text-[#34364A]">Sapaan dan perkenalan dasar untuk eksplorasi, dilengkapi cara baca dan arti.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {languages.map((item) => (
          <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item}
            className={`min-h-11 rounded-full px-4 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] ${language === item ? "bg-[#1B1426] text-white" : "bg-[#EEF2FF] text-[#3B2A63]"}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-2.5 md:grid-cols-2">
        {BASIC_PHRASES.filter((p) => p.language === language).map((phrase) => (
          <article key={`${phrase.language}-${phrase.phrase}`} className="rounded-[12px] border border-black/[0.07] bg-white p-4">
            <p className="text-[16px] font-medium text-[#1B1426]">{phrase.phrase}</p>
            <p className="mt-1 text-[13.5px] font-light text-[#34364A]">{phrase.reading} · {phrase.meaning}</p>
          </article>
        ))}
      </div>
    </div>
  );
};
