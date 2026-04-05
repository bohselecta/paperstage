import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReleaseDeskEditor from "./ReleaseDeskEditor";

export default async function ReleaseDeskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <Link href="/workspace" className="mb-4 inline-flex items-center gap-1 text-sm text-[#6d6157] hover:text-[#2b221d]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Workspace
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2b221d]">Release Desk</h1>
        <p className="mt-1 text-sm text-[#6d6157]">
          Package this release for portal, social, and Suno handoff.
        </p>
      </div>
      <ReleaseDeskEditor releaseId={id} />
    </div>
  );
}
