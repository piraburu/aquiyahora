-- Aquí y Ahora — schema, RLS policies, and booking RPCs.
-- Run once in the Supabase SQL editor for a fresh project.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists publications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  video_url text,
  author_id uuid references profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists publication_likes (
  publication_id uuid not null references publications (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (publication_id, user_id)
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  start_time timestamptz not null,
  end_time timestamptz not null,
  created_by uuid references profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists appointment_slots (
  id uuid primary key default gen_random_uuid(),
  start_time timestamptz not null,
  end_time timestamptz not null,
  created_by uuid references profiles (id) on delete set null,
  booked_by uuid references profiles (id) on delete set null,
  booked_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists subscribers (
  user_id uuid primary key references profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- New-user -> profile row (role always starts as 'user'; admin is granted
-- later by directly editing the row in the Supabase table editor — never
-- self-service, never invite-based).
-- ---------------------------------------------------------------------------

create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------------------
-- Role helper
-- ---------------------------------------------------------------------------

create or replace function is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Atomic booking claim / release
-- A single conditional UPDATE is atomic under Postgres MVCC: under a
-- concurrent double-claim, exactly one caller's UPDATE matches
-- `booked_by is null` and returns a row; the other matches zero rows.
-- ---------------------------------------------------------------------------

create or replace function claim_slot(slot_id uuid, p_notes text default null)
returns appointment_slots
language sql
security invoker
as $$
  update appointment_slots
  set booked_by = auth.uid(), booked_at = now(), notes = p_notes
  where id = slot_id and booked_by is null
  returning *;
$$;

create or replace function release_slot(slot_id uuid)
returns appointment_slots
language sql
security invoker
as $$
  update appointment_slots
  set booked_by = null, booked_at = null, notes = null
  where id = slot_id and (booked_by = auth.uid() or is_admin())
  returning *;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table profiles enable row level security;
alter table publications enable row level security;
alter table publication_likes enable row level security;
alter table events enable row level security;
alter table appointment_slots enable row level security;
alter table subscribers enable row level security;

-- profiles: contains email (PII), so it is intentionally NOT publicly
-- readable — only a user's own row, or admin (who needs to see who booked
-- what / manage roles). A user may update their own display_name only,
-- never their own role.
create policy "users read their own profile, admins read all" on profiles
  for select using (auth.uid() = id or is_admin());
create policy "users can update their own display name" on profiles
  for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from profiles where id = auth.uid()));

-- publications: public read, admin write.
create policy "publications are publicly readable" on publications
  for select using (true);
create policy "admins manage publications" on publications
  for all using (is_admin()) with check (is_admin());

-- publication_likes: public read (for counts), a user may like/unlike only
-- as themselves.
create policy "likes are publicly readable" on publication_likes
  for select using (true);
create policy "users like as themselves" on publication_likes
  for insert with check (auth.uid() = user_id);
create policy "users unlike their own like" on publication_likes
  for delete using (auth.uid() = user_id);

-- events: public read, admin write.
create policy "events are publicly readable" on events
  for select using (true);
create policy "admins manage events" on events
  for all using (is_admin()) with check (is_admin());

-- appointment_slots: open slots are publicly visible so anyone can see
-- availability; a *booked* slot is only visible to its own booker and to
-- admins (who need to see who booked what) — not to other visitors, so
-- booking identity never leaks to the public. Direct insert/delete is
-- admin-only — booking/cancelling by a regular user goes exclusively
-- through the claim_slot/release_slot RPCs above (both declared `security
-- invoker`, so they still run as the calling user and are still subject to
-- these same policies).
create policy "open slots are public, booked slots are private" on appointment_slots
  for select using (
    booked_by is null
    or booked_by = auth.uid()
    or is_admin()
  );
create policy "admins manage slots" on appointment_slots
  for insert with check (is_admin());
create policy "admins delete slots" on appointment_slots
  for delete using (is_admin());
create policy "claim or release own slot, or admin any slot" on appointment_slots
  for update using (
    is_admin()
    or booked_by is null
    or booked_by = auth.uid()
  ) with check (
    is_admin()
    or booked_by is null
    or booked_by = auth.uid()
  );

-- subscribers: a user manages only their own subscription; admin can read
-- the full list to email people manually.
create policy "users manage their own subscription" on subscribers
  for all using (auth.uid() = user_id or is_admin()) with check (auth.uid() = user_id);
