import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-[#f4ecdd]">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <Link href="/feed" className="mb-6 inline-flex items-center gap-1 text-sm text-[#6d6157] hover:text-[#2b221d]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Feed
        </Link>

        {/* Post content placeholder — fetched from Supabase in production */}
        <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-6">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-[#efe4d0]" />
            <div>
              <div className="text-sm font-medium text-[#2b221d]">Creator</div>
              <div className="text-xs text-[#6d6157]">Post {id}</div>
            </div>
          </div>
          <div className="mt-4 rounded-[18px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
            <p className="text-sm text-[#6d6157]">Post content loads from the database.</p>
          </div>
        </div>

        {/* Comments section */}
        <div className="mt-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#2b221d]">
            <MessageCircle className="h-4 w-4" /> Comments
          </h2>
          <div className="mt-3 rounded-[18px] border border-[#d8ccb8] bg-white/40 p-4">
            <textarea
              placeholder="Add a comment…"
              rows={2}
              className="w-full resize-none bg-transparent text-sm text-[#2b221d] outline-none"
            />
            <div className="mt-2 flex justify-end">
              <button className="rounded-full bg-[#ff8fc7] px-4 py-1.5 text-xs font-medium text-[#2a231e] shadow-sm">
                Comment
              </button>
            </div>
          </div>
          <div className="mt-4 rounded-[18px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
            <p className="text-sm text-[#6d6157]">No comments yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
