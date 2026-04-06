import Link from "next/link";
import { ArrowLeft, Layers, Music } from "lucide-react";
import {
  DEMO_HANDLE,
  demoProfile,
  demoSeries,
  getDemoWorksForSeries,
} from "@/lib/demo/seed";

export default async function PublicSeriesPage({
  params,
}: {
  params: Promise<{ handle: string; slug: string }>;
}) {
  const { handle, slug } = await params;

  // Demo: match series by name slug
  const isDemo = handle === DEMO_HANDLE;
  const series = isDemo
    ? demoSeries.find((s) => s.name.toLowerCase().replace(/\s+/g, "-") === slug)
    : null;
  const works = series && isDemo ? getDemoWorksForSeries(series.id) : [];

  // Theme — Film Grain Warm for demo
  const bg = "#171412";
  const accent = "#C48A5A";
  const text = "#ffffff";
  const textSoft = "rgba(255,255,255,0.55)";
  const textMuted = "rgba(255,255,255,0.3)";
  const cardBg = "rgba(255,255,255,0.05)";
  const cardBorder = "rgba(255,255,255,0.07)";

  if (!series) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4ecdd]">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-[#2b221d]">Series not found</h1>
          <p className="mt-2 text-sm text-[#6d6157]">This series doesn&apos;t exist on @{handle}&apos;s portal.</p>
          <Link href={`/${handle}`} className="mt-4 inline-block text-sm text-[#ff8fc7] hover:underline">
            Back to portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: bg, color: text }}>
      <div className="mx-auto max-w-2xl px-5 py-8 sm:px-6 sm:py-12">
        <Link
          href={`/${handle}`}
          className="mb-6 inline-flex items-center gap-1.5 text-xs transition hover:opacity-80"
          style={{ color: textMuted }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          @{handle}
        </Link>

        <div className="flex items-center gap-3">
          <Layers className="h-5 w-5" style={{ color: accent }} />
          <h1 className="text-xl font-semibold sm:text-2xl">{series.name}</h1>
        </div>

        {series.description && (
          <p className="mt-2 text-sm" style={{ color: textSoft }}>
            {series.description}
          </p>
        )}

        <p className="mt-1 text-xs" style={{ color: textMuted }}>
          {works.length} work{works.length !== 1 ? "s" : ""}
        </p>

        <div className="mt-8 space-y-2">
          {works.map((w) => (
            <div
              key={w.id}
              className="flex items-start gap-3 rounded-2xl border p-4"
              style={{ borderColor: cardBorder, background: cardBg }}
            >
              <div
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                style={{ background: `${accent}18` }}
              >
                <Music className="h-4 w-4" style={{ color: accent }} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium">{w.title ?? "Untitled"}</h3>
                {w.description && (
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: textSoft }}>
                    {w.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {works.length === 0 && (
          <div
            className="mt-8 rounded-2xl border px-6 py-12 text-center"
            style={{ borderColor: cardBorder, background: cardBg }}
          >
            <p className="text-sm" style={{ color: textSoft }}>
              This series is empty.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
