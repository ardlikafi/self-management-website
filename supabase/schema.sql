-- Creative Opportunity OS: tabel snapshot privat per pengguna.
-- Tabel ini terpisah dari tabel Six of Us dan tidak mengubahnya.
-- Jalankan sekali di Supabase SQL Editor pada proyek yang sama.

create table if not exists public.creative_opportunity_os_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.creative_opportunity_os_state enable row level security;

revoke all on table public.creative_opportunity_os_state from anon;
grant select, insert, update, delete
  on table public.creative_opportunity_os_state
  to authenticated;

drop policy if exists "creative_opportunity_os_select_own"
  on public.creative_opportunity_os_state;
create policy "creative_opportunity_os_select_own"
  on public.creative_opportunity_os_state
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "creative_opportunity_os_insert_own"
  on public.creative_opportunity_os_state;
create policy "creative_opportunity_os_insert_own"
  on public.creative_opportunity_os_state
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "creative_opportunity_os_update_own"
  on public.creative_opportunity_os_state;
create policy "creative_opportunity_os_update_own"
  on public.creative_opportunity_os_state
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "creative_opportunity_os_delete_own"
  on public.creative_opportunity_os_state;
create policy "creative_opportunity_os_delete_own"
  on public.creative_opportunity_os_state
  for delete
  to authenticated
  using (auth.uid() = user_id);
