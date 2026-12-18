# Creative Opportunity OS — Visual Handoff v2

## Visual direction approved by user
Balanced purple; animated, energetic but controlled; opportunity-first. Do not copy Stressight liquid chrome. Cinematic opportunity cards with richly detailed scenes, overlaid NATIVE UI text, category pills, metadata, bookmark and round CTA. Personal desk scene in lower-left sidebar is the emotional anchor.

## Mandatory: ONE room, FOUR lighting moods
05:00–10:59 morning; 11:00–14:59 day; 15:00–17:59 evening; 18:00–04:59 night, based on device time. On switching, keep the exact same desk/laptop/books/headphones/plant geometry and INTERPOLATE layered scenery, lighting, sky/sun/moon/stars and room ambience over ~2.8s. DO NOT replace with four flat images or crossfade whole pictures. Manual Auto/Pagi/Siang/Sore/Malam override for testing, stored locally. Initial paint must select correct mode without a flash.

## Files in this branch
- `public/assets/opportunity-os/living-workspace.svg`: functional layered scene with CSS variables and animation targets. This is a motion prototype, NOT final cinematic artwork.
- `public/assets/opportunity-os/opportunity-{career,income,creative}.svg`: previously provided small editable illustrative references.
- `docs/EXPRESSIVE-HOME-HANDOFF.md`: detailed layout, components, responsive targets.
- `docs/MUSE-IMPLEMENTATION.md`: original task contract.

## High fidelity supplemental pack
The separate user-provided `creative-opportunity-handoff-v2.zip` contains photographic/editorial WEBP illustrations and four styled reference moods + a standalone interactive preview. The ZIP contains binary images which must be placed at `public/assets/opportunity-os/`. **If the supplemental ZIP is not attached to your Muse session, ask for it; do not pretend those images are available in GitHub.** Files include:
`hero-creator.webp`, `career-growth.webp`, `creative-assets.webp`, `income-experiments.webp`, `opportunity-card-reference.webp`, `workspace-night-reference.webp`. The latter two are aesthetic references only and contain text/baked UI; DO NOT use them as real interactive card assets.

## Asset safety & delivery rules
Use artwork scene as background only; build interactive labels, buttons, bookmarks, descriptions in React. Never present fabricated active vacancies, commissions, income, progress, or personal tasks as actual data. Empty states need a save/add CTA. Preserve `ardli_career_os_v1` localStorage, all routes and JSON backup. No Supabase and no main merge in this phase.

## Cinematic card implementation
Responsive carousel supports drag, swipe, keyboard arrows, bookmarks and real detail links. Visual effects: 18–24px corners, edge highlight (not constant neon), illustration with dark/readability gradient on bottom, 3D depth via controlled shadow and <6px transform during hover. Stop fake daily-income claims. Portrait aspect ratio inside hero carousel with ~2.5 cards partially visible.

## QA
At 1440x900 and 390x844, compare screenshots against the user's approved screenshots. Supply one continuous short recording showing manual morning→day→evening→night mode change with intermediate visual interpolation; then automatic local-time test, opportunity drag and bookmark, quote rotator, quick capture, task completion, keyboard navigation. Support prefers-reduced-motion and mobile performance.
