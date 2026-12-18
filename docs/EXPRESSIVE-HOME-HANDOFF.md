# CREATIVE OPPORTUNITY OS — APPROVED HOME DESIGN HANDOFF
Version 1.0 • Visual implementation brief • Do not interpret as permission to merge to main.

## Source of truth
Use the newest **approved bright balanced-purple desktop concept** supplied by the user (the rich three-column bento + hybrid hero + opportunity carousel concept), not the previous beige/terracotta design. The screenshot is a visual TARGET, not content truth. The approved concept screenshot must be attached directly to the Muse task because GitHub text documentation alone does not include its pixels.
THIS IS NOT A NEW DESIGN EXPLORATION. Reproduce its composition and visual richness.

## Intent
A private, motivating creative workspace for tasks, brain dump, projects, career discovery, paid surveys/user research, microtasks, affiliate, microstock, freelance and other legitimate independent-income experiments. Desktop AND touch-first mobile expected. User prefers balanced purple, energetic, expressive but controlled, and opportunity-first functionality. Product name provisional only.

## Desktop layout (1440–1600px reference)
- Canvas: #F9F7FF; text #23143D; secondary #6D6084.
- Fixed/sticky left sidebar width 224–240px, background #291747→#3A2257; navigation and profile integrated, no huge empty wasted area.
- Content padding 24–32px; max content remains fluid.
- Top navigation: contextual greeting/date + search + lightweight utilities, compact (56–64px).
- **Above the fold**: TWO-COLUMN HYBRID HERO with deliberate hierarchy.
  - LEFT 47–52%: expressive headline 48–60px at desktop, inline violet/peach emphasis, 1–2 lines supportive copy, quote rotator, 2–3 actionable shortcuts.
  - RIGHT 48–53%: interactive card carousel, showing ~2.5 colorful opportunity cards (not a single blank purple placeholder), arrow controls, drag/swipe, bookmarks; illustrated content panels with pictograms. Slider must be usable by keyboard.
  - Hero height roughly 330–390px at 1440x900. Avoid full-screen landing page.
- **Below hero**: asymmetric THREE-COLUMN bento at widths >= 1200, gap 16–20px. First row: Today Focus / Quick Capture / Opportunity Radar. Second row: Income Experiments / Projects / Vision & Reflection. Small cards vary in background and content to create rhythm; do not render six identical bland rectangles.
- At 768–1199 use two columns; below 768 use one-column natural reading order.
- Cards: radius 18–24px; subtle layered shadows, thin border, soft pastel fills (only a few dark accents). DO NOT render everything with glass blur or purple gradient.
- Informational content must remain legible; don't shrink text to mimic high density of image.

## Visual tokens
Color foundations: deep plum #291747; violet #874BEC; lavender #C5ACF9; coral #FF927C; soft peach #FFE0D2; mint #CBEFE1; canvas #F9F7FF; white surface #FFFFFF; ink #23143D; secondary #6D6084; border #E9E0F5.
No beige, terracotta dashboard, liquid ribbon, sci-fi neon, or generic glassmorphism.
Typography: expressive display only in hero (consider Satoshi/General Sans/Inter Tight with suitable license); application UI in Inter or Geist. H1 48–60 desktop, section heading 19–24, body 14–16, labels 12–13. No huge serif display.
Icons: unified Lucide strokes at 1.75–2, with a small curated set of original pictogram SVG assets in public/assets/opportunity-os.
Artwork should be playful **editorial illustrations**—not Stressight chrome ribbons. Iconic objects, layered shapes and crisp silhouettes. Animated via restrained transforms, not wallpaper visual effects.
The existing design/calm-warm-assets branch is an OLD REJECTED direction. Do not import its palette or decorative scenes.

## Required real interaction map
1. **Hero quote rotator:** update by time window / manual next/previous, with short slide/mask animation. Explicitly authored/original short quotes or properly attributed. Pause auto-rotation on hover/focus; reduced motion support.
2. **Opportunity carousel:** mouse drag and touch swipe, snap behavior, focusable next/previous, bookmark persists, detail opens, dismiss/filter acts on real state. No invented live vacancies or income claims. If no records exist, show elegant illustration + Add Opportunity / Explore, not fabricated cards.
3. **Today Focus:** real user tasks, check/uncheck, short completion animation and real progress calculation. No fake 67%.
4. **Quick Capture:** text submission saves to inbox (or local state preserving existing data), categorize as Task/Idea/Opportunity/Note later, keyboard Enter works, notification communicates successful save.
5. **Opportunity Radar:** actionable category chips (career, freelance, affiliate, microstock, paid research/surveys, microtasks, others), navigation/filter reflects selection; clearly mark sources unverified where appropriate.
6. **Income Experiments:** actual logged experiments and recorded revenue/expense only. Zero state clearly says no results yet. No mock ROI, fabricated Rp amounts, claims of commission.
7. **Projects and Vision:** link to existing routes/data; content derived from state. Do not break existing features.

## Motion specifications
- Intro: 400–650ms staggered hero text and cards, once on initial page entry; not each scroll.
- Carousel drag: spring stiffness ~260, damping ~28; momentum restrained; 1-card logical snap.
- Card hover: translateY(-3px) + subtle shadow within 180–240ms; press scale 0.985.
- Quote: vertical clip/text replacement over 280–420ms.
- Task completion: 180–300ms icon morph, optional nonintrusive particle burst on milestones only.
- Route transitions: 180–280ms opacity/translate. Do not animate every letter forever.
- All animations respect prefers-reduced-motion; no autoplay that disorients users.
- Keep animation performant (transform/opacity mostly). Reduced motion and keyboard control must function.

## Mobile adaptation
- The same features and data, but a compact mobile hero; prioritize quick capture and Today before carousel if viewport is short.
- Touch carousel usable with natural swipes and visible navigation cues.
- Bottom navigation: Home, Today, Discover, Income, More, with safe area.
- Avoid desktop sidebar squeezed on mobile. Buttons >=44px touch target, no hover-only features.
- Preserve parity of create/edit/bookmark functionality.

## Data integrity and scope
Existing stack is React + TypeScript + Vite + Tailwind + Framer Motion. Current persistence uses localStorage key `ardli_career_os_v1`. Do NOT delete/reset/migrate it in this phase. Preserve JSON backup/export/import.
No Supabase integration in this phase, but structure components so a future data service can support Supabase Auth/RLS and Capacitor.
No auto-merge. Implement on a NEW branch from this design/handoff branch. Do not overwrite main.
## Visual acceptance gate
Side-by-side screenshots at 1440x900 desktop, 390x844 mobile, 768 tablet. Compare dominant artwork, section placement, card density and hierarchy to user's approved image. Interactive screencast: drag carousel, rotate quote, capture idea, mark task, switch category. Build/typecheck must pass. Call out deviations explicitly.
