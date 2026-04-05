// @playhouse/config — Brand tokens, theme presets, route map

export const brand = {
  paper: "#f4ecdd",
  paperDeep: "#efe4d0",
  textMain: "#2b221d",
  textSoft: "#6d6157",
  strokeSoft: "#d8ccb8",
  whiteWarm: "#fffaf1",
  accentPink: "#ff8fc7",
  accentPeach: "#ffb55c",
  accentYellow: "#ffe16a",
  accentMint: "#8ddfd1",
} as const;

export const themePresets = [
  { lane: "Nightclub Clean", baseSurface: "#111318", accentExample: "#6E7BFF", tone: "sleek dramatic" },
  { lane: "Soft Neon", baseSurface: "#13161D", accentExample: "#D06BFF", tone: "playful luminous" },
  { lane: "Film Grain Warm", baseSurface: "#171412", accentExample: "#C48A5A", tone: "analog intimate" },
  { lane: "Chrome Pop", baseSurface: "#111419", accentExample: "#B6C7FF", tone: "polished synthetic" },
  { lane: "Velvet Dark", baseSurface: "#151019", accentExample: "#E05FB0", tone: "lush moody" },
  { lane: "Bright Minimal", baseSurface: "#F5F6F8", accentExample: "#3B5BFF", tone: "crisp modern" },
] as const;

export const routes = {
  home: "/",
  signIn: "/auth/sign-in",
  signUp: "/auth/sign-up",
  authCallback: "/auth/callback",
  onboardingImport: "/onboarding/import",
  workspace: "/workspace",
  workspaceDraft: (id: string) => `/workspace/drafts/${id}`,
  library: "/library",
  librarySeries: (id: string) => `/library/series/${id}`,
  libraryCollection: (id: string) => `/library/collections/${id}`,
  libraryRelease: (id: string) => `/library/releases/${id}`,
  portalEdit: "/portal/edit",
  publicPortal: (handle: string) => `/${handle}`,
  publicSeries: (handle: string, slug: string) => `/${handle}/series/${slug}`,
  releaseDesk: (id: string) => `/release-desk/${id}`,
  feed: "/feed",
  post: (id: string) => `/post/${id}`,
  settingsAccount: "/settings/account",
  settingsConnections: "/settings/connections",
  settingsModeration: "/settings/moderation",
  adminModeration: "/admin/moderation",
} as const;

export const copyLock = {
  home: {
    eyebrow: "Paper Stage",
    wordmarkSupport: "Create, organize, and share.",
    heroH1: "Your work deserves a better home.",
    heroSupport: "Create, organize, and share from one beautiful place.",
    primaryCta: "Start with import",
    secondaryCta: "See a page",
    pill1: "Import",
    pill2: "Write",
    pill3: "Show",
    card1Title: "Import your world",
    card1Body: "Links, series, and order — done.",
    card2Title: "Shape the next release",
    card2Body: "Write, tighten, publish.",
  },
  nav: {
    workspace: "Workspace",
    library: "Library",
    portal: "Portal",
    feed: "Feed",
  },
  feature: {
    importPass: "Import Pass",
    releaseDesk: "Release Desk",
  },
} as const;
