# COMPLETE ARCHITECTURE & DESIGN REBUILD: BRIGHT EDITORIAL MULTI-PAGE APP WITH REAL SCROLL ANIMATIONS

The previous dark single-page version had severe contrast bugs (invisible dark titles on black backgrounds), felt static, and crammed everything onto one long page.

**Rebuild this Vite + React + TypeScript app into a BRIGHT, HIGH-CRAFT, MULTI-PAGE web application with fluid scroll-driven animations and smooth page transitions.**

## 1. REQUIRED PACKAGES & MULTI-PAGE ROUTING
- Install and use **`react-router-dom`** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useLocation`) + **`framer-motion`** (or `motion/react`) + **`lucide-react`**.
- Split the app into **5 dedicated pages** wrapped in `<AnimatePresence mode="wait">` for buttery-smooth page transitions (subtle vertical lift + opacity crossfade + scroll-to-top on route change):
  1. `/` — **Home (Editorial Landing & Live Dashboard Overview)**
  2. `/roadmap` — **Horizon & Target Roadmap** (featuring `RubberSegment`)
  3. `/karir` — **Jalur Karir & Playbook** (featuring `JellyRadio` + `FlipCard`)
  4. `/portal` — **Direktori Portal Loker** (full dedicated searchable directory of 26+ portals)
  5. `/ops` — **Active Ops & Pipeline Lamaran** (TA/Sinta 2, Freelance 80%, Application Tracker)

## 2. BRIGHT COLOR SYSTEM ("CRISP DAYLIGHT EDITORIAL" — ZERO DARK-MODE BUGS!)
- **100% BRIGHT LIGHT MODE across the entire site.** Never put dark text on dark surfaces!
- **Color Palette:**
  - Primary Page Background: `#FFFFFF` (Crisp Pure White)
  - Secondary Soft Contrast Surface: `#F5F3EF` (Warm Alabaster / Editorial Paper)
  - Card / Elevated Panel: `#FFFFFF` with crisp `1px solid #E5E2DC` hairline border and soft ambient hover shadow (`hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.08)]`)
  - Primary Ink (Headings & Active Text): `#111111` (Deep Crisp Black — guaranteed high contrast!)
  - Secondary Ink (Body & Descriptions): `#57575F` (Refined Neutral Gray)
  - Primary Button: Solid `#111111` background with `#FFFFFF` text, crisp `rounded-md` or `rounded-[4px]`, subtle hover lift.
  - Accent Color: Vibrant Editorial Orange `#EA580C` (used cleanly for the scroll progress bar, active nav indicator, small status dots, and interactive highlights).
- **Typography:**
  - Editorial Headings: **`Instrument Serif`** (or **`Newsreader`**), `font-normal` (weight 400), crisp `#111111`, tight editorial tracking (`leading-[1.06]`).
  - UI & Body: **`Plus Jakarta Sans`** (or **`Inter`**) — crisp, clean, readable (`15px–16px`). No monospace walls of text!

## 3. REAL SCROLL ANIMATIONS & DYNAMIC MOTION (NOT STATIC!)
Build reusable animation primitives in `src/components/motion/ScrollMotion.tsx` using `framer-motion` (`useScroll`, `useTransform`, `useSpring`, `motion`):
1. **Top Scroll Progress Indicator:** A crisp `2px` `#EA580C` bar fixed directly under the sticky navbar driven by `useScroll()` + `useSpring()`.
2. **Masked Editorial Headline Reveal (`TextReveal`):** Headings slide upward cleanly out of an `overflow-hidden` mask (`y: "100%" -> "0%"`, `duration: 0.7`, ease `[0.22, 1, 0.36, 1]`) when scrolled into view (`viewport={{ once: true, amount: 0.2 }}`).
3. **Scroll-Linked Parallax & Scale Visual Frame (`ParallaxFrame`):** Applied to the Hero visual placeholder and editorial image containers—uses `useScroll({ target: ref, offset: ["start end", "end start"] })` and `useTransform` so the container smoothly scales (`0.94 -> 1`) and its inner graphic subtly glides vertically (`y: -25 -> 25`) as the user scrolls!
4. **Staggered Cascade Reveal (`StaggerContainer` & `StaggerItem`):** Cards, checklist items, and directory rows cascade smoothly (`y: 28 -> 0`, `opacity: 0 -> 1`, `staggerChildren: 0.06`) as you scroll down.
5. **Interactive Magnetic / Hover Micro-Interactions:** Subtle lift, directional arrow glides (`↗` nudging up-right on hover), and smooth sliding active underline in the navbar (`layoutId="nav-active"`).

## 4. UPGRADE THE 4 SIGNATURE COMPONENTS FOR BRIGHT MODE
1. **`TechText.tsx` (Refined for Bright Editorial Mode — NO ugly dot-matrix!):**
   - Clean, bold architectural vector wordmark (`ARDLI KAFI`) in `#111111` ink on pure `#FFFFFF` (NO enclosing box).
   - Hovering cursor near letters smoothly shifts them into thin technical wireframe/dashed strokes with spring-physics displacement and subtle orange `#EA580C` coordinate accents on click ripple.
2. **`RubberSegment.tsx` (Light Mode — Single-Line, Zero Wrapping):**
   - Soft `#EFECE6` track with pure `#FFFFFF` (or `#111111` active) elastic rubber thumb that stretches across the gap and squashes smoothly into place on switch.
   - Strict `whitespace-nowrap` single-line labels: `Minggu Ini` | `Bulan Depan` | `3–6 Bulan` | `1 Tahun` | `Visi Karir`.
3. **`JellyRadio.tsx` (Light Mode):**
   - Crisp `#FFFFFF` pills with `1px solid #DFDCD5` border; active pill turns `#111111` with `#FFFFFF` text and swells with elastic jelly spring physics while gently nudging adjacent pills outward.
4. **`FlipCard.tsx` (Light Mode — Spacious 2-Column Grid `md:grid-cols-2`):**
   - Front Face: Crisp `#FFFFFF` card (`border-[#E5E2DC]`, `p-8`) with a clean light `#F3F0EA` `16:7` image placeholder (`[ Visual Placeholder — 16:7 ]`), large Editorial Serif role title (`#111111`), clean income & match badges, and a `"Lihat Strategi ↻"` button.
   - Back Face: High-contrast `#111111` card with crisp `#FFFFFF` text (or warm `#F5F3EF` card with `#EA580C` warning callout) showing tailored portfolio tips, entry tactics, and red flags/warnings. Smooth 3D `rotateY(180deg)` flip on click.

## 5. PAGE-BY-PAGE STRUCTURE & CONTENT (PRESERVE ALL MY LOCALSTORAGE DATA)

### Persistent Sticky Top Navbar (Bright Glass)
- `bg-white/85 backdrop-blur-md border-b border-[#E8E5DF]`, height `h-18`.
- Left: Clean brand link `Ardli Kafi` (returns to `/`).
- Center: 5 clean route links (`Overview`, `Roadmap`, `Jalur Karir`, `Portal Loker`, `Active Ops`) with a smooth `layoutId` active underline in `#EA580C`.
- Right: Clean `Cari Cepat ⌘K` search button (opens global Command Palette modal to jump to any page, career track, or job portal!).
- Bottom edge of navbar: Live `2px` `#EA580C` scroll progress bar.

### Page 1: `/` — Home (Editorial Landing & Scroll Experience)
- **Hero Section:** Spacious bright `#FFFFFF` canvas (`pt-20 pb-16`). Subtle architectural hairline grid background fading gently at edges.
  - Floating interactive **`TechText`** (`ARDLI KAFI`).
  - Large `TextReveal` Editorial Serif headline (`text-5xl md:text-7xl text-[#111111]`):  
    `Ruang Kendali Karir, Target & Peluang.`
  - Clean subtitle (`D4 Informatika Semester 7 · Top 1 Fasil Google Cloud Arcade x Dicoding 2026 · Asah x Dicoding`).
  - Two crisp buttons: Primary `#111111` (`Buka Roadmap →`) + Secondary outline (`Jelajahi Portal Loker`).
- **Scroll-Linked Parallax Showcase (`ParallaxFrame`):** Wide `#F5F3EF` framed `16:9` Editorial Image Placeholder (`[ HERO VISUAL PLACEHOLDER — 16:9 ]` ready for my own photo/mockup) that smoothly scales up and glides on scroll!
- **Live Pulse Summary Strip (Staggered Scroll Reveal):** 3 crisp white editorial cards showing live stats pulled from `localStorage` (Target Selesai, Portal Favorit, Lamaran Aktif) — clicking any card navigates directly to its dedicated page!
- **Quick Portal Bento (4 Navigation Preview Cards):** Editorial preview cards with `4:3` image placeholders linking to `/roadmap`, `/karir`, `/portal`, and `/ops`, each animating smoothly on scroll.

### Page 2: `/roadmap` — Horizon & Target Roadmap
- Page Header with `TextReveal` Serif title (`Peta Jalan & Fokus Prioritas`).
- Centered **`RubberSegment`** (`Minggu Ini`, `Bulan Depan`, `3–6 Bulan`, `1 Tahun`, `Visi Karir`).
- 2-column spacious layout (`lg:grid-cols-12 gap-12`):
  - Left (5 cols): Active horizon summary, editable focus headline, progress bar, and a `ParallaxFrame` `4:3` moodboard image placeholder.
  - Right (7 cols): Interactive checklist (`StaggerContainer`) with crisp hairline dividers, add/check/delete actions persisted in `localStorage`. Pre-populate all my Semester 7, Sinta 2, freelance 20%, JIIPE/Interbat/Japfa, and 1-year targets.

### Page 3: `/karir` — Rekomendasi Jalur Karir & Playbook
- Page Header with `TextReveal` Serif title (`Rekomendasi Jalur & Strategi Eksekusi`).
- **`JellyRadio`** category filter (`Semua`, `Corporate Industri`, `High-Value Freelance`, `Community & Web3`, `AI & Data`, `Quick Cash`).
- Spacious 2-column grid (`grid-cols-1 md:grid-cols-2 gap-8`) of **`FlipCard`** components with `StaggerContainer` scroll reveals. Include all 8 tailored tracks (Internal Tools/Automation Corporate, IT Cloud/ERP Support, MT IT, Chrome Extension & Workflow Automation, AI Trainer, Discord/Web3 Community Manager with scam warning, Tech VA, Document Formatting with Upwork no-joki warning).

### Page 4: `/portal` — Direktori Portal Pencari Kerja (Super Lengkap)
- Page Header with `TextReveal` Serif title (`Direktori Portal Pencari Kerja`).
- Sticky bright filter bar (`bg-white/90 backdrop-blur-md`) containing search input, **`JellyRadio`** category filters (`Semua`, `Mainstream Indo`, `Corporate Jatim & ATS`, `Freelance Lokal`, `Freelance Global`, `AI & Remote Tech`, `Web3`, `Underground & Komunitas`), "Hanya Favorit" toggle, and `+ Tambah Portal` button.
- Crisp white editorial table/list separated by `1px solid #EAE7E1` lines (`StaggerItem` animations). Each row has Portal Name + `↗` external link, subtle pill category, clear 1-line strategic note, Bookmark star, and `"Dicek"` timestamp button. Pre-populate all 26+ real portals (JobStreet, LinkedIn, Glints, Dealls, JIIPE BKMS, Freeport Smelter, Japfa, Interbat, SAC ITS, PENS, Unair, SiapKerja, Upwork, Fiverr, Contra, Fastwork, Sribu, Projects.co.id, Outlier, DataAnnotation, Alignerr, We Work Remotely, RemoteOK, Web3.career, CryptoJobsList, Dicoding, X Hiring Search, GDG Surabaya).

### Page 5: `/ops` — Active Ops & Application Pipeline
- Page Header with `TextReveal` Serif title (`Operasi Berjalan & Pelacakan Lamaran`).
- Top 2-column grid of crisp `#FFFFFF` cards on `#F5F3EF` section band:
  1. **Academic & Sinta 2 Tracker** (editable TA progress slider + Sinta 2 stage pills: `Hunting Jurnal` -> `Formatting` -> `Submitted` -> `Under Review` -> `LoA / Accepted`).
  2. **Active Freelance Tracker** (Proyek Web Klien 80% with slider & next action note).
- Bottom Full-Width Card: **Pelacakan Lamaran & Bids** (full interactive table to add/edit/delete applications with clean light-mode status pills: `Wishlist`, `Applied`, `Interview`, `Offer`, `Rejected`).
- Clean Footer on every page (`#FFFFFF`, `1px` top border) with `Export JSON` & `Import JSON` backup buttons.

## FINAL VERIFICATION BEFORE FINISHING
- Verify EVERY page renders with crisp `#111111` text on `#FFFFFF`/`#F5F3EF` surfaces (ZERO invisible dark-on-dark text!).
- Verify all 5 routes work smoothly with animated page transitions and real scroll animations (`useScroll`, parallax, text reveal, stagger).
- Ensure zero TypeScript or runtime errors.