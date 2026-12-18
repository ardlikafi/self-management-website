import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { useReducedMotion } from "framer-motion";
import { MoonStar, Sparkles, Sun, Sunrise, Sunset } from "lucide-react";

export type Mood = "morning" | "day" | "evening" | "night";
export type MoodMode = "auto" | Mood;

const STORAGE_KEY = "creative-opportunity-os:mood";
const MODES: MoodMode[] = ["auto", "morning", "day", "evening", "night"];

export const MOOD_LABELS: Record<Mood, string> = {
  morning: "Pagi",
  day: "Siang",
  evening: "Sore",
  night: "Malam",
};

const MOOD_TAGLINES: Record<Mood, string> = {
  morning: "Pagi yang tenang",
  day: "Siang yang cerah",
  evening: "Sore yang hangat",
  night: "Malam yang fokus",
};

export function moodForHour(hour: number): Mood {
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 15) return "day";
  if (hour >= 15 && hour < 18) return "evening";
  return "night";
}

function readStoredMode(): MoodMode {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw && (MODES as string[]).includes(raw)) return raw as MoodMode;
  } catch {
    /* penyimpanan tidak tersedia, pakai otomatis */
  }
  return "auto";
}

interface MoodContextValue {
  mode: MoodMode;
  mood: Mood;
  setMode: (mode: MoodMode) => void;
}

const MoodContext = createContext<MoodContextValue | null>(null);

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<MoodMode>(() => readStoredMode());
  const [, setMinuteTick] = useState(0);

  useEffect(() => {
    if (mode !== "auto") return;
    const id = window.setInterval(() => setMinuteTick((t) => t + 1), 60_000);
    return () => window.clearInterval(id);
  }, [mode]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      if (e.newValue && (MODES as string[]).includes(e.newValue)) {
        setModeState(e.newValue as MoodMode);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setMode = useCallback((next: MoodMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* abaikan bila penyimpanan tidak tersedia */
    }
  }, []);

  const mood: Mood = mode === "auto" ? moodForHour(new Date().getHours()) : mode;

  const value = useMemo<MoodContextValue>(
    () => ({ mode, mood, setMode }),
    [mode, mood, setMode],
  );

  return (
    <MoodContext.Provider value={value}>
      <div className="contents" data-mood={mood} data-mood-mode={mode}>
        {children}
      </div>
    </MoodContext.Provider>
  );
};

export function useMood(): MoodContextValue {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood harus dipakai di dalam MoodProvider");
  return ctx;
}

interface MoodParams {
  skyTop: string;
  skyMid: string;
  skyLow: string;
  sunColor: string;
  sunOpacity: number;
  sunY: number;
  moonOpacity: number;
  moonY: number;
  starsOpacity: number;
  birdsOpacity: number;
  cloudColor: string;
  cloudOpacity: number;
  mountains: string;
  hills: string;
  city: string;
  cityLights: number;
  roomOverlay: string;
  roomOpacity: number;
  deskOverlay: string;
  deskOpacity: number;
  lamp: number;
  lampCone: number;
  screenGlow: number;
  patchColor: string;
  patchOpacity: number;
  shadowOpacity: number;
  gradeColor: string;
  gradeOpacity: number;
  vignetteOpacity: number;
}

const MOOD_PARAMS: Record<Mood, MoodParams> = {
  morning: {
    skyTop: "#F6B8CE",
    skyMid: "#FAC9BC",
    skyLow: "#EDE4FD",
    sunColor: "#C5ACF9",
    sunOpacity: 1,
    sunY: 44,
    moonOpacity: 0,
    moonY: -64,
    starsOpacity: 0,
    birdsOpacity: 0.7,
    cloudColor: "#F4EFFF",
    cloudOpacity: 0.85,
    mountains: "#B78CB8",
    hills: "#9E88B4",
    city: "#7E6AA8",
    cityLights: 0.15,
    roomOverlay: "#EDE4FD",
    roomOpacity: 0.2,
    deskOverlay: "#E2B595",
    deskOpacity: 0.1,
    lamp: 0.12,
    lampCone: 0.03,
    screenGlow: 0.1,
    patchColor: "#DFD0FA",
    patchOpacity: 0.34,
    shadowOpacity: 0.3,
    gradeColor: "#C5ACF9",
    gradeOpacity: 0.35,
    vignetteOpacity: 0.08,
  },
  day: {
    skyTop: "#6FB1F2",
    skyMid: "#91C9F8",
    skyLow: "#DCF0FF",
    sunColor: "#EDE4FD",
    sunOpacity: 1,
    sunY: -54,
    moonOpacity: 0,
    moonY: -76,
    starsOpacity: 0,
    birdsOpacity: 0.85,
    cloudColor: "#FFFFFF",
    cloudOpacity: 0.95,
    mountains: "#9BAADA",
    hills: "#7087B6",
    city: "#5E74A8",
    cityLights: 0,
    roomOverlay: "#E5D8FB",
    roomOpacity: 0.08,
    deskOverlay: "#9D87DB",
    deskOpacity: 0.05,
    lamp: 0,
    lampCone: 0,
    screenGlow: 0.05,
    patchColor: "#DFD0FA",
    patchOpacity: 0.22,
    shadowOpacity: 0.2,
    gradeColor: "#BFE0FF",
    gradeOpacity: 0.22,
    vignetteOpacity: 0.04,
  },
  evening: {
    skyTop: "#7E5AA7",
    skyMid: "#F18A9C",
    skyLow: "#C5ACF9",
    sunColor: "#A87FEE",
    sunOpacity: 1,
    sunY: 80,
    moonOpacity: 0.35,
    moonY: -34,
    starsOpacity: 0.25,
    birdsOpacity: 0.45,
    cloudColor: "#DFD0FA",
    cloudOpacity: 0.75,
    mountains: "#A16C9B",
    hills: "#654B8A",
    city: "#4A3570",
    cityLights: 0.75,
    roomOverlay: "#F18B8C",
    roomOpacity: 0.26,
    deskOverlay: "#DC6F76",
    deskOpacity: 0.18,
    lamp: 0.55,
    lampCone: 0.1,
    screenGlow: 0.22,
    patchColor: "#A87FEE",
    patchOpacity: 0.3,
    shadowOpacity: 0.36,
    gradeColor: "#A87FEE",
    gradeOpacity: 0.4,
    vignetteOpacity: 0.14,
  },
  night: {
    skyTop: "#1B1846",
    skyMid: "#302C61",
    skyLow: "#4A3A7A",
    sunColor: "#A87FEE",
    sunOpacity: 0,
    sunY: 150,
    moonOpacity: 1,
    moonY: 0,
    starsOpacity: 1,
    birdsOpacity: 0,
    cloudColor: "#4A4478",
    cloudOpacity: 0.4,
    mountains: "#4A4179",
    hills: "#292952",
    city: "#1E1B42",
    cityLights: 1,
    roomOverlay: "#2A1B4D",
    roomOpacity: 0.34,
    deskOverlay: "#000036",
    deskOpacity: 0.24,
    lamp: 0.95,
    lampCone: 0.18,
    screenGlow: 0.4,
    patchColor: "#8E7BD8",
    patchOpacity: 0.08,
    shadowOpacity: 0.16,
    gradeColor: "#4A3A8E",
    gradeOpacity: 0.45,
    vignetteOpacity: 0.26,
  },
};

const STAR_FIELD: Array<{ x: number; y: number; r: number; delay: number }> = [
  { x: 362, y: 74, r: 2.2, delay: 0 }, { x: 398, y: 58, r: 1.6, delay: 0.7 },
  { x: 432, y: 86, r: 2.4, delay: 1.3 }, { x: 466, y: 62, r: 1.5, delay: 0.4 },
  { x: 492, y: 92, r: 1.8, delay: 1.9 }, { x: 548, y: 66, r: 2.2, delay: 0.9 },
  { x: 574, y: 98, r: 1.6, delay: 1.5 }, { x: 378, y: 118, r: 1.5, delay: 2.1 },
  { x: 418, y: 132, r: 1.9, delay: 0.2 }, { x: 452, y: 112, r: 1.4, delay: 1.1 },
  { x: 558, y: 140, r: 1.7, delay: 2.4 }, { x: 388, y: 156, r: 1.4, delay: 0.6 },
  { x: 530, y: 164, r: 1.5, delay: 1.7 }, { x: 570, y: 178, r: 1.3, delay: 0.3 },
];

const STAR_FIELD_EXTRA: Array<{ x: number; y: number; r: number; delay: number }> = [
  { x: 356, y: 96, r: 1.2, delay: 0.5 }, { x: 410, y: 70, r: 1.1, delay: 1.6 },
  { x: 446, y: 96, r: 1.2, delay: 2.2 }, { x: 478, y: 74, r: 1.1, delay: 0.8 },
  { x: 506, y: 122, r: 1.2, delay: 1.2 }, { x: 536, y: 88, r: 1.1, delay: 2.6 },
  { x: 582, y: 72, r: 1.2, delay: 0.1 }, { x: 368, y: 140, r: 1.1, delay: 1.4 },
  { x: 404, y: 168, r: 1.2, delay: 2.0 }, { x: 440, y: 148, r: 1.1, delay: 0.9 },
  { x: 474, y: 138, r: 1.2, delay: 1.8 }, { x: 500, y: 158, r: 1.1, delay: 0.4 },
  { x: 546, y: 118, r: 1.2, delay: 2.8 }, { x: 580, y: 156, r: 1.1, delay: 1.0 },
  { x: 424, y: 186, r: 1.1, delay: 2.3 }, { x: 518, y: 190, r: 1.2, delay: 0.6 },
];

const CITY_BUILDINGS: Array<{ x: number; w: number; h: number }> = [
  { x: 342, w: 26, h: 34 }, { x: 368, w: 20, h: 52 }, { x: 388, w: 30, h: 28 },
  { x: 418, w: 22, h: 44 }, { x: 440, w: 28, h: 32 }, { x: 468, w: 20, h: 56 },
  { x: 488, w: 30, h: 30 }, { x: 518, w: 22, h: 46 }, { x: 540, w: 28, h: 34 },
  { x: 568, w: 20, h: 42 },
];

const CITY_WINDOWS: Array<{ x: number; y: number }> = [
  { x: 350, y: 288 }, { x: 358, y: 298 }, { x: 374, y: 272 }, { x: 380, y: 286 },
  { x: 374, y: 300 }, { x: 396, y: 292 }, { x: 406, y: 300 }, { x: 426, y: 280 },
  { x: 432, y: 294 }, { x: 448, y: 290 }, { x: 458, y: 300 }, { x: 474, y: 268 },
  { x: 480, y: 282 }, { x: 474, y: 296 }, { x: 496, y: 292 }, { x: 506, y: 300 },
  { x: 526, y: 278 }, { x: 532, y: 292 }, { x: 548, y: 288 }, { x: 558, y: 298 },
  { x: 574, y: 282 }, { x: 580, y: 294 },
];

const STRING_BULBS: Array<{ x: number; y: number }> = (() => {
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = (1 - t) * (1 - t) * 316 + 2 * (1 - t) * t * 465 + t * t * 614;
    const y = (1 - t) * (1 - t) * 52 + 2 * (1 - t) * t * 118 + t * t * 52;
    pts.push({ x: Math.round(x), y: Math.round(y) });
  }
  return pts;
})();

const SHELF_BOOKS: Array<{ x: number; w: number; h: number; fill: string }> = [
  { x: 44, w: 13, h: 46, fill: "#E58AA5" }, { x: 58, w: 11, h: 54, fill: "#A87FEE" },
  { x: 70, w: 14, h: 42, fill: "#5FC9A7" }, { x: 85, w: 11, h: 50, fill: "#C5ACF9" },
  { x: 97, w: 13, h: 44, fill: "#7FB1F2" }, { x: 111, w: 11, h: 52, fill: "#874BEC" },
  { x: 123, w: 14, h: 40, fill: "#C5ACF9" },
];

const SCENE_CSS = `
.lw-anim{transition:fill var(--lw-dur,2.8s) ease,opacity var(--lw-dur,2.8s) ease,stop-color var(--lw-dur,2.8s) ease,transform var(--lw-dur,2.8s) ease}
.lw-twinkle{animation:lw-twinkle 3.4s ease-in-out infinite alternate}
@keyframes lw-twinkle{from{opacity:.2}to{opacity:1}}
.lw-cloud-a{animation:lw-drift 30s ease-in-out infinite alternate}
.lw-cloud-b{animation:lw-drift 44s ease-in-out infinite alternate-reverse}
@keyframes lw-drift{from{transform:translateX(-9px)}to{transform:translateX(11px)}}
.lw-steam{animation:lw-steam 3.6s ease-in-out infinite}
@keyframes lw-steam{0%,100%{opacity:.22;transform:translateY(0)}50%{opacity:.55;transform:translateY(-3px)}}
.lw-reduced .lw-twinkle,.lw-reduced .lw-cloud-a,.lw-reduced .lw-cloud-b,.lw-reduced .lw-steam{animation:none}
@media (prefers-reduced-motion:reduce){
.lw-anim{transition-duration:0s}
.lw-twinkle,.lw-cloud-a,.lw-cloud-b,.lw-steam{animation:none}
}`;

export interface LivingWorkspaceSceneProps {
  mood?: Mood;
  compact?: boolean;
  className?: string;
}

export const LivingWorkspaceScene: React.FC<LivingWorkspaceSceneProps> = ({
  mood: moodProp,
  compact = false,
  className,
}) => {
  const { mood: contextMood } = useMood();
  const mood = moodProp ?? contextMood;
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = MOOD_PARAMS[mood];

  const vars = {
    "--lw-dur": reduceMotion ? "0s" : "2.8s",
    "--lw-sky-top": p.skyTop,
    "--lw-sky-mid": p.skyMid,
    "--lw-sky-low": p.skyLow,
    "--lw-sun": p.sunColor,
    "--lw-cloud": p.cloudColor,
    "--lw-mountains": p.mountains,
    "--lw-hills": p.hills,
    "--lw-city": p.city,
    "--lw-room": p.roomOverlay,
    "--lw-desk": p.deskOverlay,
    "--lw-patch": p.patchColor,
    "--lw-grade": p.gradeColor,
  } as React.CSSProperties;

  const id = (name: string) => `lw-${name}-${uid}`;

  return (
    <div
      className={className}
      data-mood={mood}
      role="img"
      aria-label={`Ruang kerja personal, suasana ${MOOD_LABELS[mood].toLowerCase()}`}
    >
      <style>{SCENE_CSS}</style>
      <svg
        viewBox="0 0 640 440"
        className={`block h-auto w-full ${reduceMotion ? "lw-reduced" : ""}`}
        style={vars}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={id("wall")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B79BE0" />
            <stop offset="0.55" stopColor="#8E6BC4" />
            <stop offset="1" stopColor="#66479C" />
          </linearGradient>
          <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="lw-anim" style={{ stopColor: "var(--lw-sky-top)" }} />
            <stop offset="0.55" className="lw-anim" style={{ stopColor: "var(--lw-sky-mid)" }} />
            <stop offset="1" className="lw-anim" style={{ stopColor: "var(--lw-sky-low)" }} />
          </linearGradient>
          <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7A4E74" />
            <stop offset="1" stopColor="#4E2F57" />
          </linearGradient>
          <linearGradient id={id("desk")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C08A64" />
            <stop offset="1" stopColor="#96684A" />
          </linearGradient>
          <linearGradient id={id("screen")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#A855F7" />
            <stop offset="0.6" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#4C2A8E" />
          </linearGradient>
          <linearGradient id={id("hoodie")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#5B21B6" />
          </linearGradient>
          <linearGradient id={id("poster")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FBD9C0" />
            <stop offset="1" stopColor="#F2A7BB" />
          </linearGradient>
          <radialGradient id={id("sun-glow")}>
            <stop offset="0" stopColor="#EDE4FD" stopOpacity="0.85" />
            <stop offset="1" stopColor="#EDE4FD" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id("lamp-glow")}>
            <stop offset="0" stopColor="#DFD0FA" stopOpacity="0.9" />
            <stop offset="0.55" stopColor="#C5ACF9" stopOpacity="0.38" />
            <stop offset="1" stopColor="#A87FEE" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id("vignette")} cx="0.5" cy="0.42" r="0.85">
            <stop offset="0.55" stopColor="#160A2E" stopOpacity="0" />
            <stop offset="1" stopColor="#160A2E" stopOpacity="1" />
          </radialGradient>
          <clipPath id={id("window")}>
            <path d="M342 312 V130 Q342 46 465 46 Q588 46 588 130 V312 Z" />
          </clipPath>
        </defs>

        {/* Dinding dan lantai */}
        <rect width="640" height="440" fill={`url(#${id("wall")})`} />
        <g stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="10">
          <path d="M84 0 V356" />
          <path d="M196 0 V356" />
          <path d="M308 0 V356" />
        </g>
        <rect y="352" width="640" height="88" fill={`url(#${id("floor")})`} />
        <g stroke="#3A2257" strokeOpacity="0.35" strokeWidth="2">
          <path d="M0 378 H640" />
          <path d="M0 404 H640" />
          <path d="M120 352 L96 440" />
          <path d="M330 352 L330 440" />
          <path d="M520 352 L548 440" />
        </g>
        <rect y="348" width="640" height="6" fill="#54355E" />

        {/* Cahaya jendela jatuh ke lantai dan bayangan */}
        <polygon
          points="356,356 584,356 636,432 424,432"
          className="lw-anim"
          style={{ fill: "var(--lw-patch)" }}
          opacity={p.patchOpacity}
        />
        <ellipse cx="320" cy="424" rx="252" ry="24" fill="#2A1745" className="lw-anim" opacity={p.shadowOpacity} />
        <ellipse cx="320" cy="414" rx="238" ry="27" fill="#9A76C9" opacity="0.5" />
        <ellipse cx="320" cy="414" rx="196" ry="20" fill="none" stroke="#C5ACF9" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="10 8" />

        {/* Jendela melengkung */}
        <path d="M330 316 V128 Q330 34 465 34 Q600 34 600 128 V316 Z" fill="#3A2257" />
        <g clipPath={`url(#${id("window")})`}>
          <rect x="342" y="46" width="246" height="266" fill={`url(#${id("sky")})`} />

          <g fill="#FFFFFF" className="lw-anim" opacity={p.starsOpacity}>
            {STAR_FIELD.map((s, i) => (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r}
                className={reduceMotion ? undefined : "lw-twinkle"}
                style={{ animationDelay: `${s.delay}s` }}
              />
            ))}
          </g>
          {!compact && (
            <g fill="#EDE4FD" className="lw-anim hidden sm:block" opacity={p.starsOpacity}>
              {STAR_FIELD_EXTRA.map((s, i) => (
                <circle
                  key={i}
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  className={reduceMotion ? undefined : "lw-twinkle"}
                  style={{ animationDelay: `${s.delay}s` }}
                />
              ))}
            </g>
          )}

          <g
            className="lw-anim"
            opacity={p.moonOpacity}
            style={{ transform: `translateY(${p.moonY}px)` }}
          >
            <circle cx="512" cy="104" r="42" fill={`url(#${id("sun-glow")})`} opacity="0.55" />
            <path
              d="M528 82 A24 24 0 1 0 528 126 A19 19 0 1 1 528 82 Z"
              fill="#EDE4FD"
            />
            <circle cx="500" cy="96" r="3.4" fill="#E8D9B8" />
            <circle cx="506" cy="114" r="2.6" fill="#E8D9B8" />
          </g>

          <g
            className="lw-anim"
            opacity={p.sunOpacity}
            style={{ transform: `translateY(${p.sunY}px)` }}
          >
            <circle cx="500" cy="150" r="64" fill={`url(#${id("sun-glow")})`} />
            <circle cx="500" cy="150" r="27" className="lw-anim" style={{ fill: "var(--lw-sun)" }} />
            <circle cx="500" cy="150" r="20" fill="#F4EFFF" opacity="0.85" />
          </g>

          <g className="lw-anim" opacity={p.cloudOpacity} style={{ fill: "var(--lw-cloud)" }}>
            <g transform="translate(398 96)">
              <g className={reduceMotion ? undefined : "lw-cloud-a"}>
                <ellipse cx="0" cy="0" rx="34" ry="13" />
                <ellipse cx="22" cy="-7" rx="24" ry="12" />
                <ellipse cx="-24" cy="-5" rx="20" ry="10" />
              </g>
            </g>
            <g transform="translate(532 76)">
              <g className={reduceMotion ? undefined : "lw-cloud-b"}>
                <ellipse cx="0" cy="0" rx="28" ry="11" />
                <ellipse cx="18" cy="-6" rx="19" ry="10" />
                <ellipse cx="-18" cy="-4" rx="16" ry="8" />
              </g>
            </g>
            <g transform="translate(448 146)" opacity="0.8">
              <g className={reduceMotion ? undefined : "lw-cloud-b"}>
                <ellipse cx="0" cy="0" rx="26" ry="10" />
                <ellipse cx="16" cy="-6" rx="17" ry="9" />
              </g>
            </g>
          </g>

          <g
            fill="none"
            stroke="#4A2E6E"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="lw-anim"
            opacity={p.birdsOpacity}
          >
            <path d="M384 116 q7 -7 14 0 q7 -7 14 0" />
            <path d="M424 96 q6 -6 12 0 q6 -6 12 0" />
            <path d="M556 128 q5 -5 10 0 q5 -5 10 0" />
          </g>

          <path
            d="M342 248 L398 188 L438 222 L486 170 L528 214 L562 190 L588 216 V312 H342 Z"
            className="lw-anim"
            style={{ fill: "var(--lw-mountains)" }}
          />
          <g fill="#FFFFFF" opacity="0.4">
            <path d="M486 170 L498 184 L488 188 L480 182 L474 186 Z" />
            <path d="M398 188 L408 200 L400 203 L392 198 L387 201 Z" />
          </g>
          <path
            d="M342 280 L402 238 L458 266 L516 232 L588 268 V312 H342 Z"
            className="lw-anim"
            style={{ fill: "var(--lw-hills)" }}
          />
          <g className="lw-anim" style={{ fill: "var(--lw-city)" }}>
            {CITY_BUILDINGS.map((b, i) => (
              <rect key={i} x={b.x} y={312 - b.h} width={b.w} height={b.h} />
            ))}
          </g>
          <g fill="#C5ACF9" className="lw-anim" opacity={p.cityLights}>
            {CITY_WINDOWS.map((w, i) => (
              <rect key={i} x={w.x} y={w.y} width="4" height="5" rx="1" />
            ))}
          </g>
        </g>

        <g stroke="#4A2E6E" strokeWidth="7">
          <path d="M465 42 V312" />
          <path d="M336 182 H594" />
        </g>
        <path
          d="M342 312 V130 Q342 46 465 46 Q588 46 588 130 V312"
          fill="none"
          stroke="#5B3A8E"
          strokeWidth="4"
        />
        <rect x="320" y="308" width="290" height="13" rx="6" fill="#4A2E6E" />

        {/* Tanaman gantung dan papan catatan, mengikuti referensi ruang kerja */}
        <g aria-hidden="true">
          <rect x="596" y="0" width="44" height="10" rx="4" fill="#54355E" />
          <path d="M604 8 q-4 34 6 58 M620 8 q2 30 -6 52 M634 8 q6 26 0 46" fill="none" stroke="#3E9B6E" strokeWidth="3.2" strokeLinecap="round" />
          <g fill="#4CAF7D">
            <ellipse cx="608" cy="42" rx="7" ry="11" transform="rotate(-24 608 42)" />
            <ellipse cx="618" cy="34" rx="7" ry="11" transform="rotate(16 618 34)" />
            <ellipse cx="632" cy="44" rx="6.5" ry="10" transform="rotate(28 632 44)" />
            <ellipse cx="612" cy="64" rx="6" ry="9" transform="rotate(-14 612 64)" />
          </g>
          <rect x="238" y="30" width="76" height="62" rx="8" fill="#6D4FA3" opacity="0.85" />
          <g fill="#EDE4FD" opacity="0.8">
            {Array.from({ length: 12 }).map((_, i) => (
              <circle key={i} cx={250 + (i % 4) * 17} cy={42 + Math.floor(i / 4) * 17} r="2.2" />
            ))}
          </g>
          <rect x="252" y="44" width="34" height="26" rx="3" fill="#F4EFFF" transform="rotate(-3 269 57)" />
          <path d="M254 64 L264 52 L272 60 L278 54 L284 62 V68 H254 Z" fill="#7C4DBE" />
          <circle cx="276" cy="50" r="3.4" fill="#C5ACF9" />
        </g>

        {/* Tirai */}
        <path
          d="M330 44 Q356 40 362 78 Q356 150 366 214 Q358 252 342 262 Q330 200 330 120 Z"
          fill="#F2A7BB"
        />
        <path d="M344 52 Q352 140 350 248" fill="none" stroke="#DE7E9C" strokeWidth="4" />
        <path
          d="M600 44 Q576 40 570 78 Q576 140 568 196 Q576 230 590 238 Q600 180 600 120 Z"
          fill="#F2A7BB"
        />
        <path d="M588 52 Q582 130 584 226" fill="none" stroke="#DE7E9C" strokeWidth="4" />
        <rect x="322" y="30" width="286" height="9" rx="4.5" fill="#6D4FA3" />
        <circle cx="320" cy="34" r="8" fill="#C5ACF9" />
        <circle cx="610" cy="34" r="8" fill="#C5ACF9" />

        {/* Tanaman di ambang jendela */}
        <g>
          <path d="M372 308 L376 288 H398 L402 308 Z" fill="#874BEC" />
          <g fill="#3E9B6E">
            <ellipse cx="378" cy="278" rx="7" ry="13" transform="rotate(-24 378 278)" />
            <ellipse cx="388" cy="272" rx="7" ry="15" />
            <ellipse cx="398" cy="279" rx="7" ry="12" transform="rotate(24 398 279)" />
          </g>
        </g>

        {/* Poster dan catatan dinding */}
        <g>
          <rect x="34" y="42" width="106" height="134" rx="9" fill="#3A2257" />
          <rect x="42" y="50" width="90" height="118" rx="5" fill={`url(#${id("poster")})`} />
          <circle cx="104" cy="84" r="15" fill="#C5ACF9" />
          <path d="M42 140 L72 104 L92 126 L108 108 L132 132 V168 H42 Z" fill="#7C4DBE" />
          <path d="M42 152 L66 128 L88 146 L110 130 L132 148 V168 H42 Z" fill="#54355E" />
          <rect x="56" y="58" width="34" height="6" rx="3" fill="#FFFFFF" opacity="0.75" />
        </g>
        <g>
          <rect x="154" y="56" width="34" height="34" rx="4" fill="#DFD0FA" transform="rotate(-5 171 73)" />
          <rect x="192" y="64" width="34" height="34" rx="4" fill="#A7E8C8" transform="rotate(4 209 81)" />
          <rect x="162" y="98" width="34" height="34" rx="4" fill="#FBC4D4" transform="rotate(3 179 115)" />
          <g stroke="#8A6D3B" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round">
            <path d="M161 68 H181" />
            <path d="M161 77 H175" />
          </g>
          <g stroke="#2E7D5B" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round">
            <path d="M199 76 H219" />
            <path d="M199 85 H213" />
          </g>
        </g>

        {/* Jam dinding */}
        <g>
          <circle cx="262" cy="84" r="27" fill="#3A2257" />
          <circle cx="262" cy="84" r="22" fill="#F4EFFF" />
          <g stroke="#6D6084" strokeWidth="2.4" strokeLinecap="round">
            <path d="M262 66 V70" />
            <path d="M262 98 V102" />
            <path d="M244 84 H248" />
            <path d="M276 84 H280" />
          </g>
          <path d="M262 84 L262 71" stroke="#3A2257" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M262 84 L272 89" stroke="#874BEC" strokeWidth="3" strokeLinecap="round" />
          <circle cx="262" cy="84" r="3" fill="#3A2257" />
        </g>

        {/* Rak buku melayang */}
        <g>
          {SHELF_BOOKS.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={200 - b.h} width={b.w} height={b.h} rx="2.5" fill={b.fill} />
              <rect x={b.x + 2.5} y={200 - b.h + 6} width={b.w - 5} height="3" rx="1.5" fill="#FFFFFF" opacity="0.55" />
            </g>
          ))}
          <g>
            <path d="M146 200 L149 184 H167 L170 200 Z" fill="#7FB1F2" />
            <g fill="#3E9B6E">
              <ellipse cx="152" cy="176" rx="5.5" ry="10" transform="rotate(-22 152 176)" />
              <ellipse cx="160" cy="172" rx="5.5" ry="11" />
              <ellipse cx="167" cy="177" rx="5.5" ry="9" transform="rotate(22 167 177)" />
            </g>
          </g>
          <rect x="34" y="200" width="148" height="9" rx="4" fill="#54355E" />
          <rect x="44" y="252" width="58" height="11" rx="3" fill="#A87FEE" />
          <rect x="48" y="241" width="50" height="11" rx="3" fill="#C5ACF9" />
          <rect x="52" y="230" width="42" height="11" rx="3" fill="#5FC9A7" />
          <g>
            <rect x="118" y="224" width="44" height="39" rx="6" fill="#F2A7BB" />
            <rect x="118" y="236" width="44" height="5" fill="#DE7E9C" />
            <circle cx="140" cy="250" r="4" fill="#F4EFFF" />
          </g>
          <rect x="34" y="263" width="148" height="9" rx="4" fill="#54355E" />
        </g>

        {/* Tanaman gantung pojok kiri atas */}
        <g>
          <path d="M52 0 V26" stroke="#54355E" strokeWidth="3" />
          <path d="M36 26 H68 L62 48 H42 Z" fill="#874BEC" />
          <g fill="none" stroke="#3E9B6E" strokeWidth="3.4" strokeLinecap="round">
            <path d="M42 44 Q30 66 36 92" />
            <path d="M52 46 Q50 74 58 96" />
            <path d="M62 44 Q74 64 70 88" />
          </g>
          <g fill="#4CAF7D">
            <ellipse cx="34" cy="70" rx="6" ry="9" transform="rotate(-26 34 70)" />
            <ellipse cx="58" cy="80" rx="6" ry="9" transform="rotate(18 58 80)" />
            <ellipse cx="71" cy="66" rx="6" ry="9" transform="rotate(28 71 66)" />
            <ellipse cx="44" cy="94" rx="5.5" ry="8" transform="rotate(-14 44 94)" />
          </g>
        </g>

        {/* Kursi dan karakter */}
        <rect x="192" y="198" width="136" height="152" rx="40" fill="#54388C" />
        <rect x="206" y="212" width="108" height="124" rx="32" fill="#65479C" />
        <g>
          <path d="M196 344 Q200 252 260 244 Q320 252 324 344 Z" fill={`url(#${id("hoodie")})`} />
          <path d="M228 250 Q260 232 292 250 Q286 272 260 274 Q234 272 228 250 Z" fill="#4C2A8E" />
          <path d="M246 276 V300 M274 276 V300" stroke="#EDE4FD" strokeWidth="4" strokeLinecap="round" />
          <circle cx="246" cy="304" r="3.6" fill="#C5ACF9" />
          <circle cx="274" cy="304" r="3.6" fill="#C5ACF9" />
          <rect x="232" y="312" width="56" height="26" rx="9" fill="#4C2A8E" opacity="0.65" />
          <rect x="248" y="214" width="24" height="26" rx="8" fill="#E8A87C" />
          <circle cx="219" cy="176" r="9" fill="#F2C29B" />
          <circle cx="301" cy="176" r="9" fill="#F2C29B" />
          <circle cx="260" cy="172" r="42" fill="#F2C29B" />
          <path
            d="M218 170 Q214 122 262 120 Q306 122 302 172 Q300 146 282 140 Q292 154 288 160 Q268 138 240 144 Q222 150 218 170 Z"
            fill="#2E1B3D"
          />
          <g fill="none" stroke="#3A2257" strokeWidth="3.6" strokeLinecap="round">
            <path d="M232 178 q8 7 16 0" />
            <path d="M272 178 q8 7 16 0" />
            <path d="M250 198 q10 8 20 0" />
          </g>
          <path d="M260 184 q4 6 0 10" fill="none" stroke="#D98E63" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="234" cy="194" rx="9" ry="5.5" fill="#F49AB4" opacity="0.6" />
          <ellipse cx="286" cy="194" rx="9" ry="5.5" fill="#F49AB4" opacity="0.6" />
          <path d="M216 168 Q220 112 260 110 Q300 112 304 168" fill="none" stroke="#C5ACF9" strokeWidth="11" strokeLinecap="round" />
          <rect x="203" y="156" width="24" height="44" rx="12" fill="#A87FEE" />
          <rect x="293" y="156" width="24" height="44" rx="12" fill="#A87FEE" />
          <rect x="209" y="166" width="12" height="24" rx="6" fill="#7C4DBE" />
          <rect x="299" y="166" width="12" height="24" rx="6" fill="#7C4DBE" />
        </g>

        {/* Meja */}
        <polygon points="26,322 614,322 634,346 6,346" fill={`url(#${id("desk")})`} />
        <rect x="22" y="346" width="596" height="74" fill="#6E4460" />
        <rect x="22" y="346" width="596" height="10" fill="#59334D" />
        <g>
          <rect x="478" y="364" width="118" height="24" rx="6" fill="#7E5170" />
          <rect x="478" y="392" width="118" height="24" rx="6" fill="#7E5170" />
          <rect x="524" y="373" width="26" height="5" rx="2.5" fill="#C5ACF9" />
          <rect x="524" y="401" width="26" height="5" rx="2.5" fill="#C5ACF9" />
        </g>
        <rect x="44" y="364" width="86" height="52" rx="7" fill="#7E5170" />
        <circle cx="118" cy="390" r="4.5" fill="#C5ACF9" />

        {/* Lengan karakter di atas meja */}
        <g>
          <path d="M212 268 Q186 306 206 330 L238 330 Q228 300 238 276 Z" fill="#6D3FC4" />
          <path d="M308 268 Q336 302 330 330 L298 330 Q298 300 284 276 Z" fill="#6D3FC4" />
          <ellipse cx="228" cy="330" rx="15" ry="8" fill="#F2C29B" />
          <ellipse cx="316" cy="330" rx="15" ry="8" fill="#F2C29B" />
        </g>

        {/* Tanaman meja */}
        <g>
          <g fill="#3E9B6E">
            <ellipse cx="72" cy="272" rx="10" ry="24" transform="rotate(-26 72 272)" />
            <ellipse cx="90" cy="262" rx="11" ry="28" />
            <ellipse cx="108" cy="274" rx="10" ry="22" transform="rotate(26 108 274)" />
          </g>
          <g fill="#4CAF7D">
            <ellipse cx="82" cy="282" rx="8" ry="18" transform="rotate(-14 82 282)" />
            <ellipse cx="100" cy="284" rx="8" ry="17" transform="rotate(16 100 284)" />
          </g>
          <path d="M66 322 L72 292 H110 L116 322 Z" fill="#874BEC" />
          <rect x="68" y="292" width="46" height="8" rx="3" fill="#DE5F3A" />
        </g>

        {/* Buku catatan dan pensil */}
        <g>
          <polygon points="128,334 196,328 204,340 136,346" fill="#F4EFFF" />
          <path d="M138 338 L192 333" stroke="#C5ACF9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M142 342 L186 338" stroke="#DFD0FA" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M196 344 L224 336" stroke="#C5ACF9" strokeWidth="5" strokeLinecap="round" />
          <path d="M224 336 L230 334 L226 340 Z" fill="#3A2257" />
        </g>

        {/* Mug */}
        <g>
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            className={reduceMotion ? undefined : "lw-steam"}
          >
            <path d="M252 288 q-5 -8 0 -15 q5 -7 0 -14" />
            <path d="M266 288 q-5 -8 0 -15 q5 -7 0 -14" />
          </g>
          <rect x="240" y="292" width="38" height="32" rx="8" fill="#A87FEE" />
          <path d="M278 300 q16 2 13 12 q-3 9 -15 8" fill="none" stroke="#A87FEE" strokeWidth="6" />
          <circle cx="259" cy="308" r="7" fill="#F4EFFF" opacity="0.9" />
        </g>

        {/* Laptop menyala */}
        <g>
          <rect x="304" y="222" width="156" height="104" rx="12" fill="#241A3D" />
          <rect x="313" y="231" width="138" height="86" rx="7" fill={`url(#${id("screen")})`} />
          <circle cx="325" cy="241" r="3.4" fill="#A87FEE" />
          <circle cx="336" cy="241" r="3.4" fill="#C5ACF9" />
          <circle cx="347" cy="241" r="3.4" fill="#5FC9A7" />
          <g fill="#FFFFFF">
            <rect x="325" y="256" width="52" height="7" rx="3.5" opacity="0.9" />
            <rect x="325" y="269" width="74" height="6" rx="3" opacity="0.55" />
            <rect x="325" y="281" width="62" height="6" rx="3" opacity="0.55" />
            <rect x="325" y="293" width="44" height="6" rx="3" opacity="0.4" />
          </g>
          <rect x="408" y="254" width="34" height="34" rx="8" fill="#FFFFFF" opacity="0.18" />
          <polyline
            points="414,280 422,268 429,274 437,260"
            fill="none"
            stroke="#5FC9A7"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="408" y="296" width="34" height="13" rx="6.5" fill="#C5ACF9" />
          <polygon points="292,326 472,326 486,340 278,340" fill="#3A2A5E" />
          <polygon points="310,329 454,329 462,336 302,336" fill="#54388C" />
        </g>

        {/* Tumpukan buku */}
        <g>
          <rect x="486" y="308" width="66" height="14" rx="4" fill="#5FC9A7" transform="rotate(-2 519 315)" />
          <rect x="490" y="294" width="60" height="14" rx="4" fill="#C5ACF9" transform="rotate(1.5 520 301)" />
          <rect x="494" y="280" width="54" height="14" rx="4" fill="#E58AA5" transform="rotate(-1.5 521 287)" />
          <path d="M536 280 v20 l-5 -5 l-5 5 v-20 Z" fill="#874BEC" />
        </g>

        {/* Lampu meja */}
        <g>
          <ellipse cx="578" cy="324" rx="26" ry="7" fill="#3A2257" />
          <path d="M578 322 L566 252" stroke="#54388C" strokeWidth="9" strokeLinecap="round" />
          <path d="M566 252 L528 222" stroke="#54388C" strokeWidth="9" strokeLinecap="round" />
          <circle cx="566" cy="252" r="8" fill="#C5ACF9" />
          <path d="M494 244 Q500 204 532 202 Q562 204 566 240 Q530 256 494 244 Z" fill="#3A2A5E" />
          <path d="M494 244 Q530 256 566 240 Q562 252 530 258 Q500 254 494 244 Z" fill="#C5ACF9" />
          <ellipse cx="530" cy="248" rx="17" ry="6" fill="#DFD0FA" />
        </g>

        {/* Overlay suasana ruangan */}
        <rect
          width="640"
          height="440"
          className="lw-anim"
          style={{ fill: "var(--lw-room)" }}
          opacity={p.roomOpacity}
        />
        <rect
          y="318"
          width="640"
          height="122"
          className="lw-anim"
          style={{ fill: "var(--lw-desk)" }}
          opacity={p.deskOpacity}
        />

        {/* Cahaya lampu, layar, dan lampu hias */}
        <polygon
          points="508,252 452,340 596,340"
          fill="#C5ACF9"
          className="lw-anim"
          opacity={p.lampCone}
        />
        <ellipse cx="522" cy="262" rx="128" ry="104" fill={`url(#${id("lamp-glow")})`} className="lw-anim" opacity={p.lamp} />
        <circle cx="516" cy="246" r="9" fill="#DFD0FA" className="lw-anim" opacity={0.25 + p.lamp * 0.75} />
        <rect x="304" y="222" width="156" height="104" rx="12" fill="#C5ACF9" className="lw-anim" opacity={p.screenGlow * 0.35} />
        <ellipse cx="382" cy="282" rx="110" ry="76" fill={`url(#${id("lamp-glow")})`} className="lw-anim" opacity={p.screenGlow * 0.5} />

        <path d="M316 52 Q465 118 614 52" fill="none" stroke="#3A2257" strokeWidth="2.6" strokeOpacity="0.7" />
        <g className="lw-anim" opacity={p.lamp}>
          {STRING_BULBS.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y + 7} r="11" fill="#C5ACF9" opacity="0.35" />
          ))}
        </g>
        <g>
          {STRING_BULBS.map((b, i) => (
            <g key={i}>
              <path d={`M${b.x} ${b.y} v5`} stroke="#3A2257" strokeWidth="2.4" />
              <circle cx={b.x} cy={b.y + 9} r="4.6" fill="#DFD0FA" />
            </g>
          ))}
        </g>

        {/* Grading warna dan vignette */}
        <rect
          width="640"
          height="440"
          className="lw-anim"
          style={{ fill: "var(--lw-grade)", mixBlendMode: "soft-light" }}
          opacity={p.gradeOpacity}
        />
        <rect width="640" height="440" fill={`url(#${id("vignette")})`} className="lw-anim" opacity={p.vignetteOpacity} />
      </svg>
    </div>
  );
};

const MODE_OPTIONS: Array<{ mode: MoodMode; label: string; icon: React.ElementType }> = [
  { mode: "auto", label: "Auto", icon: Sparkles },
  { mode: "morning", label: "Pagi", icon: Sunrise },
  { mode: "day", label: "Siang", icon: Sun },
  { mode: "evening", label: "Sore", icon: Sunset },
  { mode: "night", label: "Malam", icon: MoonStar },
];

export interface MoodControlProps {
  variant?: "dark" | "light";
  className?: string;
}

export const MoodControl: React.FC<MoodControlProps> = ({ variant = "dark", className }) => {
  const { mode, setMode } = useMood();
  const dark = variant === "dark";

  return (
    <div
      role="group"
      aria-label="Suasana ruang kerja"
      className={`grid grid-cols-5 gap-1 rounded-2xl border p-1 ${
        dark ? "border-white/10 bg-white/[0.07]" : "border-lavender-200 bg-lavender-50"
      } ${className ?? ""}`}
    >
      {MODE_OPTIONS.map((opt) => {
        const active = mode === opt.mode;
        return (
          <button
            key={opt.mode}
            type="button"
            aria-pressed={active}
            title={opt.mode === "auto" ? "Otomatis mengikuti jam" : opt.label}
            onClick={() => setMode(opt.mode)}
            className={`flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 text-[9.5px] font-bold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 ${
              dark ? "focus-visible:ring-lavender-300" : "focus-visible:ring-brand"
            } ${
              active
                ? "bg-gradient-to-br from-brand to-[#A855F7] text-white shadow-pop"
                : dark
                  ? "text-lavender-200/70 hover:bg-white/[0.08] hover:text-white"
                  : "text-ink-muted hover:bg-white hover:text-ink"
            }`}
          >
            <opt.icon className="h-4 w-4 shrink-0" strokeWidth={2.1} aria-hidden />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

export interface LivingWorkspaceCardProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export const LivingWorkspaceCard: React.FC<LivingWorkspaceCardProps> = ({
  variant = "dark",
  compact = false,
  className,
}) => {
  const { mode, mood } = useMood();
  const dark = variant === "dark";

  return (
    <section
      data-mood={mood}
      data-mood-mode={mode}
      aria-label="Ruang kerja personal"
      className={`overflow-hidden rounded-3xl border ${
        dark
          ? "border-white/10 bg-white/[0.06] shadow-pop"
          : "border-lavender-100 bg-white shadow-card"
      } ${className ?? ""}`}
    >
      <LivingWorkspaceScene compact={compact} className={compact ? "[&_svg]:aspect-[16/11]" : "[&_svg]:aspect-[4/3.4] [&_svg]:scale-[1.06]"} />
      <div className="px-3 pb-3 pt-2.5">
        <div className="mb-2 flex items-center gap-2">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              mood === "night"
                ? "bg-lavender-300"
                : mood === "evening"
                  ? "bg-coral"
                  : "bg-lavender-300"
            }`}
            aria-hidden
          />
          <p
            className={`min-w-0 truncate text-[12.5px] font-bold leading-tight ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            {MOOD_TAGLINES[mood]}
          </p>
          {mode === "auto" && (
            <span
              className={`ml-auto shrink-0 text-[10px] font-semibold ${
                dark ? "text-lavender-300" : "text-ink-muted"
              }`}
            >
              Otomatis
            </span>
          )}
        </div>
        <MoodControl variant={variant} />
      </div>
    </section>
  );
};
