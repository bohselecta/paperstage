import { User, Music, Video, Image, FileText, Layers, ExternalLink, Play, Package } from "lucide-react";
import Link from "next/link";
import {
  DEMO_HANDLE,
  demoProfile,
  demoTheme,
  demoWorks,
  demoSeries,
  demoCollections,
  demoReleaseFamilies,
  getDemoFeaturedWorks,
  getDemoWorksForSeries,
  getDemoWorksForCollection,
} from "@/lib/demo/seed";
import type { Work, Series, Collection, ReleaseFamily } from "@playhouse/types";

const RESERVED_HANDLES = new Set([
  "workspace", "library", "portal", "feed", "settings", "admin",
  "onboarding", "release-desk", "post", "sign-in", "sign-up",
  "callback", "api", "about", "help", "terms", "privacy",
]);

function resolveTheme(themeLane: string, accentHex: string, secondaryAccent: string | null) {
  const isLight = themeLane === "Bright Minimal";
  const bgMap: Record<string, string> = {
    "Nightclub Clean": "#111318",
    "Soft Neon": "#13161D",
    "Film Grain Warm": "#171412",
    "Chrome Pop": "#111419",
    "Velvet Dark": "#151019",
    "Bright Minimal": "#F5F6F8",
  };
  const bg = bgMap[themeLane] ?? "#111318";
  return {
    bg,
    accent: accentHex,
    secondary: secondaryAccent ?? accentHex,
    text: isLight ? "#111318" : "#ffffff",
    textSoft: isLight ? "rgba(17,19,24,0.55)" : "rgba(255,255,255,0.55)",
    textMuted: isLight ? "rgba(17,19,24,0.35)" : "rgba(255,255,255,0.3)",
    cardBg: isLight ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.05)",
    cardBorder: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.07)",
    cardHover: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)",
    isLight,
  };
}

const typeIcons: Record<string, typeof Music> = {
  song: Music,
  video: Video,
  cover_art: Image,
  clip: Play,
  post_copy: FileText,
};

export default async function PublicPortalPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  if (RESERVED_HANDLES.has(handle)) {
    return null; // Let Next.js fall through to the actual route
  }

  // For demo handle, use seed data. For others, empty state (production: fetch from Supabase).
  const isDemo = handle === DEMO_HANDLE;
  const profile = isDemo ? demoProfile : null;
  const portalTheme = isDemo ? demoTheme : null;
  const works = isDemo ? demoWorks.filter((w) => w.visibility === "public") : [];
  const series = isDemo ? demoSeries : [];
  const collections = isDemo ? demoCollections : [];
  const releaseFamilies = isDemo ? demoReleaseFamilies : [];
  const featuredWorks = isDemo ? getDemoFeaturedWorks() : [];

  const theme = resolveTheme(
    portalTheme?.theme_lane ?? "Nightclub Clean",
    portalTheme?.accent_hex ?? "#6E7BFF",
    portalTheme?.secondary_accent_hex ?? null,
  );

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4ecdd]">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-[#2b221d]">@{handle}</h1>
          <p className="mt-2 text-sm text-[#6d6157]">This page doesn&apos;t exist yet.</p>
          <Link href="/" className="mt-4 inline-block text-sm text-[#ff8fc7] hover:underline">
            Go to Paper Stage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: theme.bg, color: theme.text }}>
      {/* Banner */}
      <div className="relative h-44 sm:h-56 lg:h-64">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(160deg, ${theme.accent}18 0%, ${theme.bg} 50%, ${theme.secondary}12 100%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to top, ${theme.bg}, transparent 70%)` }}
        />
        <div
          className="absolute bottom-0 left-1/2 h-px w-48 -translate-x-1/2"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}40, transparent)` }}
        />
      </div>

      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        {/* Profile header */}
        <div className="-mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
          <div
            className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border-4 shadow-xl sm:h-28 sm:w-28 sm:rounded-3xl"
            style={{ borderColor: theme.bg, background: theme.cardBg }}
          >
            <div
              className="text-2xl font-bold sm:text-3xl"
              style={{ color: theme.accent }}
            >
              {(profile.display_name ?? handle)[0]?.toUpperCase()}
            </div>
          </div>
          <div className="pb-1">
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {profile.display_name ?? `@${handle}`}
            </h1>
            <p className="text-sm" style={{ color: theme.textSoft }}>
              @{handle}
            </p>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <p
            className="mt-4 max-w-xl text-[0.9rem] leading-relaxed sm:text-[0.94rem]"
            style={{ color: theme.textSoft }}
          >
            {profile.bio}
          </p>
        )}

        {/* Stats bar */}
        <div className="mt-4 flex gap-5 text-xs" style={{ color: theme.textMuted }}>
          <span><strong style={{ color: theme.text }}>{works.length}</strong> works</span>
          <span><strong style={{ color: theme.text }}>{series.length}</strong> series</span>
          {releaseFamilies.length > 0 && (
            <span><strong style={{ color: theme.text }}>{releaseFamilies.length}</strong> releases</span>
          )}
        </div>

        {/* Featured works */}
        {featuredWorks.length > 0 && (
          <section className="mt-10">
            <SectionHeader theme={theme}>Featured</SectionHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              {featuredWorks.map((w) => (
                <WorkPortalCard key={w.id} work={w} theme={theme} featured />
              ))}
            </div>
          </section>
        )}

        {/* Series shelves */}
        {series.length > 0 && (
          <section className="mt-10">
            <SectionHeader theme={theme}>Series</SectionHeader>
            <div className="space-y-6">
              {series.map((s) => {
                const seriesWorks = isDemo ? getDemoWorksForSeries(s.id) : [];
                return (
                  <div key={s.id}>
                    <div className="mb-2.5 flex items-center gap-2">
                      <Layers className="h-4 w-4" style={{ color: theme.accent }} />
                      <h3 className="text-[0.95rem] font-semibold">{s.name}</h3>
                      {s.description && (
                        <span className="hidden text-xs sm:inline" style={{ color: theme.textMuted }}>
                          — {s.description}
                        </span>
                      )}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {seriesWorks.map((w) => (
                        <WorkPortalCard key={w.id} work={w} theme={theme} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Collections */}
        {collections.length > 0 && (
          <section className="mt-10">
            <SectionHeader theme={theme}>Collections</SectionHeader>
            {collections.map((col) => {
              const colWorks = isDemo ? getDemoWorksForCollection(col.id) : [];
              return (
                <div key={col.id} className="mb-6">
                  <h3 className="mb-2 text-[0.95rem] font-semibold">{col.name}</h3>
                  {col.description && (
                    <p className="mb-2.5 text-xs" style={{ color: theme.textMuted }}>{col.description}</p>
                  )}
                  <div className="grid gap-2 sm:grid-cols-2">
                    {colWorks.map((w) => (
                      <WorkPortalCard key={w.id} work={w} theme={theme} />
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Release families */}
        {releaseFamilies.length > 0 && (
          <section className="mt-10">
            <SectionHeader theme={theme}>Releases</SectionHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              {releaseFamilies.map((rf) => (
                <div
                  key={rf.id}
                  className="rounded-2xl border p-4 transition sm:p-5"
                  style={{ borderColor: theme.cardBorder, background: theme.cardBg }}
                >
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4" style={{ color: theme.accent }} />
                    <h3 className="text-sm font-semibold">{rf.name}</h3>
                  </div>
                  {rf.summary && (
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: theme.textSoft }}>
                      {rf.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* All works */}
        <section className="mt-10 pb-14">
          <SectionHeader theme={theme}>All works</SectionHeader>
          {works.length === 0 ? (
            <div
              className="rounded-2xl border px-6 py-12 text-center"
              style={{ borderColor: theme.cardBorder, background: theme.cardBg }}
            >
              <p className="text-sm" style={{ color: theme.textSoft }}>
                Nothing published yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {works.map((w) => (
                <WorkPortalCard key={w.id} work={w} theme={theme} />
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer
          className="border-t py-6 text-center text-xs"
          style={{ borderColor: theme.cardBorder, color: theme.textMuted }}
        >
          <Link href="/" className="inline-flex items-center gap-1 transition hover:opacity-80">
            Paper Stage <ExternalLink className="h-3 w-3" />
          </Link>
        </footer>
      </div>
    </div>
  );
}

function SectionHeader({ children, theme }: { children: React.ReactNode; theme: ReturnType<typeof resolveTheme> }) {
  return (
    <h2
      className="mb-3 text-[11px] font-semibold uppercase tracking-wider"
      style={{ color: theme.textMuted }}
    >
      {children}
    </h2>
  );
}

function WorkPortalCard({
  work,
  theme,
  featured = false,
}: {
  work: Work;
  theme: ReturnType<typeof resolveTheme>;
  featured?: boolean;
}) {
  const Icon = typeIcons[work.type] ?? Music;

  return (
    <div
      className={`group rounded-2xl border transition ${featured ? "p-4 sm:p-5" : "p-3.5 sm:p-4"}`}
      style={{ borderColor: theme.cardBorder, background: theme.cardBg }}
    >
      <div className="flex items-start gap-3">
        <div
          className={`grid shrink-0 place-items-center rounded-xl ${featured ? "h-10 w-10 sm:h-11 sm:w-11" : "h-9 w-9"}`}
          style={{ background: `${theme.accent}18` }}
        >
          <Icon
            className={featured ? "h-4 w-4 sm:h-5 sm:w-5" : "h-4 w-4"}
            style={{ color: theme.accent }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className={`truncate font-medium ${featured ? "text-sm" : "text-[0.8rem]"}`}>
            {work.title ?? "Untitled"}
          </h4>
          {work.description && (
            <p
              className={`mt-0.5 ${featured ? "line-clamp-2 text-xs" : "line-clamp-1 text-[0.7rem]"} leading-relaxed`}
              style={{ color: theme.textSoft }}
            >
              {work.description}
            </p>
          )}
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide"
              style={{ background: `${theme.accent}12`, color: theme.accent }}
            >
              {work.type.replace("_", " ")}
            </span>
            {work.source_type && (
              <span
                className="text-[9px]"
                style={{ color: theme.textMuted }}
              >
                via {work.source_type === "youtube" ? "YouTube" : work.source_type === "manual_links" ? "link" : work.source_type}
              </span>
            )}
          </div>
        </div>
        {work.source_url && (
          <a
            href={work.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 opacity-0 transition group-hover:opacity-100"
            style={{ color: theme.textMuted }}
            aria-label="Open source"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
