import Link from "next/link";
import { VolumeX, Ban, Flag, Shield } from "lucide-react";

export default function SettingsModerationPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Safety</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Control who you see and report problems.</p>

      {/* Settings nav */}
      <div className="mt-4 flex gap-2 border-b border-[#d8ccb8] pb-4">
        <Link href="/settings/account" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Account</Link>
        <Link href="/settings/connections" className="rounded-lg px-3 py-1.5 text-sm text-[#6d6157] hover:bg-white/50">Connections</Link>
        <Link href="/settings/moderation" className="rounded-lg bg-white/70 px-3 py-1.5 text-sm font-medium text-[#2b221d] shadow-sm">Safety</Link>
      </div>

      <div className="mt-6 space-y-6">
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <VolumeX className="h-4 w-4 text-[#6d6157]" /> Muted accounts
          </h2>
          <p className="mt-1 text-xs text-[#a89c90]">Muted creators won&apos;t appear in your feed.</p>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-xs text-[#6d6157]">No muted accounts. You can mute from anyone&apos;s profile or post.</p>
          </div>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Ban className="h-4 w-4 text-[#6d6157]" /> Blocked users
          </h2>
          <p className="mt-1 text-xs text-[#a89c90]">Blocked users can&apos;t see your portal or interact with your posts.</p>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-xs text-[#6d6157]">No blocked users.</p>
          </div>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Flag className="h-4 w-4 text-[#6d6157]" /> Report history
          </h2>
          <p className="mt-1 text-xs text-[#a89c90]">Posts and accounts you&apos;ve reported.</p>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-xs text-[#6d6157]">No reports filed. Reports are reviewed by the moderation team.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
