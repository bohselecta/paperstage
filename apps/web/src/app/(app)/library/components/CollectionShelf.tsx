"use client";

import type { Collection } from "@playhouse/types";
import Link from "next/link";
import { FolderOpen } from "lucide-react";

export default function CollectionShelf({ collections }: { collections: Collection[] }) {
  if (collections.length === 0) {
    return (
      <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
        <FolderOpen className="mx-auto h-6 w-6 text-[#d8ccb8]" />
        <p className="mt-2 text-sm text-[#6d6157]">No collections yet. Curate your first shelf.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((c) => (
        <Link
          key={c.id}
          href={`/library/collections/${c.id}`}
          className="rounded-[22px] border border-[#d8ccb8] bg-white/60 p-4 transition hover:border-[#ffb55c]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffb55c]/20">
              <FolderOpen className="h-4 w-4 text-[#ffb55c]" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium text-[#2b221d]">{c.name}</h3>
              {c.description && (
                <p className="mt-0.5 truncate text-xs text-[#6d6157]">{c.description}</p>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
