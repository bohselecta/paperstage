-- Initial schema scaffold for Paper Stage
-- This is intentionally partial and should be refined during implementation.

create table if not exists profiles (
  user_id uuid primary key,
  handle text unique,
  display_name text,
  bio text,
  avatar_url text,
  banner_url text,
  theme_lane text default 'Nightclub Clean',
  accent_hex text default '#6E7BFF',
  secondary_accent_hex text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists works (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  type text not null,
  title text,
  description text,
  source_type text,
  source_url text,
  source_external_id text,
  published_at timestamptz,
  visibility text default 'private',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists series (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  description text,
  ai_confidence numeric,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  mode text not null,
  title text,
  concept text,
  lyrics text,
  style_prompt text,
  status text default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  kind text not null,
  body text,
  work_id uuid,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null,
  user_id uuid not null,
  parent_comment_id uuid,
  body text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists follows (
  follower_user_id uuid not null,
  followed_user_id uuid not null,
  created_at timestamptz default now(),
  primary key (follower_user_id, followed_user_id)
);

create table if not exists ai_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  job_type text not null,
  status text not null,
  input_ref text,
  output_ref text,
  error_code text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
