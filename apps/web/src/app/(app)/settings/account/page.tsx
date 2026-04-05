import { User, Mail, Phone, Key } from "lucide-react";

export default function SettingsAccountPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#2b221d]">Account</h1>
      <p className="mt-1 text-sm text-[#6d6157]">Profile and authentication settings.</p>

      <div className="mt-8 space-y-6">
        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <User className="h-4 w-4" /> Profile
          </h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Handle</label>
              <input
                placeholder="your-handle"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Display name</label>
              <input
                placeholder="Your Name"
                className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6d6157]">Bio</label>
              <textarea
                placeholder="A few words about your work"
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7]"
              />
            </div>
            <button className="rounded-full bg-[#ff8fc7] px-4 py-2.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]">
              Save profile
            </button>
          </div>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Mail className="h-4 w-4" /> Email
          </h2>
          <p className="mt-2 text-xs text-[#6d6157]">Your email is managed through your auth provider.</p>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Phone className="h-4 w-4" /> Phone verification
          </h2>
          <p className="mt-2 text-xs text-[#6d6157]">Phone verification status appears here.</p>
        </section>

        <section className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <Key className="h-4 w-4" /> Password
          </h2>
          <button className="mt-3 rounded-full border border-[#d8ccb8] bg-white/60 px-4 py-2 text-sm text-[#6d6157] transition hover:bg-white/80">
            Change password
          </button>
        </section>
      </div>
    </div>
  );
}
