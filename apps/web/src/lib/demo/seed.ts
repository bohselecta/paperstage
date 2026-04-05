// Demo seed data for Paper Stage
// This powers the "See a page" CTA and demo profile at /arivale
// All data is tasteful, creator-appropriate, and aligned with the brand.

import type {
  Profile,
  Work,
  Series,
  Collection,
  ReleaseFamily,
  PortalTheme,
  RightsRecord,
} from "@playhouse/types";

export const DEMO_HANDLE = "arivale";

export const demoProfile: Profile & { handle: string } = {
  user_id: "demo-user-001",
  handle: "arivale",
  display_name: "Ari Vale",
  bio: "Making songs about weather patterns and memory. 248 tracks across five years, mostly built on Suno and stitched together in quiet rooms.",
  avatar_url: null,
  banner_url: null,
  created_at: "2024-09-12T00:00:00Z",
  updated_at: "2025-03-20T00:00:00Z",
};

export const demoTheme: PortalTheme = {
  user_id: "demo-user-001",
  theme_lane: "Film Grain Warm",
  accent_hex: "#C48A5A",
  secondary_accent_hex: "#E8C89E",
  card_style: null,
  layout_style: null,
};

export const demoWorks: Work[] = [
  {
    id: "w-001",
    user_id: "demo-user-001",
    type: "song",
    title: "Forecast",
    description: "The one that started everything. Built from a voice memo and a rainstorm sample. Suno v3.",
    source_url: "https://suno.com/song/example-forecast",
    source_type: "manual_links",
    source_external_id: null,
    visibility: "public",
    published_at: "2024-10-01T00:00:00Z",
    release_family_id: "rf-001",
    created_at: "2024-09-15T00:00:00Z",
    updated_at: "2024-10-01T00:00:00Z",
  },
  {
    id: "w-002",
    user_id: "demo-user-001",
    type: "song",
    title: "Static Hymn",
    description: "Lo-fi gospel about losing signal. Probably the weirdest thing here.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2024-11-14T00:00:00Z",
    release_family_id: null,
    created_at: "2024-11-10T00:00:00Z",
    updated_at: "2024-11-14T00:00:00Z",
  },
  {
    id: "w-003",
    user_id: "demo-user-001",
    type: "song",
    title: "Paper Lanterns",
    description: "Acoustic drift. Written for the end of a documentary that never came out.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2024-12-20T00:00:00Z",
    release_family_id: "rf-002",
    created_at: "2024-12-18T00:00:00Z",
    updated_at: "2024-12-20T00:00:00Z",
  },
  {
    id: "w-004",
    user_id: "demo-user-001",
    type: "video",
    title: "Forecast (Visual)",
    description: "Phone-shot visual for Forecast. Fog and parking lots.",
    source_url: "https://youtube.com/watch?v=example-forecast-vis",
    source_type: "youtube",
    source_external_id: "example-forecast-vis",
    visibility: "public",
    published_at: "2024-10-15T00:00:00Z",
    release_family_id: "rf-001",
    created_at: "2024-10-12T00:00:00Z",
    updated_at: "2024-10-15T00:00:00Z",
  },
  {
    id: "w-005",
    user_id: "demo-user-001",
    type: "cover_art",
    title: "Forecast — Cover",
    description: "Watercolor scan. The original is in a drawer somewhere.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2024-10-01T00:00:00Z",
    release_family_id: "rf-001",
    created_at: "2024-09-28T00:00:00Z",
    updated_at: "2024-10-01T00:00:00Z",
  },
  {
    id: "w-006",
    user_id: "demo-user-001",
    type: "song",
    title: "Warm Front",
    description: "Synth-pop about an argument that ended well. The bridge is the best part.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2025-01-08T00:00:00Z",
    release_family_id: null,
    created_at: "2025-01-05T00:00:00Z",
    updated_at: "2025-01-08T00:00:00Z",
  },
  {
    id: "w-007",
    user_id: "demo-user-001",
    type: "song",
    title: "Radio Silence",
    description: "The quiet one. Made it in two hours and haven't touched it since.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2025-02-02T00:00:00Z",
    release_family_id: "rf-002",
    created_at: "2025-01-30T00:00:00Z",
    updated_at: "2025-02-02T00:00:00Z",
  },
  {
    id: "w-008",
    user_id: "demo-user-001",
    type: "song",
    title: "Ceiling Fan",
    description: "Bedroom pop about insomnia. The hook writes itself at 3am.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2025-02-20T00:00:00Z",
    release_family_id: null,
    created_at: "2025-02-18T00:00:00Z",
    updated_at: "2025-02-20T00:00:00Z",
  },
  {
    id: "w-009",
    user_id: "demo-user-001",
    type: "clip",
    title: "Paper Lanterns (Teaser)",
    description: "15-second teaser for the Lanterns release. Just the bridge and a fade.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2024-12-18T00:00:00Z",
    release_family_id: "rf-002",
    created_at: "2024-12-17T00:00:00Z",
    updated_at: "2024-12-18T00:00:00Z",
  },
  {
    id: "w-010",
    user_id: "demo-user-001",
    type: "song",
    title: "Golden Hour Drift",
    description: "Ambient piece made from field recordings and Suno layers. Seven minutes long. No apologies.",
    source_url: null,
    source_type: null,
    source_external_id: null,
    visibility: "public",
    published_at: "2025-03-10T00:00:00Z",
    release_family_id: null,
    created_at: "2025-03-08T00:00:00Z",
    updated_at: "2025-03-10T00:00:00Z",
  },
];

export const demoSeries: Series[] = [
  {
    id: "s-001",
    user_id: "demo-user-001",
    name: "Weather Reports",
    description: "Songs named after weather patterns. Started as a joke, became the main thing.",
    cover_work_id: "w-001",
    ai_confidence: null,
    created_at: "2024-09-15T00:00:00Z",
    updated_at: "2025-03-10T00:00:00Z",
  },
  {
    id: "s-002",
    user_id: "demo-user-001",
    name: "Quiet Hours",
    description: "Late-night, low-volume, mostly acoustic.",
    cover_work_id: "w-003",
    ai_confidence: 0.82,
    created_at: "2024-12-01T00:00:00Z",
    updated_at: "2025-02-02T00:00:00Z",
  },
];

export const demoCollections: Collection[] = [
  {
    id: "c-001",
    user_id: "demo-user-001",
    name: "Start Here",
    description: "If you're new, these five are the ones.",
    sort_mode: "manual",
    created_at: "2024-10-01T00:00:00Z",
    updated_at: "2025-03-01T00:00:00Z",
  },
];

export const demoReleaseFamilies: ReleaseFamily[] = [
  {
    id: "rf-001",
    user_id: "demo-user-001",
    name: "Forecast",
    slug: "forecast",
    summary: "Song, visual, and cover art — the first proper release.",
    status: "published",
    created_at: "2024-09-15T00:00:00Z",
    updated_at: "2024-10-15T00:00:00Z",
  },
  {
    id: "rf-002",
    user_id: "demo-user-001",
    name: "Paper Lanterns",
    slug: "paper-lanterns",
    summary: "Acoustic track, teaser clip, and a story about waiting.",
    status: "published",
    created_at: "2024-12-15T00:00:00Z",
    updated_at: "2024-12-20T00:00:00Z",
  },
];

export const demoRightsRecords: RightsRecord[] = [
  {
    id: "rr-001",
    work_id: "w-001",
    platform: "Suno",
    source_url: "https://suno.com/song/example-forecast",
    generator_tool: "Suno v3",
    human_contribution_notes: "Original concept, lyrics, vocal direction. Generated instrumental.",
    commercial_status: "Personal use — review before commercial release",
    notes: null,
  },
  {
    id: "rr-004",
    work_id: "w-004",
    platform: "YouTube",
    source_url: "https://youtube.com/watch?v=example-forecast-vis",
    generator_tool: null,
    human_contribution_notes: "Shot and edited by Ari Vale. All original footage.",
    commercial_status: "Clear — original content",
    notes: null,
  },
];

// Works that belong to each series (for display purposes)
export const seriesWorkMap: Record<string, string[]> = {
  "s-001": ["w-001", "w-006", "w-008", "w-010"], // Weather Reports
  "s-002": ["w-003", "w-007"],                     // Quiet Hours
};

// Works in the "Start Here" collection
export const collectionWorkMap: Record<string, string[]> = {
  "c-001": ["w-001", "w-002", "w-003", "w-006", "w-010"],
};

// Featured work IDs for the portal
export const demoFeaturedWorkIds = ["w-001", "w-003", "w-006", "w-010"];

export function getDemoWork(id: string): Work | undefined {
  return demoWorks.find((w) => w.id === id);
}

export function getDemoWorksForSeries(seriesId: string): Work[] {
  const ids = seriesWorkMap[seriesId] ?? [];
  return ids.map((id) => demoWorks.find((w) => w.id === id)).filter(Boolean) as Work[];
}

export function getDemoWorksForCollection(collectionId: string): Work[] {
  const ids = collectionWorkMap[collectionId] ?? [];
  return ids.map((id) => demoWorks.find((w) => w.id === id)).filter(Boolean) as Work[];
}

export function getDemoFeaturedWorks(): Work[] {
  return demoFeaturedWorkIds.map((id) => demoWorks.find((w) => w.id === id)).filter(Boolean) as Work[];
}
