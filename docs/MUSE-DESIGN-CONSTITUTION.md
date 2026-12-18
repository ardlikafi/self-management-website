# Muse Design Constitution — v1.0

This document is a design standard, not model fine-tuning. Always compare with the user's approved screenshot.

## Identity
Bold, expressive, ambitious, modern, practical, energetic but controlled. The product is a personal work environment, not a pastel journal, anime poster, marketing page or neon dashboard. Home is more expressive, internal pages more utilitarian yet refined. Purple is the brand ANCHOR, not the background fill of every card.

## Color
- Ink `#231637`, plum `#24143B`, violet `#7038E8`, coral `#FF7966`.
- Canvas `#F7F7FB`, surface `#FFFFFF`, border `#E7E3ED`, muted `#675E75`.
- Lavender `#C5AAFA` is a small supporting accent, not the surface for every panel.
- Prefer 60–70% neutral surfaces, 20–30% dark/violet accents, rest selective coral/lavender/mint.
- WCAG AA text contrast: >=4.5:1 regular, >=3:1 large text.
- Common card corner radius 12–18px, major hero 20–26px. Avoid nested pills and 24px+ rounded rectangles everywhere.
- Use subtle borders and shadows. Reserve luminous border effects for cinematic opportunity cards and meaningful focus.

## Typography
Inter, Geist or General Sans for UI (respect font licensing); expressive modern sans for hero. Desktop primary heading ~42–56px; page heading ~28–36; card title ~18–22; body ~14–16; metadata generally >=12–13. Maintain strong weight and hierarchy. Avoid thin type, oversized letter spacing, and text made tiny just to pack more cards.

## Composition
One primary focal point, one primary next action, supporting content second. Vary card size only when content warrants it. Avoid six same-sized same-colored cards. Avoid forced equal-height empty gaps. Projects need project-specific diagrams/screenshots/artwork, not repetitive character illustration. Mobile is reflowed around user priorities rather than reduced-scale desktop.

## Motion
Use interaction-triggered 150–240ms feedback, quote 250–400ms, page transitions 180–280ms, and responsive drag/swipe. No aimless continuous floating/pulses or confetti loops. Living Workspace is ONE environment with independent sky, lighting, lamp and ambience interpolation, not four full-screen image swaps; transition about 2–3s. Respect reduced motion, keyboard focus and >=44px touch targets.

## Integrity
Never invent vacancies, commissions, salaries, income figures, personal milestones, dates or achievements. Reflect real saved data. Keep localStorage key `ardli_career_os_v1` and JSON backup/import until a tested migration. Do not add Supabase in visual-only phases.

## Visual QA — score 1–5 each; do not declare approval with scores <=2
1. Reference fidelity (layout, hierarchy, visual richness)
2. Typography (confidence, legibility, differentiation)
3. Color (strong purple identity balanced by neutrals)
4. Illustration (relevant, original, not repeated)
5. Information design (minimal redundant controls)
6. Mobile (purpose-built, accessible, touch-safe)
7. Motion (functional, performance-conscious)

Visual comparison requires SAME viewport and zoom, screenshots of default, focused, empty, edit and mobile states. A passing build alone is not proof of good UI.

BAD critique: "Make it premium and cool."
GOOD critique: "Six pale-lavender cards, rounded nested fields, repeated cartoon thumbnails and visible progress sliders flatten hierarchy. Use neutral cards, strong plum hero, project-specific imagery, read-only progress, stronger typographic contrast and review at 1440×900/390×844."
