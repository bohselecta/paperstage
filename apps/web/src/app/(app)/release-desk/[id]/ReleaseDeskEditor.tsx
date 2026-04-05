"use client";

import { useState } from "react";
import { Sparkles, Copy, CheckCircle, Shield, Globe, MessageSquare } from "lucide-react";

export default function ReleaseDeskEditor({ releaseId }: { releaseId: string }) {
  const [portalBlurb, setPortalBlurb] = useState("");
  const [shortCaption, setShortCaption] = useState("");
  const [longCaption, setLongCaption] = useState("");
  const [teaserCopy, setTeaserCopy] = useState("");
  const [titleVariants, setTitleVariants] = useState("");
  const [releaseNotes, setReleaseNotes] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function generateKit() {
    setIsGenerating(true);
    // In production, dispatches a release_kit_generate AI job
    await new Promise((r) => setTimeout(r, 1500));
    setPortalBlurb("A polished blurb for your portal card. [AI-generated — edit freely]");
    setShortCaption("Short caption for social sharing. [Edit this]");
    setLongCaption("Extended caption with context, credits, and links. [Edit this]");
    setTeaserCopy("Teaser line to build anticipation. [Edit this]");
    setTitleVariants("Title Variant A\nTitle Variant B\nTitle Variant C");
    setReleaseNotes("Release notes describing what's in this release. [Edit this]");
    setIsGenerating(false);
  }

  function copyToClipboard(text: string, field: string) {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-6">
      {/* Generate button */}
      <button
        onClick={generateKit}
        disabled={isGenerating}
        className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60"
      >
        <Sparkles className="h-4 w-4" />
        {isGenerating ? "Generating kit…" : "Generate release kit"}
      </button>

      <div className="grid gap-4 lg:grid-cols-2">
        <Field
          icon={Globe}
          label="Portal blurb"
          value={portalBlurb}
          onChange={setPortalBlurb}
          onCopy={() => copyToClipboard(portalBlurb, "blurb")}
          copied={copied === "blurb"}
          placeholder="The blurb shown on your portal card"
        />
        <Field
          icon={MessageSquare}
          label="Short caption"
          value={shortCaption}
          onChange={setShortCaption}
          onCopy={() => copyToClipboard(shortCaption, "short")}
          copied={copied === "short"}
          placeholder="For social posts and shares"
        />
        <Field
          icon={MessageSquare}
          label="Long caption"
          value={longCaption}
          onChange={setLongCaption}
          onCopy={() => copyToClipboard(longCaption, "long")}
          copied={copied === "long"}
          placeholder="Extended caption with credits"
          rows={4}
        />
        <Field
          icon={MessageSquare}
          label="Teaser copy"
          value={teaserCopy}
          onChange={setTeaserCopy}
          onCopy={() => copyToClipboard(teaserCopy, "teaser")}
          copied={copied === "teaser"}
          placeholder="Build anticipation before the drop"
        />
        <Field
          icon={MessageSquare}
          label="Title variants"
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
          value={releaseNotes}
          onChange={setReleaseNotes}
          onCopy={() => copyToClipboard(releaseNotes, "notes")}
          copied={copied === "notes"}
          placeholder="What's in this release"
          rows={3}
        />
      </div>

      {/* Provenance reminder */}
      <div className="rounded-[22px] border border-[#d8ccb8] bg-white/40 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-[#2b221d]">
          <Shield className="h-4 w-4 text-[#6d6157]" />
          Publication caution
        </div>
        <p className="mt-1 text-xs text-[#6d6157]">
          Check source attribution and rights records before publishing. Provenance notes will be shown alongside this release.
        </p>
      </div>

      <button className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]">
        Save release kit
      </button>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  onCopy,
  copied,
  placeholder,
  rows = 2,
}: {
  icon: typeof Globe;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onCopy: () => void;
  copied: boolean;
  placeholder: string;
  rows?: number;
}) {
  return (
    <div className="rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#6d6157]">
          <Icon className="h-3.5 w-3.5" />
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
