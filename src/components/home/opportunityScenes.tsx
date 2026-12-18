import React, { useId } from "react";

export interface CategoryTheme {
  accent: string;
  glow: string;
  cta: string;
}

const THEMES: Record<string, CategoryTheme> = {
  "Mainstream Indo": {
    accent: "#C5ACF9",
    glow: "rgba(135,75,236,0.45)",
    cta: "linear-gradient(135deg,#A87FEE,#874BEC)",
  },
  "Corporate Jatim & ATS": {
    accent: "#DFD0FA",
    glow: "rgba(249,115,79,0.38)",
    cta: "linear-gradient(135deg,#C5ACF9,#874BEC)",
  },
  "Freelance Lokal": {
    accent: "#FFC4A3",
    glow: "rgba(255,146,124,0.42)",
    cta: "linear-gradient(135deg,#A87FEE,#6D28D9)",
  },
  "Freelance Global": {
    accent: "#8FE3C6",
    glow: "rgba(21,154,115,0.40)",
    cta: "linear-gradient(135deg,#5FC9A7,#159A73)",
  },
  "AI & Remote Tech": {
    accent: "#C5ACF9",
    glow: "rgba(135,75,236,0.52)",
    cta: "linear-gradient(135deg,#A87FEE,#6D28D9)",
  },
  Web3: {
    accent: "#F0ABFC",
    glow: "rgba(192,38,211,0.42)",
    cta: "linear-gradient(135deg,#E879F9,#A21CAF)",
  },
  "Underground & Komunitas": {
    accent: "#DFD0FA",
    glow: "rgba(255,146,124,0.40)",
    cta: "linear-gradient(135deg,#A87FEE,#874BEC)",
  },
};

const FALLBACK_THEME: CategoryTheme = {
  accent: "#DFD0FA",
  glow: "rgba(135,75,236,0.42)",
  cta: "linear-gradient(135deg,#A87FEE,#874BEC)",
};

export function getCategoryTheme(category: string): CategoryTheme {
  return THEMES[category] ?? FALLBACK_THEME;
}

const STARS: Array<[number, number, number]> = [
  [28, 52, 2.2], [64, 118, 1.6], [96, 38, 1.8], [138, 86, 1.4], [172, 44, 2],
  [214, 104, 1.5], [248, 36, 2.1], [288, 78, 1.4], [326, 44, 1.9], [366, 96, 1.6],
  [44, 176, 1.3], [352, 164, 1.4], [118, 150, 1.2], [300, 140, 1.2],
];

function Stars({ color = "#FFFFFF", opacity = 0.75 }: { color?: string; opacity?: number }) {
  return (
    <g fill={color} opacity={opacity}>
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={0.45 + ((i * 37) % 55) / 100} />
      ))}
    </g>
  );
}

function Windows({
  x, y, cols, rows, dx = 17, dy = 21, w = 8, h = 11, color = "#FFD9A0", seed = 3,
}: {
  x: number; y: number; cols: number; rows: number; dx?: number; dy?: number;
  w?: number; h?: number; color?: string; seed?: number;
}) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r * 11 + c * 7 + seed * 5) % 9;
      if (lit < 4) continue;
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * dx}
          y={y + r * dy}
          width={w}
          height={h}
          rx={1.6}
          fill={lit === 8 ? "#BFEFFF" : color}
          opacity={0.35 + ((lit * 13) % 60) / 100}
        />,
      );
    }
  }
  return <g>{cells}</g>;
}

function Clouds({ color, opacity = 0.5 }: { color: string; opacity?: number }) {
  return (
    <g fill={color} opacity={opacity}>
      <ellipse cx={72} cy={128} rx={58} ry={15} />
      <ellipse cx={112} cy={116} rx={40} ry={13} />
      <ellipse cx={332} cy={92} rx={64} ry={14} />
      <ellipse cx={298} cy={80} rx={38} ry={11} />
      <ellipse cx={210} cy={168} rx={74} ry={12} opacity={0.55} />
    </g>
  );
}

function Birds({ color = "#2A1747" }: { color?: string }) {
  return (
    <g stroke={color} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.65}>
      <path d="M84 92 q7 -7 14 0 q7 -7 14 0" />
      <path d="M126 116 q5 -5 11 0 q5 -5 11 0" />
      <path d="M282 132 q6 -6 12 0 q6 -6 12 0" />
    </g>
  );
}

function MainstreamScene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <circle cx={296} cy={128} r={86} fill={`url(#${p}-glow)`} />
      <circle cx={296} cy={128} r={42} fill="#FFE3C2" />
      <circle cx={296} cy={128} r={42} fill="none" stroke="#C5ACF9" strokeWidth={2} opacity={0.7} />
      <Stars opacity={0.5} />
      <Clouds color="#E9D9FF" opacity={0.42} />
      <Birds />
      <g fill="#5B3A8E" opacity={0.72}>
        <rect x={-10} y={238} width={58} height={282} rx={4} />
        <rect x={56} y={196} width={46} height={324} rx={4} />
        <rect x={112} y={252} width={66} height={268} rx={4} />
        <rect x={300} y={214} width={52} height={306} rx={4} />
        <rect x={358} y={262} width={54} height={258} rx={4} />
        <path d="M196 520 L206 300 L214 238 L222 300 L232 520 Z" />
        <rect x={211} y={206} width={6} height={36} rx={3} />
      </g>
      <Windows x={66} y={218} cols={2} rows={9} seed={2} />
      <Windows x={312} y={236} cols={2} rows={8} seed={6} />
      <g fill="#3A2257">
        <rect x={18} y={312} width={84} height={208} rx={6} />
        <rect x={118} y={348} width={70} height={172} rx={6} />
        <rect x={238} y={322} width={92} height={198} rx={6} />
        <rect x={342} y={368} width={66} height={152} rx={6} />
      </g>
      <Windows x={34} y={332} cols={4} rows={6} seed={4} />
      <Windows x={132} y={366} cols={3} rows={5} seed={8} />
      <Windows x={256} y={342} cols={4} rows={6} seed={1} />
      <Windows x={356} y={386} cols={3} rows={4} seed={5} />
      <path d="M0 452 Q200 424 400 452" stroke="#C5ACF9" strokeWidth={3} fill="none" opacity={0.85} />
      <path d="M0 466 Q200 438 400 466" stroke="#C5ACF9" strokeWidth={2} fill="none" opacity={0.6} />
      <g>
        <rect x={150} y={420} width={104} height={26} rx={13} fill="#F4EFFF" />
        <rect x={160} y={427} width={84} height={9} rx={4.5} fill="#874BEC" opacity={0.85} />
        <circle cx={172} cy={449} r={5} fill="#1D0F33" />
        <circle cx={232} cy={449} r={5} fill="#1D0F33" />
      </g>
      <path d="M0 520 L0 486 Q120 462 220 484 T400 478 L400 520 Z" fill="#1D0F33" />
      <g fill="#120826">
        <rect x={30} y={470} width={70} height={50} rx={4} />
        <rect x={306} y={464} width={84} height={56} rx={4} />
      </g>
      <Windows x={44} y={482} cols={3} rows={1} dy={16} seed={7} />
      <Windows x={322} y={478} cols={4} rows={1} dy={16} seed={3} />
    </>
  );
}

function CorporateScene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <circle cx={96} cy={112} r={92} fill={`url(#${p}-glow)`} />
      <circle cx={96} cy={112} r={38} fill="#FFF1D6" />
      <Clouds color="#FFFFFF" opacity={0.55} />
      <Birds color="#4A2E6E" />
      <path d="M-20 330 L110 196 L168 252 L238 168 L330 268 L420 210 L420 520 L-20 520 Z" fill="#7C5CB8" opacity={0.55} />
      <path d="M238 168 L268 202 L246 196 L228 210 L214 194 Z" fill="#F4EFFF" opacity={0.85} />
      <path d="M110 196 L134 222 L116 216 L100 228 L90 214 Z" fill="#F4EFFF" opacity={0.7} />
      <g>
        <path d="M52 520 L66 250 L142 228 L142 520 Z" fill="#4A2E6E" />
        <path d="M142 228 L178 252 L178 520 L142 520 Z" fill="#3A2257" />
        <path d="M66 250 L142 228 L178 252 L104 274 Z" fill="#C5ACF9" opacity={0.8} />
      </g>
      <Windows x={80} y={292} cols={3} rows={8} dx={19} dy={24} color="#FFE3C2" seed={5} />
      <g>
        <path d="M216 520 L216 196 L316 172 L316 520 Z" fill="#5B3A8E" />
        <path d="M316 172 L354 200 L354 520 L316 520 Z" fill="#432A6B" />
        <path d="M216 196 L316 172 L354 200 L254 224 Z" fill="#EDE4FD" opacity={0.9} />
        <rect x={258} y={140} width={7} height={40} rx={3.5} fill="#3A2257" />
        <circle cx={261.5} cy={136} r={6} fill="#A87FEE" />
      </g>
      <Windows x={232} y={222} cols={4} rows={10} dx={19} dy={25} color="#DFF6FF" seed={2} />
      <g stroke="#C5ACF9" strokeWidth={1.4} opacity={0.35}>
        <path d="M216 300 H316 M216 380 H316 M216 460 H316" />
      </g>
      <path d="M0 520 L0 478 Q140 452 260 474 T400 466 L400 520 Z" fill="#241239" />
      <path d="M150 520 L196 478 L226 478 L292 520 Z" fill="#170B2B" />
      <path d="M212 520 L214 482" stroke="#DFD0FA" strokeWidth={3} strokeDasharray="10 9" opacity={0.8} />
      <g fill="#159A73">
        <circle cx={44} cy={466} r={20} /><circle cx={70} cy={474} r={15} />
        <circle cx={366} cy={458} r={22} /><circle cx={338} cy={470} r={14} />
      </g>
      <g fill="#0E6B50">
        <rect x={41} y={478} width={6} height={22} rx={3} />
        <rect x={363} y={472} width={6} height={24} rx={3} />
      </g>
      <g fill="#FFD9A0">
        <circle cx={118} cy={484} r={3.4} /><circle cx={318} cy={480} r={3.4} />
      </g>
    </>
  );
}

function FreelanceLokalScene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <path d="M92 64 Q200 -6 308 64 L308 330 L92 330 Z" fill="#FFE9D2" opacity={0.92} />
      <path d="M92 64 Q200 -6 308 64 L308 330 L92 330 Z" fill={`url(#${p}-glow)`} />
      <circle cx={252} cy={118} r={30} fill="#C5ACF9" />
      <path d="M92 268 L162 196 L214 240 L262 188 L308 232 L308 330 L92 330 Z" fill="#A87FEE" opacity={0.55} />
      <path d="M92 300 L176 240 L240 282 L308 246 L308 330 L92 330 Z" fill="#6D28D9" opacity={0.5} />
      <path d="M200 22 V330 M92 196 H308" stroke="#FFF7EC" strokeWidth={7} opacity={0.85} />
      <path d="M92 64 Q200 -6 308 64 L308 330 L92 330 Z" fill="none" stroke="#FFF7EC" strokeWidth={8} opacity={0.9} />
      <g>
        <rect x={22} y={128} width={58} height={8} rx={4} fill="#3A2257" />
        <rect x={30} y={98} width={10} height={30} rx={2} fill="#A87FEE" />
        <rect x={43} y={92} width={10} height={36} rx={2} fill="#5FC9A7" />
        <rect x={56} y={102} width={10} height={26} rx={2} fill="#C5ACF9" />
        <rect x={322} y={150} width={58} height={8} rx={4} fill="#3A2257" />
        <path d="M344 150 q-16 -26 -30 -30 q20 -6 30 12 q4 -20 22 -26 q-2 22 -14 32 q14 -8 26 -4 q-14 12 -34 16Z" fill="#159A73" />
        <path d="M332 150 h28 l-5 24 h-18Z" fill="#874BEC" />
      </g>
      <circle cx={330} cy={300} r={64} fill={`url(#${p}-glow)`} />
      <g>
        <path d="M330 238 L306 292 H354 Z" fill="#DFD0FA" />
        <rect x={326} y={292} width={8} height={58} rx={4} fill="#3A2257" />
        <ellipse cx={330} cy={356} rx={26} ry={7} fill="#3A2257" />
        <circle cx={330} cy={282} r={9} fill="#EDE4FD" />
      </g>
      <rect x={34} y={368} width={332} height={18} rx={8} fill="#4A2E6E" />
      <rect x={58} y={386} width={14} height={92} rx={6} fill="#3A2257" />
      <rect x={328} y={386} width={14} height={92} rx={6} fill="#3A2257" />
      <g>
        <rect x={126} y={272} width={148} height={98} rx={12} fill="#241239" />
        <rect x={136} y={282} width={128} height={78} rx={8} fill="#2E1A52" />
        <path d="M146 342 L182 312 L208 330 L238 296 L256 310" stroke="#5FC9A7" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={238} cy={296} r={6} fill="#A87FEE" />
        <rect x={146} y={292} width={52} height={8} rx={4} fill="#C5ACF9" opacity={0.85} />
        <rect x={146} y={306} width={34} height={7} rx={3.5} fill="#8FE3C6" opacity={0.7} />
        <path d="M112 370 h176 l14 16 H98Z" fill="#5B3A8E" />
        <rect x={178} y={376} width={44} height={6} rx={3} fill="#C5ACF9" opacity={0.7} />
      </g>
      <g>
        <path d="M66 330 h34 v30 a10 10 0 0 1 -10 10 h-14 a10 10 0 0 1 -10 -10Z" fill="#A87FEE" />
        <path d="M100 338 q20 4 0 22" stroke="#A87FEE" strokeWidth={6} fill="none" />
        <path d="M76 318 q6 -10 0 -20 M90 318 q6 -10 0 -20" stroke="#FFF7EC" strokeWidth={3.4} strokeLinecap="round" fill="none" opacity={0.85} />
      </g>
      <g fill="#159A73">
        <path d="M44 368 q-24 -34 -44 -40 q26 -8 42 16 q2 -28 24 -40 q4 30 -10 48 q18 -14 34 -10 q-16 18 -46 26Z" />
      </g>
      <path d="M0 520 L0 486 Q200 458 400 486 L400 520 Z" fill="#1D0F33" />
      <ellipse cx={200} cy={500} rx={150} ry={17} fill="#874BEC" opacity={0.35} />
    </>
  );
}

function FreelanceGlobalScene({ p }: { p: string }) {
  const nodes: Array<[number, number]> = [[118, 196], [196, 142], [282, 182], [306, 272], [214, 318], [124, 286]];
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <Stars />
      <circle cx={200} cy={238} r={158} fill={`url(#${p}-glow)`} />
      <ellipse cx={200} cy={238} rx={184} ry={62} fill="none" stroke="#8FE3C6" strokeWidth={2.4} opacity={0.65} transform="rotate(-18 200 238)" />
      <ellipse cx={200} cy={238} rx={168} ry={150} fill="none" stroke="#C5ACF9" strokeWidth={1.6} strokeDasharray="4 9" opacity={0.55} transform="rotate(14 200 238)" />
      <circle cx={200} cy={238} r={118} fill={`url(#${p}-orb)`} />
      <g stroke="#DFF6FF" strokeWidth={1.6} fill="none" opacity={0.4}>
        <ellipse cx={200} cy={238} rx={118} ry={42} />
        <ellipse cx={200} cy={238} rx={118} ry={82} />
        <ellipse cx={200} cy={238} rx={44} ry={118} />
        <ellipse cx={200} cy={238} rx={84} ry={118} />
        <path d="M82 238 H318" />
      </g>
      <g fill="#5FC9A7" opacity={0.92}>
        <path d="M118 188 q34 -30 66 -12 q-6 26 -38 30 q-30 16 -44 -2 q2 -12 16 -16Z" />
        <path d="M168 258 q26 -8 38 12 q-4 34 -24 52 q-20 -20 -14 -64Z" />
        <path d="M232 176 q40 -18 62 8 q-12 24 -44 22 q-28 -4 -18 -30Z" />
        <path d="M248 248 q30 -6 42 14 q-10 22 -36 20 q-20 -12 -6 -34Z" />
      </g>
      <circle cx={200} cy={238} r={118} fill="none" stroke="#BFEFFF" strokeWidth={2.4} opacity={0.8} />
      <path d="M96 150 Q200 84 322 138" stroke="#DFD0FA" strokeWidth={2.6} strokeDasharray="2 9" strokeLinecap="round" fill="none" />
      <g transform="translate(322 138) rotate(24)">
        <path d="M0 0 L30 9 L8 13 L4 26 L-3 14 L-18 16 L-8 6 Z" fill="#FFF7EC" />
      </g>
      <g stroke="#DFD0FA" strokeWidth={1.8} opacity={0.8}>
        {nodes.map(([x, y], i) => {
          const [nx, ny] = nodes[(i + 1) % nodes.length];
          return <line key={i} x1={x} y1={y} x2={nx} y2={ny} strokeDasharray="3 6" />;
        })}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={13} fill="#A87FEE" opacity={0.28} />
          <path d={`M${x} ${y + 14} q-11 -12 -11 -21 a11 11 0 1 1 22 0 q0 9 -11 21Z`} fill={i % 2 ? "#5FC9A7" : "#A87FEE"} />
          <circle cx={x} cy={y - 7} r={4.4} fill="#FFF7EC" />
        </g>
      ))}
      <Clouds color="#EDE4FD" opacity={0.34} />
      <path d="M0 520 L0 452 Q90 412 190 446 T400 438 L400 520 Z" fill="#122B33" opacity={0.92} />
      <path d="M0 520 L0 486 Q140 452 260 480 T400 476 L400 520 Z" fill="#0B1D2B" />
      <g fill="#8FE3C6" opacity={0.8}>
        <circle cx={70} cy={478} r={3} /><circle cx={150} cy={492} r={2.6} />
        <circle cx={286} cy={484} r={3} /><circle cx={348} cy={470} r={2.4} />
      </g>
    </>
  );
}

function AiScene({ p }: { p: string }) {
  const pts: Array<[number, number, number]> = [
    [70, 130, 7], [138, 84, 9], [222, 108, 7], [316, 76, 10], [352, 164, 7],
    [88, 238, 9], [150, 196, 6], [262, 200, 6], [330, 262, 9], [104, 338, 7],
    [292, 352, 8], [200, 396, 7],
  ];
  const links: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 7], [4, 8], [5, 6],
    [7, 8], [5, 9], [8, 10], [9, 11], [10, 11], [6, 7],
  ];
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <Stars opacity={0.6} />
      <circle cx={200} cy={252} r={170} fill={`url(#${p}-glow)`} />
      <g stroke="#A87FEE" strokeWidth={1.7} opacity={0.62}>
        {links.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />
        ))}
        {pts.map(([x, y], i) => (
          <line key={`c${i}`} x1={x} y1={y} x2={200} y2={252} opacity={0.45} />
        ))}
      </g>
      <g fill="none" stroke="#5FC9A7" strokeWidth={2.2} opacity={0.75}>
        <path d="M36 420 H120 V452 H196" />
        <path d="M364 420 H286 V452 H214" />
        <path d="M36 64 H96 V96" />
        <path d="M364 330 H322 V366" />
      </g>
      <g fill="#5FC9A7">
        <circle cx={36} cy={420} r={4.4} /><circle cx={364} cy={420} r={4.4} />
        <circle cx={36} cy={64} r={4.4} /><circle cx={364} cy={330} r={4.4} />
      </g>
      <circle cx={200} cy={252} r={88} fill="none" stroke="#C5ACF9" strokeWidth={1.6} strokeDasharray="5 10" opacity={0.8} />
      <circle cx={200} cy={252} r={68} fill="none" stroke="#A87FEE" strokeWidth={2} opacity={0.65} />
      <circle cx={200} cy={252} r={50} fill={`url(#${p}-orb)`} />
      <path d="M176 252 q12 -30 24 0 q12 30 24 0" stroke="#FFF7EC" strokeWidth={5} strokeLinecap="round" fill="none" />
      <circle cx={200} cy={252} r={50} fill="none" stroke="#EDE4FD" strokeWidth={2.2} opacity={0.9} />
      {pts.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r + 8} fill={i % 3 === 0 ? "#A87FEE" : "#874BEC"} opacity={0.24} />
          <circle cx={x} cy={y} r={r} fill={i % 3 === 0 ? "#C5ACF9" : i % 3 === 1 ? "#C5ACF9" : "#8FE3C6"} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.32} fill="#FFFFFF" opacity={0.9} />
        </g>
      ))}
      <g opacity={0.92}>
        <rect x={34} y={272} width={86} height={58} rx={12} fill="#FFFFFF" opacity={0.12} />
        <rect x={34} y={272} width={86} height={58} rx={12} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} />
        <rect x={48} y={288} width={42} height={7} rx={3.5} fill="#C5ACF9" />
        <rect x={48} y={304} width={58} height={7} rx={3.5} fill="#8FE3C6" opacity={0.85} />
        <rect x={282} y={118} width={86} height={58} rx={12} fill="#FFFFFF" opacity={0.12} />
        <rect x={282} y={118} width={86} height={58} rx={12} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} />
        <path d="M296 156 l14 -16 l12 10 l20 -22" stroke="#C5ACF9" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <path d="M0 520 L0 478 Q200 442 400 478 L400 520 Z" fill="#120826" />
      <g stroke="#874BEC" strokeWidth={1.6} opacity={0.55}>
        <path d="M0 496 H400 M60 520 L110 478 M180 520 L200 470 M320 520 L282 478" />
      </g>
    </>
  );
}

function Cube({ x, y, s, top, left, right }: { x: number; y: number; s: number; top: string; left: string; right: string }) {
  return (
    <g>
      <path d={`M${x} ${y - s} L${x + s * 0.86} ${y - s * 0.5} L${x} ${y} L${x - s * 0.86} ${y - s * 0.5} Z`} fill={top} />
      <path d={`M${x - s * 0.86} ${y - s * 0.5} L${x} ${y} L${x} ${y + s} L${x - s * 0.86} ${y + s * 0.5} Z`} fill={left} />
      <path d={`M${x + s * 0.86} ${y - s * 0.5} L${x} ${y} L${x} ${y + s} L${x + s * 0.86} ${y + s * 0.5} Z`} fill={right} />
    </g>
  );
}

function Web3Scene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <Stars />
      <circle cx={200} cy={230} r={176} fill={`url(#${p}-glow)`} />
      <g fill="none" stroke="#F0ABFC" strokeWidth={1.6} opacity={0.4}>
        <path d="M62 84 l26 -15 l26 15 v30 l-26 15 l-26 -15Z" />
        <path d="M306 64 l22 -13 l22 13 v26 l-22 13 l-22 -13Z" />
        <path d="M330 300 l20 -12 l20 12 v24 l-20 12 l-20 -12Z" />
        <path d="M34 286 l18 -10 l18 10 v21 l-18 10 l-18 -10Z" />
      </g>
      <path d="M96 330 L200 262 L304 330" stroke="#F0ABFC" strokeWidth={3} strokeDasharray="3 10" strokeLinecap="round" fill="none" opacity={0.9} />
      <path d="M96 330 L200 398 L304 330" stroke="#8FE3C6" strokeWidth={3} strokeDasharray="3 10" strokeLinecap="round" fill="none" opacity={0.8} />
      <Cube x={96} y={330} s={52} top="#F5D0FE" left="#A21CAF" right="#701A75" />
      <Cube x={304} y={330} s={52} top="#CFFAFE" left="#0E7490" right="#155E75" />
      <Cube x={200} y={238} s={76} top="#EDE4FD" left="#874BEC" right="#4A2E6E" />
      <path d="M200 196 L226 238 L200 254 L174 238 Z" fill="#DFD0FA" />
      <path d="M200 262 L220 244 L200 306 L180 244 Z" fill="#A87FEE" opacity={0.92} />
      <g>
        <circle cx={84} cy={196} r={26} fill="#F59E0B" />
        <circle cx={84} cy={196} r={19} fill="none" stroke="#FDE68A" strokeWidth={3} />
        <path d="M84 182 L94 196 L84 202 L74 196 Z M84 206 L92 200 L84 216 L76 200Z" fill="#FFFBEB" />
        <circle cx={326} cy={206} r={20} fill="#E879F9" />
        <circle cx={326} cy={206} r={14} fill="none" stroke="#FAE8FF" strokeWidth={2.6} />
        <circle cx={326} cy={206} r={5} fill="#FAE8FF" />
        <circle cx={286} cy={128} r={13} fill="#5FC9A7" />
        <circle cx={286} cy={128} r={8} fill="none" stroke="#ECFDF5" strokeWidth={2.2} />
      </g>
      <path d="M0 520 L0 448 L400 448 L400 520 Z" fill="#170B2B" opacity={0.92} />
      <g stroke="#C026D3" strokeWidth={1.6} opacity={0.5}>
        <path d="M0 472 H400 M0 498 H400" />
        <path d="M40 520 L120 448 M140 520 L180 448 M260 520 L224 448 M362 520 L286 448" />
      </g>
      <ellipse cx={200} cy={452} rx={150} ry={14} fill="#E879F9" opacity={0.22} />
    </>
  );
}

function Person({ x, y, s, body, skin, hair }: { x: number; y: number; s: number; body: string; skin: string; hair: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 96 q0 -52 26 -52 q26 0 26 52Z" fill={body} />
      <circle cx={0} cy={18} r={24} fill={skin} />
      <path d="M-24 14 a24 24 0 0 1 48 0 l0 -6 a24 18 0 0 0 -48 0Z" fill={hair} />
      <circle cx={-8} cy={20} r={2.6} fill="#291747" />
      <circle cx={8} cy={20} r={2.6} fill="#291747" />
      <path d="M-7 30 q7 6 14 0" stroke="#291747" strokeWidth={2.6} strokeLinecap="round" fill="none" />
    </g>
  );
}

function CommunityScene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <circle cx={200} cy={150} r={128} fill={`url(#${p}-glow)`} />
      <circle cx={200} cy={150} r={54} fill="#FFE3C2" opacity={0.95} />
      <Stars opacity={0.45} />
      <Clouds color="#FFE9D2" opacity={0.5} />
      <path d="M0 330 Q110 272 220 318 T400 306 L400 520 L0 520Z" fill="#5B3A8E" opacity={0.72} />
      <path d="M0 386 Q140 332 260 372 T400 366 L400 520 L0 520Z" fill="#3A2257" />
      <g stroke="#DFD0FA" strokeWidth={2.2} fill="none" opacity={0.9}>
        <path d="M-6 120 Q100 176 200 132 Q300 92 406 140" />
        <path d="M-6 196 Q110 244 210 208 Q310 174 406 214" opacity={0.65} />
      </g>
      <g>
        {[[44, 142], [104, 156], [164, 142], [226, 122], [288, 112], [350, 128]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={11} fill={i % 2 ? "#A87FEE" : "#FFD9A0"} opacity={0.3} />
            <circle cx={x} cy={y} r={5} fill={i % 2 ? "#C5ACF9" : "#FFE9C4"} />
          </g>
        ))}
      </g>
      <g>
        <rect x={36} y={206} width={96} height={58} rx={18} fill="#FFF7EC" />
        <path d="M66 264 l-4 22 l30 -22Z" fill="#FFF7EC" />
        <circle cx={62} cy={235} r={7} fill="#874BEC" />
        <circle cx={84} cy={235} r={7} fill="#A87FEE" />
        <circle cx={106} cy={235} r={7} fill="#5FC9A7" />
        <rect x={268} y={188} width={100} height={62} rx={18} fill="#EDE4FD" />
        <path d="M330 250 l6 24 l-34 -24Z" fill="#EDE4FD" />
        <path d="M318 202 q14 10 0 20 q-14 10 0 20" stroke="#874BEC" strokeWidth={5} strokeLinecap="round" fill="none" transform="rotate(90 318 222)" />
        <circle cx={292} cy={219} r={6} fill="#874BEC" />
        <circle cx={344} cy={219} r={6} fill="#159A73" />
      </g>
      <Person x={92} y={322} s={1.02} body="#A87FEE" skin="#F2C49B" hair="#291747" />
      <Person x={200} y={300} s={1.22} body="#874BEC" skin="#C98A5E" hair="#170B2B" />
      <Person x={308} y={322} s={1.02} body="#159A73" skin="#F7D3B0" hair="#5B3A1E" />
      <g stroke="#FFF7EC" strokeWidth={7} strokeLinecap="round" opacity={0.95}>
        <path d="M118 368 q34 -22 52 -8" fill="none" />
        <path d="M282 368 q-34 -22 -52 -8" fill="none" />
      </g>
      <path d="M0 520 L0 474 Q200 446 400 474 L400 520Z" fill="#1D0F33" />
      <g fill="#FFD9A0" opacity={0.85}>
        <circle cx={58} cy={492} r={3} /><circle cx={142} cy={502} r={2.6} />
        <circle cx={262} cy={500} r={3} /><circle cx={342} cy={490} r={2.6} />
      </g>
    </>
  );
}

function CreativeScene({ p }: { p: string }) {
  return (
    <>
      <rect width={400} height={520} fill={`url(#${p}-sky)`} />
      <path d="M200 18 L84 380 L316 380Z" fill="#FFE9C4" opacity={0.24} />
      <circle cx={200} cy={54} r={58} fill={`url(#${p}-glow)`} />
      <circle cx={200} cy={54} r={17} fill="#EDE4FD" />
      <Stars opacity={0.4} />
      <g>
        <rect x={108} y={128} width={184} height={224} rx={14} fill="#FFF7EC" />
        <rect x={122} y={142} width={156} height={196} rx={10} fill="#EDE4FD" />
        <circle cx={238} cy={196} r={30} fill="#C5ACF9" />
        <path d="M122 338 L182 248 L222 300 L252 262 L278 292 L278 338Z" fill="#6D28D9" />
        <path d="M122 338 L166 282 L206 326 L236 296 L278 330 L278 338Z" fill="#3A2257" opacity={0.85} />
        <path d="M140 196 q30 -34 62 -8 q-28 10 -62 8Z" fill="#5FC9A7" />
        <path d="M196 352 L162 452 M204 352 L240 452 M200 352 V448" stroke="#4A2E6E" strokeWidth={11} strokeLinecap="round" />
      </g>
      <g transform="translate(66 330) rotate(-12)">
        <path d="M0 0 a44 36 0 1 0 30 62 q-16 -4 -10 -18 q5 -12 -8 -16 q-18 -5 -12 -28Z" fill="#FFF7EC" />
        <circle cx={-18} cy={-14} r={9} fill="#A87FEE" />
        <circle cx={8} cy={-22} r={9} fill="#874BEC" />
        <circle cx={22} cy={2} r={9} fill="#5FC9A7" />
        <circle cx={-24} cy={12} r={8} fill="#F59E0B" />
      </g>
      <g transform="translate(322 318) rotate(10)">
        <rect x={-46} y={-32} width={92} height={64} rx={14} fill="#291747" />
        <rect x={-24} y={-46} width={34} height={16} rx={6} fill="#291747" />
        <circle cx={0} cy={0} r={24} fill="#4A2E6E" />
        <circle cx={0} cy={0} r={15} fill="#A87FEE" />
        <circle cx={-5} cy={-5} r={5} fill="#EDE4FD" />
        <circle cx={32} cy={-20} r={5} fill="#A87FEE" />
      </g>
      <g strokeLinecap="round">
        <path d="M318 396 L356 316" stroke="#F59E0B" strokeWidth={8} />
        <path d="M356 316 l8 -24 l10 20Z" fill="#A87FEE" />
        <path d="M84 408 L52 336" stroke="#5FC9A7" strokeWidth={8} />
        <path d="M52 336 l-10 -22 l22 8Z" fill="#874BEC" />
      </g>
      <g fill="#159A73">
        <path d="M36 470 q-26 -40 -52 -48 q30 -8 50 20 q0 -34 26 -50 q6 36 -12 58 q22 -16 40 -12 q-20 22 -52 32Z" />
        <path d="M368 474 q24 -38 48 -44 q-28 -10 -48 16 q-2 -32 -26 -48 q-4 34 14 56 q-20 -14 -38 -10 q18 20 50 30Z" />
      </g>
      <path d="M0 520 L0 482 Q200 454 400 482 L400 520Z" fill="#1D0F33" />
      <ellipse cx={200} cy={492} rx={132} ry={15} fill="#A87FEE" opacity={0.24} />
    </>
  );
}

const SKIES: Record<string, [string, string, string]> = {
  "Mainstream Indo": ["#2A1650", "#6D28D9", "#A87FEE"],
  "Corporate Jatim & ATS": ["#8B6FD8", "#E8B4D8", "#FFE3C2"],
  "Freelance Lokal": ["#4A2E6E", "#9B5DE5", "#C5ACF9"],
  "Freelance Global": ["#14264A", "#3A4A8E", "#159A73"],
  "AI & Remote Tech": ["#170B2B", "#3A2257", "#6D28D9"],
  Web3: ["#1E0A38", "#581C87", "#A21CAF"],
  "Underground & Komunitas": ["#3A2257", "#9B4A7A", "#A87FEE"],
  creative: ["#3A2257", "#7C4DBE", "#C5ACF9"],
};

export const OpportunityScene: React.FC<{ category: string; className?: string }> = ({
  category,
  className,
}) => {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = `scene-${rawId}`;
  const sky = SKIES[category] ?? SKIES.creative;

  return (
    <svg
      viewBox="0 0 400 520"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="55%" stopColor={sky[1]} />
          <stop offset="100%" stopColor={sky[2]} />
        </linearGradient>
        <radialGradient id={`${p}-glow`}>
          <stop offset="0%" stopColor="#FFE9C4" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#C5ACF9" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#C5ACF9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-orb`} cx="0.36" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#C5ACF9" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#2A1650" />
        </radialGradient>
        <radialGradient id={`${p}-vignette`} cx="0.5" cy="0.42" r="0.85">
          <stop offset="62%" stopColor="#120826" stopOpacity="0" />
          <stop offset="100%" stopColor="#120826" stopOpacity="0.42" />
        </radialGradient>
        <pattern id={`${p}-grain`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="0.8" fill="#FFFFFF" opacity="0.16" />
          <circle cx="5.2" cy="5" r="0.65" fill="#120826" opacity="0.14" />
        </pattern>
      </defs>

      {category === "Mainstream Indo" ? (
        <MainstreamScene p={p} />
      ) : category === "Corporate Jatim & ATS" ? (
        <CorporateScene p={p} />
      ) : category === "Freelance Lokal" ? (
        <FreelanceLokalScene p={p} />
      ) : category === "Freelance Global" ? (
        <FreelanceGlobalScene p={p} />
      ) : category === "AI & Remote Tech" ? (
        <AiScene p={p} />
      ) : category === "Web3" ? (
        <Web3Scene p={p} />
      ) : category === "Underground & Komunitas" ? (
        <CommunityScene p={p} />
      ) : (
        <CreativeScene p={p} />
      )}

      <rect width={400} height={520} fill={`url(#${p}-grain)`} opacity={0.5} />
      <rect width={400} height={520} fill={`url(#${p}-vignette)`} />
    </svg>
  );
};
