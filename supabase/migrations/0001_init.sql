-- Energy for Refugees — initial schema (idempotent: safe to re-run)
-- Postgres / Supabase. Authorization is enforced by RLS (source of truth);
-- the app layer adds routing/UX checks on top.

-- ---------------------------------------------------------------------------
-- Enums (guarded so re-running doesn't error if they already exist)
-- ---------------------------------------------------------------------------
do $$ begin
  create type user_role as enum ('guest', 'ngo', 'donor', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type validation_status as enum (
    'draft', 'submitted', 'under_review', 'approved', 'rejected'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type project_status as enum ('planned', 'active', 'completed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type profile_visibility as enum ('public', 'private');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role user_role not null default 'guest',
  full_name text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Organizations
-- ---------------------------------------------------------------------------
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles (id) on delete set null,
  name text not null,
  slug text not null unique,
  mission text not null,
  story text,
  country text not null,
  city text,
  latitude double precision,
  longitude double precision,
  refugee_led boolean not null default false,
  image_url text,
  logo_emoji text,
  validation_status validation_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists organization_categories (
  organization_id uuid references organizations (id) on delete cascade,
  issue_area text not null,
  primary key (organization_id, issue_area)
);

create table if not exists organization_needs (
  organization_id uuid references organizations (id) on delete cascade,
  need text not null,
  primary key (organization_id, need)
);

create table if not exists organization_partnership_interests (
  organization_id uuid references organizations (id) on delete cascade,
  interest text not null,
  primary key (organization_id, interest)
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id) on delete cascade,
  title text not null,
  summary text,
  status project_status not null default 'active',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Donors
-- ---------------------------------------------------------------------------
create table if not exists donors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles (id) on delete cascade,
  display_name text not null,
  organization text,
  story text,
  visibility profile_visibility not null default 'public',
  created_at timestamptz not null default now()
);

create table if not exists donor_interests (
  donor_id uuid references donors (id) on delete cascade,
  kind text not null check (kind in ('cause', 'region')),
  value text not null,
  primary key (donor_id, kind, value)
);

-- ---------------------------------------------------------------------------
-- Partnerships
-- ---------------------------------------------------------------------------
create table if not exists partnerships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id) on delete cascade,
  title text not null,
  description text not null,
  interest text not null, -- funding | volunteers | technical | collaboration
  open boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Messaging
-- ---------------------------------------------------------------------------
create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists conversation_participants (
  conversation_id uuid references conversations (id) on delete cascade,
  profile_id uuid references profiles (id) on delete cascade,
  primary key (conversation_id, profile_id)
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations (id) on delete cascade,
  sender_id uuid not null references profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Website generation
-- ---------------------------------------------------------------------------
create table if not exists website_templates (
  id text primary key, -- e.g. 'aurora', 'meadow'
  name text not null,
  description text
);

create table if not exists generated_sites (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id) on delete cascade,
  template_id text not null references website_templates (id),
  subdomain text not null unique,
  primary_color text,
  custom_domain text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helper: is the current user an admin?
-- ---------------------------------------------------------------------------
create or replace function is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table profiles enable row level security;
alter table organizations enable row level security;
alter table organization_categories enable row level security;
alter table organization_needs enable row level security;
alter table organization_partnership_interests enable row level security;
alter table projects enable row level security;
alter table donors enable row level security;
alter table donor_interests enable row level security;
alter table partnerships enable row level security;
alter table conversations enable row level security;
alter table conversation_participants enable row level security;
alter table messages enable row level security;
alter table generated_sites enable row level security;

-- Policies (dropped first so re-running replaces them cleanly).
drop policy if exists "profiles self read" on profiles;
create policy "profiles self read" on profiles for select
  using (id = auth.uid() or is_admin());

drop policy if exists "profiles self update" on profiles;
create policy "profiles self update" on profiles for update
  using (id = auth.uid());

drop policy if exists "orgs public read" on organizations;
create policy "orgs public read" on organizations for select
  using (validation_status = 'approved' or owner_id = auth.uid() or is_admin());

drop policy if exists "orgs owner insert" on organizations;
create policy "orgs owner insert" on organizations for insert
  with check (owner_id = auth.uid());

drop policy if exists "orgs owner update" on organizations;
create policy "orgs owner update" on organizations for update
  using (owner_id = auth.uid() or is_admin());

drop policy if exists "org categories read" on organization_categories;
create policy "org categories read" on organization_categories for select
  using (
    exists (
      select 1 from organizations o
      where o.id = organization_id
        and (o.validation_status = 'approved' or o.owner_id = auth.uid() or is_admin())
    )
  );

drop policy if exists "donors read" on donors;
create policy "donors read" on donors for select
  using (visibility = 'public' or profile_id = auth.uid() or is_admin());

drop policy if exists "donors self write" on donors;
create policy "donors self write" on donors for all
  using (profile_id = auth.uid()) with check (profile_id = auth.uid());

drop policy if exists "partnerships read" on partnerships;
create policy "partnerships read" on partnerships for select using (true);

drop policy if exists "conversations participant read" on conversations;
create policy "conversations participant read" on conversations for select
  using (
    exists (
      select 1 from conversation_participants cp
      where cp.conversation_id = id and cp.profile_id = auth.uid()
    ) or is_admin()
  );

drop policy if exists "messages participant read" on messages;
create policy "messages participant read" on messages for select
  using (
    exists (
      select 1 from conversation_participants cp
      where cp.conversation_id = conversation_id and cp.profile_id = auth.uid()
    ) or is_admin()
  );

drop policy if exists "messages participant send" on messages;
create policy "messages participant send" on messages for insert
  with check (
    sender_id = auth.uid() and exists (
      select 1 from conversation_participants cp
      where cp.conversation_id = conversation_id and cp.profile_id = auth.uid()
    )
  );

drop policy if exists "sites read" on generated_sites;
create policy "sites read" on generated_sites for select
  using (
    published or is_admin() or exists (
      select 1 from organizations o
      where o.id = organization_id and o.owner_id = auth.uid()
    )
  );

-- New auth users automatically get a profile row (role/name from signup metadata).
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, role, full_name)
  values (
    new.id,
    new.email,
    coalesce((new.raw_user_meta_data ->> 'role')::user_role, 'guest'),
    new.raw_user_meta_data ->> 'full_name'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
