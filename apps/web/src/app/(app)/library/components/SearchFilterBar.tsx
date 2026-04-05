"use client";

import { Search } from "lucide-react";

const workTypes = [
  { value: "", label: "All types" },
  { value: "song", label: "Songs" },
  { value: "video", label: "Videos" },
  { value: "cover_art", label: "Cover art" },
  { value: "clip", label: "Clips" },
  { value: "post_copy", label: "Copy" },
  { value: "other", label: "Other" },
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "title", label: "Title A–Z" },
];

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
  typeFilter: string;
  onTypeChange: (t: string) => void;
  sort: string;
  onSortChange: (s: string) => void;
}

export default function SearchFilterBar({
  query,
  onQueryChange,
  typeFilter,
  onTypeChange,
  sort,
  onSortChange,
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d6157]" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search works…"
          className="w-full rounded-xl border border-[#d8ccb8] bg-white/80 py-2.5 pl-10 pr-4 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
        />
      </div>
      <select
        value={typeFilter}
        onChange={(e) => onTypeChange(e.target.value)}
        className="rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none"
      >
        {workTypes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-xl border border-[#d8ccb8] bg-white/80 px-3 py-2.5 text-sm text-[#2b221d] outline-none"
      >
        {sortOptions.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
