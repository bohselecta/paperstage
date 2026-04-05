import { VolumeX, Ban, Flag } from "lucide-react";

export default function SettingsModerationPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Safety</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Manage muted accounts, blocked users, and your report history.</p>

      <div className="mt-8 space-y-6">
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <VolumeX className="h-4 w-4" /> Muted accounts
          </h2>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-sm text-[#6d6157]">No muted accounts.</p>
          </div>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Ban className="h-4 w-4" /> Blocked users
          </h2>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-sm text-[#6d6157]">No blocked users.</p>
          </div>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Flag className="h-4 w-4" /> Report history
          </h2>
          <div className="mt-3 rounded-xl border border-dashed border-[#d8ccb8] bg-white/30 px-4 py-6 text-center">
            <p className="text-sm text-[#6d6157]">No reports filed.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
