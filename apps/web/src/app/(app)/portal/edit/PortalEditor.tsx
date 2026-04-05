"use client";

import { useState } from "react";
import { Eye, Palette, Type, Image, Star } from "lucide-react";

const themePresets = [
  { lane: "Nightclub Clean", bg: "#111318", accent: "#6E7BFF" },
  { lane: "Soft Neon", bg: "#13161D", accent: "#D06BFF" },
  { lane: "Film Grain Warm", bg: "#171412", accent: "#C48A5A" },
  { lane: "Chrome Pop", bg: "#111419", accent: "#B6C7FF" },
  { lane: "Velvet Dark", bg: "#151019", accent: "#E05FB0" },
  { lane: "Bright Minimal", bg: "#F5F6F8", accent: "#3B5BFF" },
];

export default function PortalEditor() {
  const [selectedTheme, setSelectedTheme] = useState("Nightclub Clean");
  const [accentHex, setAccentHex] = useState("#6E7BFF");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");

  const currentTheme = themePresets.find((t) => t.lane === selectedTheme) ?? themePresets[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* Controls */}
      <div className="space-y-6">
        {/* Profile */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Type className="h-4 w-4" /> Profile
          </h3>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Display name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="A few words about your work"
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Image className="h-4 w-4" /> Media
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center">
              <p className="text-xs text-[#6d6157]">Avatar upload</p>
            </div>
            <div className="rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center">
              <p className="text-xs text-[#6d6157]">Banner upload</p>
            </div>
          </div>
        </section>

        {/* Theme */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Palette className="h-4 w-4" /> Theme
          </h3>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {themePresets.map((t) => (
              <button
                key={t.lane}
                onClick={() => {
                  setSelectedTheme(t.lane);
                  setAccentHex(t.accent);
                }}
                className={`group flex flex-col items-center gap-1.5 rounded-xl border p-2.5 transition ${
                  selectedTheme === t.lane
                    ? "border-[#ff8fc7] bg-[#ff8fc7]/10"
                    : "border-[#d8ccb8] bg-white/40 hover:bg-white/60"
                }`}
              >
                <div className="h-8 w-8 rounded-lg" style={{ background: t.bg }}>
                  <div className="mt-5 mx-auto h-2 w-4 rounded-full" style={{ background: t.accent }} />
                </div>
                <span className="text-[9px] leading-tight text-[#6d6157]">{t.lane.split(" ")[0]}</span>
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
                onChange={(e) => setAccentHex(e.target.value)}
                maxLength={7}
                className="w-24 rounded-lg border border-[#d8ccb8] bg-white/80 px-2 py-1.5 text-sm font-mono text-[#2b221d] outline-none"
              />
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Star className="h-4 w-4" /> Featured works
          </h3>
          <div className="mt-4 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-8 text-center">
            <p className="text-xs text-[#6d6157]">Select works from your library to feature on your portal.</p>
          </div>
        </section>

        <button className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]">
          Save changes
        </button>
      </div>

      {/* Preview */}
      <div className="order-first lg:order-last">
        <div className="sticky top-24">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6d6157]">
            <Eye className="h-3.5 w-3.5" /> Preview
          </div>
          <div
            className="overflow-hidden rounded-[22px] border border-[#d8ccb8] shadow-sm"
            style={{ background: currentTheme.bg }}
          >
            {/* Mini banner */}
            <div className="h-16" style={{ background: `linear-gradient(135deg, ${currentTheme.bg}, ${accentHex}30)` }} />
            <div className="p-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg" style={{ background: "rgba(255,255,255,0.08)" }} />
                <div>
                  <div className="text-xs font-medium" style={{ color: currentTheme.bg === "#F5F6F8" ? "#111" : "#fff" }}>
                    {displayName || "Your name"}
                  </div>
                  <div className="text-[10px]" style={{ color: currentTheme.bg === "#F5F6F8" ? "#666" : "rgba(255,255,255,0.5)" }}>
                    {bio ? bio.slice(0, 40) + (bio.length > 40 ? "…" : "") : "Your bio"}
                  </div>
                </div>
              </div>
              <div className="mt-3 h-12 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.06)" }} />
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="h-8 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }} />
                <div className="h-8 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }} />
              </div>
              <div className="mt-3 flex justify-center">
                <div className="h-1.5 w-12 rounded-full" style={{ background: accentHex }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
