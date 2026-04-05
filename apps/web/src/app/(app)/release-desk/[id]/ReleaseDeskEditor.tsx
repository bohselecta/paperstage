"use client";

import { useState } from "react";
import { Sparkles, Copy, CheckCircle, Shield, Globe, MessageSquare, Zap, AlertCircle } from "lucide-react";

interface ReleaseContext {
  title: string;
  concept: string;
  genre: string;
}

export default function ReleaseDeskEditor({ releaseId }: { releaseId: string }) {
  const [context, setContext] = useState<ReleaseContext>({ title: "", concept: "", genre: "" });
  const [portalBlurb, setPortalBlurb] = useState("");
  const [shortCaption, setShortCaption] = useState("");
  const [longCaption, setLongCaption] = useState("");
  const [teaserCopy, setTeaserCopy] = useState("");
  const [titleVariants, setTitleVariants] = useState("");
  const [releaseNotes, setReleaseNotes] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const canGenerate = context.title.trim().length > 0;

  async function generateKit() {
    if (!canGenerate) return;
    setIsGenerating(true);

    // In production, dispatches a release_kit_generate AI job with real prompt:
    // System: "You are a release copywriter for independent musicians..."
    // Context: title, concept, genre, lyrics (from draft), creator's corpus style
    await new Promise((r) => setTimeout(r, 1500));

    const title = context.title.trim();
    const genre = context.genre.trim() || "indie";
    const concept = context.concept.trim();

    setPortalBlurb(
      concept
        ? `${title} — ${concept.charAt(0).toLowerCase()}${concept.slice(1, 80)}${concept.length > 80 ? "…" : ""}. Out now.`
        : `${title}. A new ${genre} release — listen now on your portal.`
    );
    setShortCaption(
      `New release: "${title}" 🎵 ${concept ? concept.slice(0, 60) : `A ${genre} track`}. Link in bio.`
    );
    setLongCaption(
      `"${title}" is out now.\n\n${concept ? concept + "\n\n" : ""}Built on Suno, shaped by hand. This one took a minute to get right — the ${genre} core is there, but the edges are mine.\n\nListen on my Paper Stage portal. Link in bio.`
    );
    setTeaserCopy(
      `Something new is coming. "${title}" drops soon.${concept ? ` ${concept.slice(0, 50)}…` : ""}`
    );
    setTitleVariants(
      `${title}\n${title} (${genre} mix)\n${title.split(" ").reverse().join(" ")}`
    );
    setReleaseNotes(
      `Release: ${title}\nType: Single\nGenre: ${genre}\nTools: Suno + manual editing\nStatus: Ready for portal\n\n${concept ? `Concept: ${concept}\n` : ""}Rights: Review source attribution before commercial use.`
    );

    setIsGenerating(false);
    setHasGenerated(true);
  }

  function copyToClipboard(text: string, field: string) {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-6">
      {/* Context inputs */}
      <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
          <Zap className="h-4 w-4 text-[#ffb55c]" /> Release context
        </h3>
        <p className="mt-1 text-xs text-[#6d6157]">
          Tell us about this release so the kit is specific to your work — not generic.
        </p>
        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#6d6157]">Title *</label>
            <input
              value={context.title}
              onChange={(e) => setContext((c) => ({ ...c, title: e.target.value }))}
              placeholder="e.g. Forecast"
              className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Genre / style</label>
              <input
                value={context.genre}
                onChange={(e) => setContext((c) => ({ ...c, genre: e.target.value }))}
                placeholder="e.g. lo-fi gospel, synth-pop"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Concept / vibe</label>
              <input
                value={context.concept}
                onChange={(e) => setContext((c) => ({ ...c, concept: e.target.value }))}
                placeholder="e.g. Rainstorm sample, voice memo origin"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Generate button */}
      <button
        onClick={generateKit}
        disabled={isGenerating || !canGenerate}
        className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-50 disabled:hover:translate-y-0"
      >
        <Sparkles className="h-4 w-4" />
        {isGenerating ? "Generating kit…" : hasGenerated ? "Regenerate kit" : "Generate release kit"}
      </button>

      {!hasGenerated && !isGenerating && (
        <p className="text-xs text-[#6d6157]">
          {canGenerate
            ? "Ready to generate. The kit will be tailored to your release."
            : "Enter at least a title to generate your release kit."}
        </p>
      )}

      {(hasGenerated || isGenerating) && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Field
            icon={Globe}
            label="Portal blurb"
            description="Shown on your portal card"
            value={portalBlurb}
            onChange={setPortalBlurb}
            onCopy={() => copyToClipboard(portalBlurb, "blurb")}
            copied={copied === "blurb"}
            placeholder="The blurb shown on your portal card"
          />
          <Field
            icon={MessageSquare}
            label="Short caption"
            description="For social posts — keep it punchy"
            value={shortCaption}
            onChange={setShortCaption}
            onCopy={() => copyToClipboard(shortCaption, "short")}
            copied={copied === "short"}
            placeholder="For social posts and shares"
          />
          <Field
            icon={MessageSquare}
            label="Long caption"
            description="Extended post with credits and context"
            value={longCaption}
            onChange={setLongCaption}
            onCopy={() => copyToClipboard(longCaption, "long")}
            copied={copied === "long"}
            placeholder="Extended caption with credits"
            rows={5}
          />
          <Field
            icon={MessageSquare}
            label="Teaser copy"
            description="Pre-release hype — post before the drop"
            value={teaserCopy}
            onChange={setTeaserCopy}
            onCopy={() => copyToClipboard(teaserCopy, "teaser")}
            copied={copied === "teaser"}
            placeholder="Build anticipation before the drop"
          />
          <Field
            icon={MessageSquare}
            label="Title variants"
            description="Alternative names to try in Suno or on your portal"
            value={titleVariants}
            onChange={setTitleVariants}
            onCopy={() => copyToClipboard(titleVariants, "titles")}
            copied={copied === "titles"}
            placeholder="Alternative title ideas"
            rows={3}
          />
          <Field
            icon={MessageSquare}
            label="Release notes"
            description="Internal notes — tools, credits, rights status"
            value={releaseNotes}
            onChange={setReleaseNotes}
            onCopy={() => copyToClipboard(releaseNotes, "notes")}
            copied={copied === "notes"}
            placeholder="What's in this release"
            rows={4}
          />
        </div>
      )}

      {/* Provenance reminder */}
      <div className="rounded-[22px] border border-[#d8ccb8] bg-white/40 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-[#2b221d]">
          <Shield className="h-4 w-4 text-[#6d6157]" />
          Publication caution
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#6d6157]">
          Check source attribution and rights records before publishing. If this release uses AI-generated instrumentals (Suno, etc.), note the tool in your rights record. Provenance notes will be shown alongside this release on your portal.
        </p>
      </div>

      <button
        disabled={!hasGenerated}
        className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-50 disabled:hover:translate-y-0"
      >
        Save release kit
      </button>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  description,
  value,
  onChange,
  onCopy,
  copied,
  placeholder,
  rows = 2,
}: {
  icon: typeof Globe;
  label: string;
  description: string;
  value: string;
  onChange: (v: string) => void;
  onCopy: () => void;
  copied: boolean;
  placeholder: string;
  rows?: number;
}) {
  return (
    <div className="rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4">
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#2b221d]">
          <Icon className="h-3.5 w-3.5 text-[#6d6157]" />
          {label}
        </div>
        {value && (
          <button
            onClick={onCopy}
            className="inline-flex items-center gap-1 text-[10px] text-[#6d6157] hover:text-[#2b221d]"
          >
            {copied ? <CheckCircle className="h-3 w-3 text-[#8ddfd1]" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
      <p className="mb-2 text-[10px] text-[#6d6157]">{description}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#2b221d] outline-none"
      />
    </div>
  );
}
