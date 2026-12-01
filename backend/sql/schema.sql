-- Run with:  npm run db:init   (or paste into Supabase > SQL Editor)

create table if not exists public.app_users (
  id                     uuid primary key default gen_random_uuid(),
  email                  text not null,
  full_name              text not null,
  phone                  text,
  city                   text,
  role                   text not null default 'seeker' check (role in ('seeker','poster','admin')),
  password_hash          text not null,                 -- bcrypt hash, never the real password
  token_version          integer not null default 0,    -- bump to invalidate all existing sessions
  failed_login_attempts  integer not null default 0,
  locked_until           timestamptz,
  last_login_at          timestamptz,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

-- Emails are unique regardless of upper/lower case
create unique index if not exists app_users_email_lower_idx on public.app_users (lower(email));

create table if not exists public.password_reset_tokens (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.app_users(id) on delete cascade,
  token_hash  text not null unique,                     -- sha256 of the emailed token
  expires_at  timestamptz not null,
  used_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists password_reset_tokens_user_idx on public.password_reset_tokens (user_id);

-- SECURITY: Supabase exposes every table in "public" through its REST API using the anon key.
-- Turning RLS on with NO policies blocks that route completely. Your backend connects as the
-- database owner role, which bypasses RLS, so it keeps working.
alter table public.app_users             enable row level security;
alter table public.password_reset_tokens enable row level security;
revoke all on public.app_users             from anon, authenticated;
revoke all on public.password_reset_tokens from anon, authenticated;
