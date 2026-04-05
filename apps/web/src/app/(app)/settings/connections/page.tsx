import { Youtube, Instagram, Clock } from "lucide-react";

const connectors = [
  {
    name: "YouTube",
    icon: Youtube,
    status: "available" as const,
    description: "Import your videos and channel data.",
  },
  {
    name: "TikTok",
    icon: Clock,
    status: "staged" as const,
    description: "Awaiting platform approval. You can add links manually.",
  },
  {
    name: "Instagram",
    icon: Instagram,
    status: "staged" as const,
    description: "Awaiting platform approval. You can add links manually.",
  },
];

export default function SettingsConnectionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Connections</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Manage your connected platforms.</p>

      <div className="mt-8 space-y-4">
        {connectors.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-4 rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#efe4d0]">
              <c.icon className="h-5 w-5 text-[#6d6157]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-[#2b221d]">{c.name}</div>
              <div className="text-xs text-[#6d6157]">{c.description}</div>
            </div>
            {c.status === "available" ? (
              <button className="shrink-0 rounded-full bg-[#ff8fc7] px-4 py-2 text-xs font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]">
                Connect
              </button>
            ) : (
              <span className="shrink-0 rounded-full bg-[#efe4d0] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide text-[#6d6157]">
                Coming soon
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-[#6d6157]">
        You can always import content via manual links, even when connectors are unavailable.
      </p>
    </div>
  );
}
