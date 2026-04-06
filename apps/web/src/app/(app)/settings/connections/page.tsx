import Link from "next/link";
import { Youtube, Instagram, Clock, Link2, ArrowRight } from "lucide-react";

const connectors = [
  {
    name: "YouTube",
    icon: Youtube,
    status: "available" as const,
    description: "Import your videos and channel metadata automatically.",
    color: "#FF0000",
  },
  {
    name: "TikTok",
    icon: Clock,
    status: "staged" as const,
    description: "Pending platform API approval. Add links manually for now.",
    color: "#6d6157",
  },
  {
    name: "Instagram",
    icon: Instagram,
    status: "staged" as const,
    description: "Requires app review. Add links manually for now.",
    color: "#6d6157",
  },
];

export default function SettingsConnectionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Connections</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Link platforms to auto-import your work.</p>

      {/* Settings nav */}
      <div className="mt-4 flex gap-2 border-b border-[#d8ccb8] pb-4">
        <Link href="/settings/account" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Account</Link>
        <Link href="/settings/connections" className="rounded-lg bg-white/70 px-3 py-1.5 text-sm font-medium text-[#2b221d] shadow-sm">Connections</Link>
        <Link href="/settings/moderation" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Safety</Link>
      </div>

      <div className="mt-6 space-y-3">
        {connectors.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-4 rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5"
          >
            <div
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
              style={{ background: c.status === "available" ? `${c.color}12` : "#efe4d0" }}
            >
              <c.icon className="h-5 w-5" style={{ color: c.status === "available" ? c.color : "#6d6157" }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-[#2b221d]">{c.name}</div>
              <div className="mt-0.5 text-xs text-[#6d6157]">{c.description}</div>
            </div>
            {c.status === "available" ? (
              <button className="shrink-0 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-xs font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]">
                Connect
              </button>
            ) : (
              <span className="shrink-0 rounded-full border border-[#d8ccb8] bg-[#efe4d0] px-3 py-1.5 text-[10px] font-medium text-[#6d6157]">
                Coming soon
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Manual fallback — prominent */}
      <div className="mt-6 rounded-[22px] border border-[#d8ccb8] bg-white/40 p-5">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#ffb55c]/15">
            <Link2 className="h-4 w-4 text-[#ffb55c]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#2b221d]">Manual link import</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6d6157]">
              You can always paste links directly in the Import Pass — no connector needed. This works with any platform.
            </p>
            <Link
              href="/onboarding/import"
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#ff8fc7] hover:underline"
            >
              Go to Import Pass <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
