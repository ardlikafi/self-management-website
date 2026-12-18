# Antigravity implementation brief — Personal Life OS

Work in repository `ardlikafi/self-management-website`. The approved design assets and brief are on branch `design/calm-warm-assets`. Create a NEW implementation branch from that branch (do not push directly to main).

## Visual direction
Calm Productivity × Warm Editorial Utility: ivory/paper, warm graphite, restrained terracotta, light sage. Inter or Geist sans-serif for the product UI; serif only for optional reflective quotations. Clean compact navigation and task-first information architecture. Use accessible responsive UI and a consistent spacing/token system. Avoid presenting a marketing landing page.

## Phase 1: data-safety and design foundation
1. Inspect current React/Vite/TypeScript/Tailwind project, especially `AppContext.tsx`, `defaultData.ts`, routes, and backup/export flows.
2. Preserve current user data. Create a JSON export from the existing localStorage state and a reversible migration. DO NOT remove the old `ardli_career_os_v1` key until migration is verified.
3. Add consolidated design tokens, reusable task row, compact section header, empty state, consistent input/button, and responsive navigation.
4. Make Home/Today operational: Quick Capture Inbox; Top 3 focus; Next Action; upcoming due items; Career/Income quick entry. Existing statistics only if backed by real data.
5. Do not introduce fictional tasks, income amounts, or job openings as current personal facts. Example/demo content must be explicitly labeled.

## Phase 2: Supabase
Use `@supabase/supabase-js`, Supabase Auth and Postgres. Tables: `profiles`, `inbox_items`, `tasks`, `projects`, `goals`, `applications`, `income_streams`, `income_experiments`, `income_transactions`, `weekly_reviews`. Use UUID IDs, `user_id` references to auth.users, created/updated timestamps, indexes and Row Level Security (owner-only SELECT/INSERT/UPDATE/DELETE). Never put service_role or secret keys in Vite/browser. Use `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (publishable key only). Create SQL migration, `.env.example`, auth flow, loading/error states, and localStorage→cloud import with preview, deduplication and rollback/backups. Store personal financial data privately. No public read policies.

## Phase 3: career & income
- Career: application status, next-follow-up date, links, notes, attached CV version and interview tasks; no automatic claims of vacancy availability.
- Income Lab: affiliate and microstock as initial tracks; add freelance/small digital products as experiments. Track idea → research → test → validate → active/archive; each has platform link, legitimacy checklist, time cost, expense, real revenue, notes, next action. Do not imply guaranteed earnings or recommend pay-to-join schemes.
- Weekly review: wins, blockers, stop/continue/start; connect long-term goals to actionable tasks.

## Acceptance criteria
All routes work; keyboard and mobile layouts pass; backup/export still works; migration doesn't overwrite data; build & typecheck pass; RLS verified with two different user accounts; screenshots captured for home, Today, Career, Income and mobile; list exact changed files. Stop for review before merging.
