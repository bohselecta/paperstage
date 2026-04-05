-- Full schema extension for Paper Stage
-- Adds tables missing from the initial scaffold

-- Portal themes (safe visual customization)
create table if not exists portal_themes (
  user_id uuid primary key,
  theme_lane text default 'Nightclub Clean',
  accent_hex text default '#6E7BFF',
  secondary_accent_hex text,
  card_style text,
  layout_style text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Source connections (connected platform accounts)
create table if not exists source_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  source_type text not null,
  source_account_id text,
  status text default 'pending',
  scopes text,
  token_ref text, -- encrypted reference, never raw token
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Import passes (one-time onboarding import record)
create table if not exists import_passes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  status text not null default 'idle',
  started_at timestamptz,
  completed_at timestamptz,
  source_summary jsonb,
  created_at timestamptz default now()
);

-- Work assets (thumbnails, covers, media refs)
create table if not exists work_assets (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  kind text not null,
  storage_path text,
  source_url text,
  created_at timestamptz default now()
);

-- Work links (external links per work)
create table if not exists work_links (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  label text not null,
  url text not null,
  kind text,
  created_at timestamptz default now()
);

-- Collections (curated shelves)
create table if not exists collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  description text,
  sort_mode text default 'manual',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Release families (cross-format release groups)
create table if not exists release_families (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  slug text not null,
  summary text,
  status text default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Release family items (join table)
create table if not exists release_family_items (
  release_family_id uuid not null,
  item_type text not null,
  item_id uuid not null,
  role text not null,
  sort_order integer default 0,
  primary key (release_family_id, item_type, item_id)
);

-- Prompt packs (reusable prompt patterns)
create table if not exists prompt_packs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  kind text not null,
  body_json jsonb not null default '{}',
  created_at timestamptz default now()
);

-- Release kits (packaging output)
create table if not exists release_kits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  target_work_id uuid,
  release_family_id uuid,
  portal_blurb text,
  captions_json jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Corpus memory (AI-derived creator memory)
create table if not exists corpus_memory (
  user_id uuid primary key,
  motifs_json jsonb,
  style_map_json jsonb,
  title_patterns_json jsonb,
  updated_at timestamptz default now()
);

-- Rights records (provenance and ownership)
create table if not exists rights_records (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  platform text,
  source_url text,
  generator_tool text,
  human_contribution_notes text,
  commercial_status text,
  notes text,
  created_at timestamptz default now()
);

-- Likes
create table if not exists likes (
  user_id uuid not null,
  post_id uuid not null,
  created_at timestamptz default now(),
  primary key (user_id, post_id)
);

-- Notifications
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  kind text not null,
  payload_json jsonb not null default '{}',
  read_at timestamptz,
  created_at timestamptz default now()
);

-- AI usage events (metering)
create table if not exists ai_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  job_type text not null,
  cost_class text,
  created_at timestamptz default now()
);

-- Moderation events
create table if not exists moderation_events (
  id uuid primary key default gen_random_uuid(),
  target_type text not null,
  target_id uuid not null,
  reporter_user_id uuid,
  status text not null default 'pending',
  action_taken text,
  created_at timestamptz default now()
);

-- Add release_family_id to works (if not present)
alter table works add column if not exists release_family_id uuid;

-- Add release_family_id to drafts (if not present)
alter table drafts add column if not exists release_family_id uuid;
