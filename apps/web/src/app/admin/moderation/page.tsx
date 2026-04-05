import { Shield, AlertTriangle, CheckCircle, Clock } from "lucide-react";

export default function AdminModerationPage() {
  return (
    <div className="min-h-screen bg-[#f4ecdd]">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-red-50">
            <Shield className="h-5 w-5 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-[#2b221d]">Moderation Queue</h1>
            <p className="text-sm text-[#6d6157]">Review reported content and user actions.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4 text-center">
            <Clock className="mx-auto h-5 w-5 text-amber-500" />
            <div className="mt-1 text-xl font-semibold text-[#2b221d]">0</div>
            <div className="text-xs text-[#6d6157]">Pending</div>
          </div>
          <div className="rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4 text-center">
            <AlertTriangle className="mx-auto h-5 w-5 text-red-400" />
            <div className="mt-1 text-xl font-semibold text-[#2b221d]">0</div>
            <div className="text-xs text-[#6d6157]">Open</div>
          </div>
          <div className="rounded-[18px] border border-[#d8ccb8] bg-white/50 p-4 text-center">
            <CheckCircle className="mx-auto h-5 w-5 text-[#8ddfd1]" />
            <div className="mt-1 text-xl font-semibold text-[#2b221d]">0</div>
            <div className="text-xs text-[#6d6157]">Resolved</div>
          </div>
        </div>

        {/* Queue */}
        <div className="mt-8 rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-16 text-center">
          <Shield className="mx-auto h-6 w-6 text-[#d8ccb8]" />
          <p className="mt-3 text-sm text-[#6d6157]">No reports in the queue.</p>
          <p className="mt-1 text-xs text-[#6d6157]">Reported posts, comments, and users will appear here for review.</p>
        </div>
      </div>
    </div>
  );
}
