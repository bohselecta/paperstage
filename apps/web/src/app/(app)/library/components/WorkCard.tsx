"use client";

import type { Work } from "@playhouse/types";
import { ExternalLink, Music, Video, Image, FileText, File } from "lucide-react";

const typeIcons: Record<string, typeof Music> = {
  song: Music,
  video: Video,
  cover_art: Image,
  clip: Video,
  post_copy: FileText,
  other: File,
};

export default function WorkCard({ work }: { work: Work }) {
  const Icon = typeIcons[work.type] ?? File;

  return (
    <div className="group rounded-[22px] border border-[#d8ccb8] bg-white/60 p-4 transition hover:border-[#ff8fc7]/40 hover:shadow-sm">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#efe4d0]">
          <Icon className="h-4 w-4 text-[#6d6157]" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium text-[#2b221d]">
            {work.title ?? "Untitled"}
          </h3>
          {work.description && (
            <p className="mt-0.5 line-clamp-2 text-xs text-[#6d6157]">{work.description}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {work.source_type && (
              <span className="rounded-full bg-[#efe4d0] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#6d6157]">
                {work.source_type}
              </span>
            )}
            <span className="rounded-full bg-[#efe4d0] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#6d6157]">
              {work.type}
            </span>
            {work.visibility === "public" && (
              <span className="rounded-full bg-[#8ddfd1]/30 px-2 py-0.5 text-[10px] font-medium text-[#2b221d]">
                Published
              </span>
            )}
          </div>
        </div>
        {work.source_url && (
          <a
            href={work.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[#6d6157] opacity-0 transition group-hover:opacity-100"
            aria-label="Open source"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}
