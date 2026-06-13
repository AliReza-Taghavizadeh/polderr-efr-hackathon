-- Energy for Refugees — feature additions (idempotent)
-- Adds: org contact/document fields, donations, chat metadata.

-- Organization contact + (mock) verification document, for the admin review flow.
alter table organizations add column if not exists contact_email text;
alter table organizations add column if not exists contact_phone text;
alter table organizations add column if not exists document_name text;
alter table organizations add column if not exists document_url text;

-- Conversations gain an optional org label + subject so a user can message an
-- organization even before that org has its own account.
alter table conversations add column if not exists organization_id uuid references organizations (id) on delete set null;
alter table conversations add column if not exists subject text;
alter table conversations add column if not exists started_by uuid references profiles (id) on delete set null;

-- ---------------------------------------------------------------------------
-- Donations (to a member organization OR to EfR itself)
-- ---------------------------------------------------------------------------
create table if not exists donations (
  id uuid primary key default gen_random_uuid(),
  donor_profile_id uuid references profiles (id) on delete set null,
  organization_id uuid references organizations (id) on delete cascade,
  to_efr boolean not null default false,
  amount numeric(10, 2) not null check (amount > 0),
  donor_email text,
  message text,
  created_at timestamptz not null default now()
);

alter table donations enable row level security;

-- Anyone (incl. guests) may record a donation.
drop policy if exists "donations insert" on donations;
create policy "donations insert" on donations for insert with check (true);

-- Donors see their own; admins see all.
drop policy if exists "donations read" on donations;
create policy "donations read" on donations for select
  using (donor_profile_id = auth.uid() or is_admin());

-- ---------------------------------------------------------------------------
-- Allow signed-in users to start conversations + manage their participation
-- ---------------------------------------------------------------------------
drop policy if exists "conversations insert" on conversations;
create policy "conversations insert" on conversations for insert
  with check (started_by = auth.uid());

drop policy if exists "participants self" on conversation_participants;
create policy "participants self" on conversation_participants for all
  using (profile_id = auth.uid() or is_admin())
  with check (profile_id = auth.uid() or is_admin());

-- A signed-in user may insert their own profile row (complements the trigger).
drop policy if exists "profiles self insert" on profiles;
create policy "profiles self insert" on profiles for insert
  with check (id = auth.uid());

-- Org owners (and admins) may create partnership posts for their orgs.
drop policy if exists "partnerships owner write" on partnerships;
create policy "partnerships owner write" on partnerships for all
  using (
    is_admin() or exists (
      select 1 from organizations o
      where o.id = organization_id and o.owner_id = auth.uid()
    )
  )
  with check (
    is_admin() or exists (
      select 1 from organizations o
      where o.id = organization_id and o.owner_id = auth.uid()
    )
  );
