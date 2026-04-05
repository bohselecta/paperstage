import Link from "next/link";
import { Plus, FileText, Lightbulb, RotateCcw, Package } from "lucide-react";

// In production, drafts are fetched from Supabase.
export default function WorkspacePage() {
  const drafts: { id: string; title: string; mode: string; updatedAt: string }[] = [];

  const modeIcons: Record<string, typeof Lightbulb> = {
    idea: Lightbulb,
    rewrite: RotateCcw,
    release: Package,
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#2b221d]">Workspace</h1>
          <p className="mt-1 text-sm text-[#6d6157]">Your drafts and works in progress.</p>
        </div>
        <Link
          href="/workspace/drafts/new"
          className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
        >
          <Plus className="h-4 w-4" /> New draft
        </Link>
      </div>

      {/* Mode filter pills */}
      <div className="mb-6 flex gap-2">
        {["All", "Idea", "Rewrite", "Release"].map((mode) => (
          <button
            key={mode}
            className="rounded-full border border-[#d8ccb8] bg-white/40 px-3 py-1.5 text-xs text-[#6d6157] transition hover:bg-white/60"
          >
            {mode}
          </button>
        ))}
      </div>

      {drafts.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-16 text-center">
          <FileText className="mx-auto h-6 w-6 text-[#d8ccb8]" />
          <p className="mt-3 text-sm text-[#6d6157]">No drafts yet.</p>
          <p className="mt-1 text-xs text-[#6d6157]">
            Start with an idea, rewrite existing material, or prepare a release.
          </p>
          <Link
            href="/workspace/drafts/new"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
          >
            <Plus className="h-4 w-4" /> Create your first draft
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {drafts.map((d) => {
            const Icon = modeIcons[d.mode] ?? FileText;
            return (
              <Link
                key={d.id}
                href={`/workspace/drafts/${d.id}`}
                className="flex items-center gap-3 rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4 transition hover:border-[#ff8fc7]/40"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#efe4d0]">
                  <Icon className="h-4 w-4 text-[#6d6157]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-[#2b221d]">{d.title || "Untitled"}</div>
                  <div className="text-xs text-[#6d6157]">{d.mode} · {d.updatedAt}</div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
