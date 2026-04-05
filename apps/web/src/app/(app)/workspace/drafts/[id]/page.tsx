import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DraftEditor from "./DraftEditor";

export default async function DraftPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";

  return (
    <div>
      <Link href="/workspace" className="mb-4 inline-flex items-center gap-1 text-sm text-[#6d6157] hover:text-[#2b221d]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Workspace
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2b221d]">
          {isNew ? "New draft" : "Edit draft"}
        </h1>
        <p className="mt-1 text-sm text-[#6d6157]">
          {isNew ? "Start with an idea, rewrite, or release." : `Draft ${id}`}
        </p>
      </div>
      <DraftEditor draftId={id} />
    </div>
  );
}
