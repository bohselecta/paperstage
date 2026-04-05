// @playhouse/types — Core domain types for Paper Stage

// ── Auth & Identity ──

export interface User {
  id: string;
  email: string;
  phone_verified_at: string | null;
  created_at: string;
}

export interface Profile {
  user_id: string;
  handle: string | null;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  banner_url: string | null;
  created_at: string;
  updated_at: string;
}

// ── Portal Theming ──

export type ThemeLane =
  | "Nightclub Clean"
  | "Soft Neon"
  | "Film Grain Warm"
  | "Chrome Pop"
  | "Velvet Dark"
  | "Bright Minimal";

export interface PortalTheme {
  user_id: string;
  theme_lane: ThemeLane;
  accent_hex: string;
  secondary_accent_hex: string | null;
  card_style: string | null;
  layout_style: string | null;
}

// ── Import ──

export type SourceType = "youtube" | "manual_links" | "tiktok" | "instagram";
export type ImportPassStatus = "idle" | "verifying" | "importing" | "grouping" | "complete" | "failed";

export interface SourceConnection {
  id: string;
  user_id: string;
  source_type: SourceType;
  source_account_id: string | null;
  status: string;
  scopes: string | null;
  created_at: string;
}

export interface ImportPass {
  id: string;
  user_id: string;
  status: ImportPassStatus;
  started_at: string | null;
  completed_at: string | null;
  source_summary: Record<string, unknown> | null;
}

// ── Library ──

export type WorkType = "song" | "video" | "cover_art" | "clip" | "post_copy" | "other";
export type Visibility = "private" | "unlisted" | "public";

export interface Work {
  id: string;
  user_id: string;
  type: WorkType;
  title: string | null;
  description: string | null;
  source_url: string | null;
  source_type: SourceType | null;
  source_external_id: string | null;
  visibility: Visibility;
  published_at: string | null;
  release_family_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface WorkAsset {
  id: string;
  work_id: string;
  kind: "thumbnail" | "banner" | "cover" | "media" | "attachment";
  storage_path: string | null;
  source_url: string | null;
}

export interface WorkLink {
  id: string;
  work_id: string;
  label: string;
  url: string;
  kind: string;
}

export interface Series {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  cover_work_id: string | null;
  ai_confidence: number | null;
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  sort_mode: string;
  created_at: string;
  updated_at: string;
}

export type ReleaseFamilyStatus = "draft" | "preparing" | "published";

export interface ReleaseFamily {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  summary: string | null;
  status: ReleaseFamilyStatus;
  created_at: string;
  updated_at: string;
}

export type ReleaseFamilyItemRole = "lead_track" | "cover" | "teaser" | "alt_version" | "post_copy";

export interface ReleaseFamilyItem {
  release_family_id: string;
  item_type: string;
  item_id: string;
  role: ReleaseFamilyItemRole;
  sort_order: number;
}

// ── Workspace ──

export type DraftMode = "idea" | "rewrite" | "release";
export type DraftStatus = "draft" | "in_progress" | "ready" | "archived";

export interface Draft {
  id: string;
  user_id: string;
  title: string | null;
  concept: string | null;
  lyrics: string | null;
  style_prompt: string | null;
  mode: DraftMode;
  status: DraftStatus;
  release_family_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PromptPack {
  id: string;
  user_id: string;
  name: string;
  kind: string;
  body_json: Record<string, unknown>;
}

export interface ReleaseKit {
  id: string;
  user_id: string;
  target_work_id: string | null;
  release_family_id: string | null;
  portal_blurb: string | null;
  captions_json: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

// ── Provenance ──

export interface RightsRecord {
  id: string;
  work_id: string;
  platform: string | null;
  source_url: string | null;
  generator_tool: string | null;
  human_contribution_notes: string | null;
  commercial_status: string | null;
  notes: string | null;
}

// ── Corpus Memory ──

export interface CorpusMemory {
  user_id: string;
  motifs_json: Record<string, unknown> | null;
  style_map_json: Record<string, unknown> | null;
  title_patterns_json: Record<string, unknown> | null;
}

// ── Feed & Social ──

export type PostKind = "work_share" | "text" | "link";

export interface Post {
  id: string;
  user_id: string;
  kind: PostKind;
  body: string | null;
  work_id: string | null;
  release_family_id: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  parent_comment_id: string | null;
  body: string;
  created_at: string;
  updated_at: string;
}

export interface Like {
  user_id: string;
  post_id: string;
  created_at: string;
}

export interface Follow {
  follower_user_id: string;
  followed_user_id: string;
  created_at: string;
}

// ── Notifications ──

export interface Notification {
  id: string;
  user_id: string;
  kind: string;
  payload_json: Record<string, unknown>;
  read_at: string | null;
  created_at: string;
}

// ── AI Jobs ──

export type AIJobType =
  | "import_grouping"
  | "corpus_style_map"
  | "bio_draft"
  | "title_pack"
  | "hook_rewrite"
  | "style_prompt_compress"
  | "release_kit_generate"
  | "provenance_suggest"
  | "dedupe_assist"
  | "theme_suggest";

export type AIJobStatus = "pending" | "running" | "completed" | "failed";
export type AIJobLane = "fast" | "queued";

export interface AIJob {
  id: string;
  user_id: string;
  job_type: AIJobType;
  status: AIJobStatus;
  input_ref: string | null;
  output_ref: string | null;
  error_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface AIUsageEvent {
  id: string;
  user_id: string;
  job_type: AIJobType;
  cost_class: string;
  created_at: string;
}

// ── Moderation ──

export interface ModerationEvent {
  id: string;
  target_type: string;
  target_id: string;
  reporter_user_id: string | null;
  status: string;
  action_taken: string | null;
  created_at: string;
}
