import { User, Music, Layers, ExternalLink } from "lucide-react";

// In production, this page fetches the profile, works, series, and theme from Supabase
// using the handle param. For now, it renders the portal layout with demo structure.

export default async function PublicPortalPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  // Default theme: Nightclub Clean
  const theme = {
    bg: "#111318",
    accent: "#6E7BFF",
    text: "#ffffff",
    textSoft: "rgba(255,255,255,0.6)",
    cardBg: "rgba(255,255,255,0.06)",
    cardBorder: "rgba(255,255,255,0.08)",
  };

  return (
    <div className="min-h-screen" style={{ background: theme.bg, color: theme.text }}>
      {/* Banner area */}
      <div className="relative h-48 sm:h-64" style={{ background: `linear-gradient(135deg, ${theme.bg}, ${theme.accent}30)` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-[#111318] to-transparent" />
      </div>

      <div className="mx-auto max-w-4xl px-6">
        {/* Avatar + Bio */}
        <div className="-mt-12 flex items-end gap-4">
          <div
            className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border-4 shadow-lg"
            style={{ borderColor: theme.bg, background: theme.cardBg }}
          >
            <User className="h-8 w-8" style={{ color: theme.textSoft }} />
          </div>
          <div className="pb-2">
            <h1 className="text-2xl font-semibold">@{handle}</h1>
            <p className="text-sm" style={{ color: theme.textSoft }}>
              Creator on Paper Stage
            </p>
          </div>
        </div>

        {/* Featured works section */}
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Featured</h2>
          <div className="rounded-[22px] border px-6 py-12 text-center" style={{ borderColor: theme.cardBorder, background: theme.cardBg }}>
            <Music className="mx-auto h-6 w-6" style={{ color: theme.textSoft }} />
            <p className="mt-2 text-sm" style={{ color: theme.textSoft }}>
              No featured works yet.
            </p>
          </div>
        </section>

        {/* Series shelves */}
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Series</h2>
          <div className="rounded-[22px] border px-6 py-12 text-center" style={{ borderColor: theme.cardBorder, background: theme.cardBg }}>
            <Layers className="mx-auto h-6 w-6" style={{ color: theme.textSoft }} />
            <p className="mt-2 text-sm" style={{ color: theme.textSoft }}>
              No series published yet.
            </p>
          </div>
        </section>

        {/* All works */}
        <section className="mt-10 pb-16">
          <h2 className="mb-4 text-lg font-semibold">All works</h2>
          <div className="rounded-[22px] border px-6 py-12 text-center" style={{ borderColor: theme.cardBorder, background: theme.cardBg }}>
            <p className="text-sm" style={{ color: theme.textSoft }}>
              Works will appear here once published.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t py-6 text-center text-xs" style={{ borderColor: theme.cardBorder, color: theme.textSoft }}>
          <a href="/" className="inline-flex items-center gap-1 hover:underline">
            Paper Stage <ExternalLink className="h-3 w-3" />
          </a>
        </footer>
      </div>
    </div>
  );
}
