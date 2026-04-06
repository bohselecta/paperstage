import Link from "next/link";
import { Plus, FileText, Lightbulb, RotateCcw, Package, PencilLine, ArrowRight } from "lucide-react";

// In production, drafts are fetched from Supabase.
export default function WorkspacePage() {
  const drafts: { id: string; title: string; mode: string; updatedAt: string }[] = [];

  const modeConfig: Record<string, { icon: typeof Lightbulb; color: string; label: string }> = {
    idea: { icon: Lightbulb, color: "#ffe16a", label: "Idea" },
    rewrite: { icon: RotateCcw, color: "#ffb55c", label: "Rewrite" },
    release: { icon: Package, color: "#ff8fc7", label: "Release" },
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#2b221d]">Workspace</h1>
          <p className="mt-1 text-sm text-[#6d6157]">Where your next release takes shape.</p>
        </div>
        <Link
          href="/workspace/drafts/new"
          className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
        >
          <Plus className="h-4 w-4" /> New draft
        </Link>
      </div>

      {drafts.length === 0 ? (
        <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-8 sm:p-12">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#ffe16a]/20">
              <PencilLine className="h-6 w-6 text-[#b8960a]" />
            </div>
            <h2 className="text-lg font-semibold text-[#2b221d]">Start creating</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6d6157]">
              The Writing Lab has three modes: brainstorm an <strong>Idea</strong>, sharpen a <strong>Rewrite</strong>, or package a <strong>Release</strong>. Each mode has AI tools built for that stage.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Link
                href="/workspace/drafts/new"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
              >
                <Plus className="h-4 w-4" /> Create your first draft
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {Object.entries(modeConfig).map(([key, { icon: Icon, color, label }]) => (
                <div key={key} className="rounded-xl border border-[#d8ccb8] bg-white/40 p-3 text-left">
                  <div className="mb-1.5 grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${color}30` }}>
                    <Icon className="h-3.5 w-3.5" style={{ color }} />
                  </div>
                  <div className="text-xs font-medium text-[#2b221d]">{label}</div>
                  <div className="mt-0.5 text-[10px] leading-relaxed text-[#6d6157]">
                    {key === "idea" && "Brainstorm titles, hooks, directions."}
                    {key === "rewrite" && "Make material sharper or shorter."}
                    {key === "release" && "Package work for Suno and sharing."}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {drafts.map((d) => {
            const config = modeConfig[d.mode] ?? { icon: FileText, color: "#d8ccb8", label: d.mode };
            const Icon = config.icon;
            return (
              <Link
                key={d.id}
                href={`/workspace/drafts/${d.id}`}
                className="group flex items-center gap-3 rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4 transition hover:border-[#ff8fc7]/40 hover:bg-white/70"
              >
                <div
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: `${config.color}25` }}
                >
                  <Icon className="h-4 w-4" style={{ color: config.color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-[#2b221d]">{d.title || "Untitled"}</div>
                  <div className="mt-0.5 text-xs text-[#6d6157]">
                    <span className="font-medium" style={{ color: config.color }}>{config.label}</span>
                    <span className="mx-1.5">·</span>
                    {d.updatedAt}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#d8ccb8] transition group-hover:text-[#6d6157]" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
