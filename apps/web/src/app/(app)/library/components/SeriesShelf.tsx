"use client";

import type { Series } from "@playhouse/types";
import Link from "next/link";
import { Layers } from "lucide-react";

export default function SeriesShelf({ seriesList }: { seriesList: Series[] }) {
  if (seriesList.length === 0) {
    return (
      <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
        <Layers className="mx-auto h-6 w-6 text-[#d8ccb8]" />
        <p className="mt-2 text-sm text-[#6d6157]">No series yet. Import or create your first series.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {seriesList.map((s) => (
        <Link
          key={s.id}
          href={`/library/series/${s.id}`}
          className="rounded-[22px] border border-[#d8ccb8] bg-white/60 p-4 transition hover:border-[#ff8fc7]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ff8fc7]/20">
              <Layers className="h-4 w-4 text-[#ff8fc7]" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium text-[#2b221d]">{s.name}</h3>
              {s.description && (
                <p className="mt-0.5 truncate text-xs text-[#6d6157]">{s.description}</p>
              )}
              {s.ai_confidence != null && (
                <span className="mt-1 inline-block rounded-full bg-[#efe4d0] px-2 py-0.5 text-[10px] text-[#6d6157]">
                  AI suggested
                </span>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
