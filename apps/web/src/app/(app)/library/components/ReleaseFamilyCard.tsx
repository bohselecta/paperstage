"use client";

import type { ReleaseFamily } from "@playhouse/types";
import Link from "next/link";
import { Package } from "lucide-react";

export default function ReleaseFamilyCard({ family }: { family: ReleaseFamily }) {
  return (
    <Link
      href={`/library/releases/${family.id}`}
      className="rounded-[22px] border border-[#d8ccb8] bg-white/60 p-4 transition hover:border-[#ffe16a]/40 hover:shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffe16a]/20">
          <Package className="h-4 w-4 text-[#c4a800]" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium text-[#2b221d]">{family.name}</h3>
          {family.summary && (
            <p className="mt-0.5 truncate text-xs text-[#6d6157]">{family.summary}</p>
          )}
          <span className="mt-1 inline-block rounded-full bg-[#efe4d0] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#6d6157]">
            {family.status}
          </span>
        </div>
      </div>
    </Link>
  );
}
