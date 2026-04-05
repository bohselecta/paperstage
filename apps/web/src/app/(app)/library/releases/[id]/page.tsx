import Link from "next/link";
import { ArrowLeft, Package, Shield } from "lucide-react";

export default async function ReleaseFamilyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <Link href="/library" className="mb-4 inline-flex items-center gap-1 text-sm text-[#6d6157] hover:text-[#2b221d]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Library
      </Link>
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ffe16a]/20">
          <Package className="h-5 w-5 text-[#c4a800]" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-[#2b221d]">Release Family</h1>
          <p className="text-sm text-[#6d6157]">ID: {id}</p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-12 text-center">
          <p className="text-sm text-[#6d6157]">
            Cross-format items (lead track, cover art, teaser, captions) will appear here.
          </p>
        </div>

        <div className="rounded-[22px] border border-[#d8ccb8] bg-white/40 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#2b221d]">
            <Shield className="h-4 w-4 text-[#6d6157]" />
            Provenance &amp; Rights
          </div>
          <p className="mt-1 text-xs text-[#6d6157]">
            Source attribution and rights records for items in this release will be shown here.
          </p>
        </div>
      </div>
    </div>
  );
}
