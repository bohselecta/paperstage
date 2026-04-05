import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

export default async function CollectionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <Link href="/library" className="mb-4 inline-flex items-center gap-1 text-sm text-[#6d6157] hover:text-[#2b221d]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Library
      </Link>
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ffb55c]/20">
          <FolderOpen className="h-5 w-5 text-[#ffb55c]" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-[#2b221d]">Collection</h1>
          <p className="text-sm text-[#6d6157]">ID: {id}</p>
        </div>
      </div>
      <div className="mt-8 rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-12 text-center">
        <p className="text-sm text-[#6d6157]">Works in this collection will appear here.</p>
      </div>
    </div>
  );
}
