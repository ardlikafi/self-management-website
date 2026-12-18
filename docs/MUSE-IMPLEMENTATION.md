# Muse — executable delivery contract

Read `docs/EXPRESSIVE-HOME-HANDOFF.md` FIRST and inspect existing `src/App.tsx`, `src/pages/HomePage.tsx`, `src/context/AppContext.tsx`, `src/components/Navbar.tsx`, `src/data/defaultData.ts`.
Use the user-provided approved balanced-purple rich-bento image as exact visual reference. Do not use prior low-fidelity Muse screenshots as inspiration.

1. Create branch `feat/expressive-home-v1` from `design/expressive-home-handoff` (if branch exists, choose a new suffix rather than overwrite).
2. Implement reusable design tokens, header, illustrated opportunity card, card carousel, hero, quote, Today, Quick Capture, Opportunity Radar and remaining bento cards.
3. Use `public/assets/opportunity-os/` vector assets as small support illustrations. Supply more original artwork ONLY if needed to match the user image; do not replace art with plain purple rectangles.
4. Existing records are the only truthful personal data. For empty states, show meaningful create/capture CTA and DO NOT invent job vacancies, income, numeric productivity values, or claim platform legitimacy without checking.
5. Preserve existing pages/routes, stored user state, backup and import. Do not use Supabase yet.
6. Build and typecheck. Record before/after desktop and mobile screenshots. Provide a short screen recording of real carousel drag, quote change, task completion and quick capture. Stop for review. Never merge to main without explicit user approval.

Priority order if constrained: (a) faithful desktop Home hero + carousel + bento, (b) working actions, (c) mobile, (d) polish and motion. Do not mark done until you have checked layout against the actual reference image.
