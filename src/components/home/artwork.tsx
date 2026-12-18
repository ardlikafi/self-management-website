import React, { useId } from "react";

/* Original flat editorial artwork drawn for Personal Management & Assistant. */

export const LogoMark: React.FC<{ className?: string }> = ({ className = "h-9 w-9" }) => {
  const gid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#C5ACF9" />
          <stop offset="1" stopColor="#874BEC" />
        </linearGradient>
      </defs>
      <path d="M11 8v19a5 5 0 0 0 5 5h17" fill="none" stroke={`url(#${gid})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="22" y="8" width="11" height="8" rx="3" fill="#C5ACF9" />
    </svg>
  );
};

export const HeroCharacter: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 440 380" className={className} role="img" aria-label="Ilustrasi Ardli bersantai dengan headphone di depan laptop">
    <defs>
      <linearGradient id="hc-window" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#FFE3D9" />
        <stop offset="0.55" stopColor="#E9D8FF" />
        <stop offset="1" stopColor="#C5ACF9" />
      </linearGradient>
      <linearGradient id="hc-hoodie" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#5C35BE" />
      </linearGradient>
      <linearGradient id="hc-ring" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#A87FEE" />
        <stop offset="0.5" stopColor="#FFD9C7" />
        <stop offset="1" stopColor="#A87FEE" />
      </linearGradient>
    </defs>

    {/* window */}
    <path d="M286 26a62 62 0 0 1 62 62v196H224V88a62 62 0 0 1 62-62Z" fill="url(#hc-window)" opacity="0.9" />
    <path d="M286 26v258M224 130h124" stroke="#FFFFFF" strokeWidth="7" opacity="0.65" />
    <circle cx="322" cy="82" r="17" fill="#C5ACF9" />
    <rect x="238" y="150" width="34" height="26" rx="5" fill="#FFF3E4" transform="rotate(-6 255 163)" />
    <rect x="300" y="196" width="30" height="24" rx="5" fill="#FFF3E4" transform="rotate(5 315 208)" />

    {/* plant */}
    <g>
      <path d="M118 300c-4-70 6-128 34-178" stroke="#2F7D5B" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M138 150c-34-30-30-74-8-104 26 26 30 70 8 104Z" fill="#3FA97C" />
      <path d="M152 128c4-42 34-66 66-70-2 38-28 64-66 70Z" fill="#57BE8F" />
      <path d="M126 196c-40-14-54-52-46-88 32 12 50 46 46 88Z" fill="#2F8F68" />
      <path d="M92 300h72l-8 52H100l-8-52Z" fill="#E8B4A0" />
      <rect x="88" y="292" width="80" height="16" rx="8" fill="#D99C82" />
    </g>

    {/* chair */}
    <path d="M150 252c-16 44-10 84 10 112h28c-16-34-18-72-8-112h-30Z" fill="#F2A65A" />
    <path d="M158 364h96" stroke="#C97B3D" strokeWidth="10" strokeLinecap="round" />

    {/* body / hoodie */}
    <path d="M176 356c-8-66 4-118 40-142 26-17 66-16 90 4 28 23 36 76 30 138H176Z" fill="url(#hc-hoodie)" />
    <path d="M214 356c2-34 22-54 48-54s46 20 48 54H214Z" fill="#4A2E6E" opacity="0.45" />
    <path d="M238 300c8 10 40 10 48 0l-6 34h-36l-6-34Z" fill="#A87FEE" opacity="0.9" />

    {/* arms behind head */}
    <path d="M206 238c-30-26-34-62-14-88 8-10 24-8 30 4 8 16 2 34 12 52 6 12 2 30-8 36-7 4-14 2-20-4Z" fill="#6D3FD4" />
    <path d="M316 238c30-26 34-62 14-88-8-10-24-8-30 4-8 16-2 34-12 52-6 12-2 30 8 36 7 4 14 2 20-4Z" fill="#6D3FD4" />
    <circle cx="216" cy="150" r="15" fill="#F2B98A" />
    <circle cx="306" cy="150" r="15" fill="#F2B98A" />

    {/* head */}
    <ellipse cx="261" cy="168" rx="46" ry="52" fill="#F6C79B" />
    <path d="M216 158c-6-42 20-70 48-70 28 0 46 26 42 62-1 10-9 10-13 0-5-13-14-22-27-23-17-1-31 9-37 24-4 10-11 15-13 7Z" fill="#2B1B3D" />
    <path d="M228 128c14-16 38-20 56-8-16 2-30 8-42 18-8 7-20-2-14-10Z" fill="#2B1B3D" />
    <path d="M232 178c6 5 14 5 20 0M272 178c6 5 14 5 20 0" stroke="#2B1B3D" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M248 202c8 8 20 8 28 0" stroke="#B45A3C" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="228" cy="194" rx="9" ry="6" fill="#FFAB91" opacity="0.75" />
    <ellipse cx="296" cy="194" rx="9" ry="6" fill="#FFAB91" opacity="0.75" />

    {/* headphones */}
    <path d="M212 168c0-52 22-82 50-82s50 30 50 82" stroke="#3A2257" strokeWidth="13" fill="none" strokeLinecap="round" />
    <rect x="196" y="156" width="30" height="52" rx="15" fill="#C5ACF9" stroke="#874BEC" strokeWidth="5" />
    <rect x="298" y="156" width="30" height="52" rx="15" fill="#C5ACF9" stroke="#874BEC" strokeWidth="5" />

    {/* glow ring */}
    <ellipse cx="256" cy="286" rx="128" ry="46" stroke="url(#hc-ring)" strokeWidth="6" fill="none" opacity="0.85" transform="rotate(-7 256 286)" />

    {/* laptop */}
    <g>
      <rect x="286" y="272" width="104" height="72" rx="10" fill="#3A2257" transform="rotate(-4 338 308)" />
      <path d="M338 292l14 28h-8l-6-12-6 12h-8l14-28Z" fill="#A87FEE" transform="rotate(-4 338 308)" />
      <path d="M276 348h126l-12 14H288l-12-14Z" fill="#291747" />
    </g>

    {/* mug + books */}
    <g>
      <rect x="196" y="322" width="42" height="40" rx="9" fill="#FFFFFF" stroke="#E9E0F5" strokeWidth="3" />
      <path d="M238 332c14-2 20 6 18 14-2 9-10 12-18 10" stroke="#C5ACF9" strokeWidth="6" fill="none" />
      <path d="M217 330l8 16h-5l-3-7-3 7h-5l8-16Z" fill="#874BEC" />
      <rect x="322" y="352" width="86" height="16" rx="5" fill="#874BEC" />
      <rect x="330" y="336" width="74" height="16" rx="5" fill="#3A2257" />
      <rect x="338" y="320" width="60" height="16" rx="5" fill="#C5ACF9" />
    </g>

    {/* sparkles */}
    <path d="M96 84l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" fill="#A87FEE" />
    <path d="M384 150l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#874BEC" opacity="0.7" />
  </svg>
);

export const RocketArt: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 200 120" className={className} aria-hidden>
    <ellipse cx="58" cy="92" rx="42" ry="16" fill="#FFFFFF" opacity="0.35" />
    <ellipse cx="146" cy="100" rx="48" ry="15" fill="#FFFFFF" opacity="0.25" />
    <g transform="rotate(24 110 58)">
      <path d="M110 6c20 16 28 42 24 72l-48 0c-4-30 4-56 24-72Z" fill="#F4EFFF" />
      <path d="M110 6c10 8 17 20 21 34H89c4-14 11-26 21-34Z" fill="#A87FEE" />
      <circle cx="110" cy="58" r="13" fill="#874BEC" />
      <circle cx="110" cy="58" r="7" fill="#C5ACF9" />
      <path d="M86 70c-14 6-22 18-24 34l26-8V70Z" fill="#6D28D9" />
      <path d="M134 70c14 6 22 18 24 34l-26-8V70Z" fill="#6D28D9" />
      <path d="M98 82h24l-6 26c-2 8-10 8-12 0l-6-26Z" fill="#C5ACF9" />
      <path d="M104 84h12l-3 16c-1 5-5 5-6 0l-3-16Z" fill="#874BEC" />
    </g>
    <path d="M36 30l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#FFD9C7" />
    <circle cx="168" cy="34" r="4" fill="#EDE4FD" />
    <circle cx="150" cy="58" r="3" fill="#C5ACF9" />
  </svg>
);

export const MountainArt: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 480 190" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
    <defs>
      <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#FFD9C7" />
        <stop offset="0.55" stopColor="#E9C6F5" />
        <stop offset="1" stopColor="#C5ACF9" />
      </linearGradient>
    </defs>
    <rect width="480" height="190" fill="url(#mt-sky)" />
    <circle cx="392" cy="46" r="24" fill="#FFF3E4" opacity="0.9" />
    <ellipse cx="96" cy="52" rx="58" ry="16" fill="#FFFFFF" opacity="0.55" />
    <ellipse cx="300" cy="34" rx="44" ry="12" fill="#FFFFFF" opacity="0.45" />
    <path d="M-10 190 120 78l70 58 96-92 92 84 62-44 50 106H-10Z" fill="#8B5CF6" opacity="0.55" />
    <path d="M120 190 286 44l66 62 58-30 80 114H120Z" fill="#5C35BE" />
    <path d="M286 44l28 26-18 8-14-12-12 14-14-10 30-26Z" fill="#FFFFFF" />
    <path d="M286 44V18" stroke="#291747" strokeWidth="5" strokeLinecap="round" />
    <path d="M286 18l30 8-30 10V18Z" fill="#874BEC" />
    <path d="M-10 190c70-26 140-18 210 0s150 20 290 0v0H-10Z" fill="#3A2257" opacity="0.35" />
  </svg>
);

export const SparkleMarks: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 54 40" className={className} aria-hidden>
    <path d="M10 34 4 16M24 30 20 8M40 28l4-18" stroke="#874BEC" strokeWidth="6" strokeLinecap="round" />
  </svg>
);
