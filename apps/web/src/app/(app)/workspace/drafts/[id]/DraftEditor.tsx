"use client";

import { useState } from "react";
import { Lightbulb, RotateCcw, Package, Sparkles, Save, ArrowRight, Check, Copy } from "lucide-react";
import Link from "next/link";

type Mode = "idea" | "rewrite" | "release";

const modes: { key: Mode; label: string; icon: typeof Lightbulb; description: string; color: string }[] = [
  { key: "idea", label: "Idea", icon: Lightbulb, description: "Brainstorm concepts, titles, vibes, hooks, and directions.", color: "#ffe16a" },
  { key: "rewrite", label: "Rewrite", icon: RotateCcw, description: "Make existing material sharper, shorter, or more on-brand.", color: "#ffb55c" },
  { key: "release", label: "Release", icon: Package, description: "Package work for Suno handoff, portal, and sharing.", color: "#ff8fc7" },
];

export default function DraftEditor({ draftId }: { draftId: string }) {
  const [mode, setMode] = useState<Mode>("idea");
  const [title, setTitle] = useState("");
  const [concept, setConcept] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [stylePrompt, setStylePrompt] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleSave() {
    // In production, persists to Supabase via server action
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleAiAction(action: string) {
    setIsGenerating(true);
    // In production, dispatches to AI job queue
    await new Promise((r) => setTimeout(r, 1200));
    setAiOutput(`[AI ${action} result — editable by you]\n\nGenerated from your ${mode === "idea" ? "concept" : mode === "rewrite" ? "original material" : "release content"} using corpus-aware AI. Edit freely — this is your starting point.`);
    setIsGenerating(false);
  }

  function copyOutput() {
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const currentMode = modes.find((m) => m.key === mode)!;

  return (
    <div>
      {/* Mode selector */}
      <div className="mb-4 flex gap-2">
        {modes.map((m) => (
          <button
            key={m.key}
            onClick={() => setMode(m.key)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              mode === m.key
                ? "border-transparent font-medium text-[#2b221d]"
                : "border-[#d8ccb8] bg-white/40 text-[#6d6157] hover:bg-white/60"
            }`}
            style={mode === m.key ? { background: `${m.color}25`, borderColor: `${m.color}50` } : undefined}
          >
            <m.icon className="h-3.5 w-3.5" />
            {m.label}
          </button>
        ))}
      </div>

      {/* Mode description */}
      <div
        className="mb-6 rounded-xl px-3 py-2 text-xs text-[#6d6157]"
        style={{ background: `${currentMode.color}10` }}
      >
        {currentMode.description}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input side */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6d6157]">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Working title"
              className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
            />
          </div>

          {(mode === "idea" || mode === "release") && (
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Concept / direction</label>
              <textarea
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="What's the vibe? What are you going for?"
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-[#6d6157]">
                {mode === "idea" ? "Starting lyrics / notes" : mode === "rewrite" ? "Original material" : "Lyrics"}
              </label>
              <span className="text-[10px] text-[#a89c90]">{lyrics.length > 0 ? `${lyrics.length} chars` : ""}</span>
            </div>
            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              placeholder={mode === "rewrite" ? "Paste the material you want to improve" : "Write or paste lyrics here"}
              rows={8}
              className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm leading-relaxed text-[#2b221d] outline-none focus:border-[#ff8fc7]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6d6157]">Style prompt for Suno</label>
            <textarea
              value={stylePrompt}
              onChange={(e) => setStylePrompt(e.target.value)}
              placeholder="Genre, mood, instruments, tempo — this goes to Suno"
              rows={2}
              className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
            />
          </div>

          {/* AI actions — clear what each does */}
          <div>
            <p className="mb-2 text-xs font-medium text-[#6d6157]">AI tools</p>
            <div className="flex flex-wrap gap-2">
              {mode === "idea" && (
                <>
                  <AiButton label="Generate titles" onClick={() => handleAiAction("title generation")} loading={isGenerating} />
                  <AiButton label="Generate hooks" onClick={() => handleAiAction("hook generation")} loading={isGenerating} />
                  <AiButton label="Idea seeds" onClick={() => handleAiAction("idea seeds")} loading={isGenerating} />
                </>
              )}
              {mode === "rewrite" && (
                <>
                  <AiButton label="Sharpen" onClick={() => handleAiAction("sharpen")} loading={isGenerating} />
                  <AiButton label="Shorten" onClick={() => handleAiAction("shorten")} loading={isGenerating} />
                  <AiButton label="Tone shift" onClick={() => handleAiAction("tone shift")} loading={isGenerating} />
                  <AiButton label="Alt version" onClick={() => handleAiAction("alternate version")} loading={isGenerating} />
                </>
              )}
              {mode === "release" && (
                <>
                  <AiButton label="Compress style prompt" onClick={() => handleAiAction("style prompt compression")} loading={isGenerating} />
                  <AiButton label="Generate captions" onClick={() => handleAiAction("caption generation")} loading={isGenerating} />
                </>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
              {saved ? "Saved!" : "Save draft"}
            </button>
            {mode === "release" && (
              <Link
                href={`/release-desk/${draftId}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#d8ccb8] bg-white/60 px-4 py-2.5 text-sm font-medium text-[#51463e] transition hover:bg-white/80"
              >
                Release Desk <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* AI output side */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-[#6d6157]">AI output</span>
            {aiOutput && (
              <button
                onClick={copyOutput}
                className="inline-flex items-center gap-1 text-[10px] text-[#6d6157] hover:text-[#2b221d]"
              >
                {copied ? <Check className="h-3 w-3 text-[#8ddfd1]" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy all"}
              </button>
            )}
          </div>
          <div className="min-h-[300px] rounded-[22px] border border-[#d8ccb8] bg-white/50 p-4">
            {isGenerating ? (
              <div className="flex items-center gap-2 text-sm text-[#6d6157]">
                <Sparkles className="h-4 w-4 animate-pulse text-[#ff8fc7]" />
                Generating…
              </div>
            ) : aiOutput ? (
              <textarea
                value={aiOutput}
                onChange={(e) => setAiOutput(e.target.value)}
                className="h-full min-h-[280px] w-full resize-none bg-transparent text-sm leading-relaxed text-[#2b221d] outline-none"
              />
            ) : (
              <div className="flex h-[280px] items-center justify-center">
                <div className="text-center">
                  <Sparkles className="mx-auto h-5 w-5 text-[#d8ccb8]" />
                  <p className="mt-2 text-sm text-[#6d6157]">
                    Use an AI tool on the left to generate output here.
                  </p>
                  <p className="mt-1 text-xs text-[#a89c90]">
                    Results are always editable.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AiButton({ label, onClick, loading }: { label: string; onClick: () => void; loading: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#d8ccb8] bg-white/50 px-3 py-1.5 text-xs text-[#6d6157] transition hover:border-[#ff8fc7]/40 hover:bg-white/70 disabled:opacity-50"
    >
      <Sparkles className="h-3 w-3" />
      {label}
    </button>
  );
}
