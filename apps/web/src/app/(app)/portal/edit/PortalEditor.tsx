"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Palette, Type, Image, Star, ExternalLink, Check } from "lucide-react";

const themePresets = [
  { lane: "Nightclub Clean", bg: "#111318", accent: "#6E7BFF", tone: "Sleek, dramatic" },
  { lane: "Soft Neon", bg: "#13161D", accent: "#D06BFF", tone: "Playful, luminous" },
  { lane: "Film Grain Warm", bg: "#171412", accent: "#C48A5A", tone: "Analog, intimate" },
  { lane: "Chrome Pop", bg: "#111419", accent: "#B6C7FF", tone: "Polished, synthetic" },
  { lane: "Velvet Dark", bg: "#151019", accent: "#E05FB0", tone: "Lush, moody" },
  { lane: "Bright Minimal", bg: "#F5F6F8", accent: "#3B5BFF", tone: "Crisp, modern" },
];

export default function PortalEditor() {
  const [selectedTheme, setSelectedTheme] = useState("Nightclub Clean");
  const [accentHex, setAccentHex] = useState("#6E7BFF");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);

  const currentTheme = themePresets.find((t) => t.lane === selectedTheme) ?? themePresets[0]!;
  const isLight = currentTheme.bg === "#F5F6F8";

  function handleSave() {
    // In production, persists to Supabase
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* Controls */}
      <div className="space-y-6">
        {/* Profile */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Type className="h-4 w-4 text-[#6d6157]" /> Profile
          </h3>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Display name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="How visitors see you"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-[#6d6157]">Bio</label>
                <span className="text-[10px] text-[#a89c90]">{bio.length}/200</span>
              </div>
              <textarea
                value={bio}
                onChange={(e) => e.target.value.length <= 200 && setBio(e.target.value)}
                placeholder="A few words about your work"
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm leading-relaxed text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Image className="h-4 w-4 text-[#6d6157]" /> Media
          </h3>
          <p className="mt-1 text-xs text-[#6d6157]">Upload images for your portal header.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="cursor-pointer rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center transition hover:border-[#ff8fc7]/40 hover:bg-white/50">
              <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-[#efe4d0]">
                <Image className="h-4 w-4 text-[#6d6157]" />
              </div>
              <p className="text-xs font-medium text-[#2b221d]">Avatar</p>
              <p className="mt-0.5 text-[10px] text-[#6d6157]">Square, 400px+</p>
            </div>
            <div className="cursor-pointer rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center transition hover:border-[#ff8fc7]/40 hover:bg-white/50">
              <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-[#efe4d0]">
                <Image className="h-4 w-4 text-[#6d6157]" />
              </div>
              <p className="text-xs font-medium text-[#2b221d]">Banner</p>
              <p className="mt-0.5 text-[10px] text-[#6d6157]">Wide, 1200×400+</p>
            </div>
          </div>
        </section>

        {/* Theme */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Palette className="h-4 w-4 text-[#6d6157]" /> Theme
          </h3>
          <p className="mt-1 text-xs text-[#6d6157]">Choose a mood for your portal. You can customize the accent color.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {themePresets.map((t) => (
              <button
                key={t.lane}
                onClick={() => {
                  setSelectedTheme(t.lane);
                  setAccentHex(t.accent);
                }}
                className={`group relative flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition ${
                  selectedTheme === t.lane
                    ? "border-[#ff8fc7] bg-[#ff8fc7]/10 ring-1 ring-[#ff8fc7]/20"
                    : "border-[#d8ccb8] bg-white/40 hover:bg-white/60"
                }`}
              >
                {selectedTheme === t.lane && (
                  <div className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-[#ff8fc7]">
                    <Check className="h-2.5 w-2.5 text-white" />
                  </div>
                )}
                <div className="flex h-8 w-full items-end rounded-lg px-1.5 pb-1" style={{ background: t.bg }}>
                  <div className="h-1.5 w-6 rounded-full" style={{ background: t.accent }} />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-[#2b221d]">{t.lane}</div>
                  <div className="text-[9px] text-[#6d6157]">{t.tone}</div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-xs font-medium text-[#6d6157]">Accent color</label>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="color"
                value={accentHex}
                onChange={(e) => setAccentHex(e.target.value)}
                className="h-9 w-9 cursor-pointer rounded-lg border border-[#d8ccb8]"
              />
              <input
                type="text"
                value={accentHex}
                onChange={(e) => {
                  const v = e.target.value;
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setAccentHex(v);
                }}
                maxLength={7}
                className="w-24 rounded-lg border border-[#d8ccb8] bg-white/80 px-2 py-1.5 text-sm font-mono text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Star className="h-4 w-4 text-[#6d6157]" /> Featured works
          </h3>
          <p className="mt-1 text-xs text-[#6d6157]">Highlight your best work at the top of your portal.</p>
          <div className="mt-4 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center">
            <p className="text-xs text-[#6d6157]">Import works first, then select up to 4 to feature.</p>
            <Link
              href="/library"
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#ff8fc7] hover:underline"
            >
              Go to library
            </Link>
          </div>
        </section>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex-1 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
          >
            {saved ? "Saved!" : "Save changes"}
          </button>
          <Link
            href="/arivale"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d8ccb8] bg-white/60 px-4 py-3.5 text-sm text-[#6d6157] transition hover:bg-white/80"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Preview
          </Link>
        </div>
      </div>

      {/* Live Preview */}
      <div className="order-first lg:order-last">
        <div className="sticky top-20">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6d6157]">
            <Eye className="h-3.5 w-3.5" /> Live preview
          </div>
          <div
            className="overflow-hidden rounded-[22px] border border-[#d8ccb8] shadow-sm"
            style={{ background: currentTheme.bg }}
          >
            {/* Banner */}
            <div className="h-20" style={{ background: `linear-gradient(160deg, ${currentTheme.bg}, ${accentHex}25)` }} />
            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl text-sm font-bold"
                  style={{ background: isLight ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.06)", color: accentHex }}
                >
                  {(displayName || "Y")[0]?.toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: isLight ? "#111" : "#fff" }}>
                    {displayName || "Your name"}
                  </div>
                  <div className="text-[10px]" style={{ color: isLight ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.4)" }}>
                    @handle
                  </div>
                </div>
              </div>
              {bio && (
                <p
                  className="mt-2 text-[10px] leading-relaxed"
                  style={{ color: isLight ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.5)" }}
                >
                  {bio.slice(0, 80)}{bio.length > 80 ? "…" : ""}
                </p>
              )}
              {/* Work cards preview */}
              <div className="mt-3 space-y-1.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg p-2"
                    style={{ background: isLight ? "rgba(0,0,0,0.02)" : "rgba(255,255,255,0.04)" }}
                  >
                    <div className="h-6 w-6 rounded" style={{ background: `${accentHex}20` }} />
                    <div className="flex-1">
                      <div className="h-2 w-16 rounded-full" style={{ background: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.1)" }} />
                      <div className="mt-1 h-1.5 w-24 rounded-full" style={{ background: isLight ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.05)" }} />
                    </div>
                  </div>
                ))}
              </div>
              {/* Accent bar */}
              <div className="mt-3 flex justify-center">
                <div className="h-1 w-10 rounded-full" style={{ background: accentHex }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
