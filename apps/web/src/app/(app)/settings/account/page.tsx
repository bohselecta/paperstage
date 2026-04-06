"use client";

import { useState } from "react";
import { User, Mail, Phone, Key, Check, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function SettingsAccountPage() {
  const [handle, setHandle] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  function saveProfile() {
    // In production, server action to Supabase
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Account</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Manage your profile and security.</p>

      {/* Settings nav */}
      <div className="mt-4 flex gap-2 border-b border-[#d8ccb8] pb-4">
        <Link href="/settings/account" className="rounded-lg bg-white/70 px-3 py-1.5 text-sm font-medium text-[#2b221d] shadow-sm">Account</Link>
        <Link href="/settings/connections" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Connections</Link>
        <Link href="/settings/moderation" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Safety</Link>
      </div>

      <div className="mt-6 space-y-6">
        {/* Profile */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <User className="h-4 w-4 text-[#6d6157]" /> Profile
          </h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Handle</label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#a89c90]">@</span>
                <input
                  value={handle}
                  onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                  placeholder="yourname"
                  className="w-full rounded-xl border border-[#d8ccb8] bg-white/80 py-2.5 pl-7 pr-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
                />
              </div>
              <p className="mt-1 text-[10px] text-[#a89c90]">Letters, numbers, hyphens. This is your portal URL.</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Display name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="How others see you"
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
            <button
              onClick={saveProfile}
              className="inline-flex items-center gap-2 rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              {profileSaved ? <Check className="h-3.5 w-3.5" /> : null}
              {profileSaved ? "Saved!" : "Save profile"}
            </button>
          </div>
        </section>

        {/* Email */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Mail className="h-4 w-4 text-[#6d6157]" /> Email
          </h2>
          <p className="mt-2 text-sm text-[#6d6157]">
            Your email is tied to your sign-in method. To change it, update your Supabase auth settings.
          </p>
        </section>

        {/* Phone verification */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Phone className="h-4 w-4 text-[#6d6157]" /> Phone verification
          </h2>
          <div className="mt-3 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-[#ffb55c]" />
            <span className="text-sm text-[#6d6157]">Not verified</span>
          </div>
          <p className="mt-2 text-xs text-[#a89c90]">
            Phone verification unlocks the Import Pass. You can verify during onboarding.
          </p>
        </section>

        {/* Password */}
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Key className="h-4 w-4 text-[#6d6157]" /> Password
          </h2>
          <p className="mt-2 text-xs text-[#6d6157]">Change your account password.</p>
          <button className="mt-3 rounded-full border border-[#d8ccb8] bg-white/60 px-4 py-2.5 text-sm text-[#6d6157] transition hover:bg-white/80">
            Change password
          </button>
        </section>
      </div>
    </div>
  );
}
