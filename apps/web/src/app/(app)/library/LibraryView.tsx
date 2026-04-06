"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Work, Series, Collection, ReleaseFamily } from "@playhouse/types";
import WorkCard from "./components/WorkCard";
import SearchFilterBar from "./components/SearchFilterBar";
import SeriesShelf from "./components/SeriesShelf";
import CollectionShelf from "./components/CollectionShelf";
import ReleaseFamilyCard from "./components/ReleaseFamilyCard";
import { Library, Layers, FolderOpen, Package, ArrowRight, Upload } from "lucide-react";

type Tab = "works" | "series" | "collections" | "releases";

interface Props {
  works: Work[];
  series: Series[];
  collections: Collection[];
  releaseFamilies: ReleaseFamily[];
}

export default function LibraryView({ works, series, collections, releaseFamilies }: Props) {
  const [tab, setTab] = useState<Tab>("works");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sort, setSort] = useState("newest");

  const filteredWorks = useMemo(() => {
    let result = works;

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (w) =>
          w.title?.toLowerCase().includes(q) ||
          w.description?.toLowerCase().includes(q),
      );
    }

    if (typeFilter) {
      result = result.filter((w) => w.type === typeFilter);
    }

    if (sort === "oldest") {
      result = [...result].sort(
        (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      );
    } else if (sort === "title") {
      result = [...result].sort((a, b) =>
        (a.title ?? "").localeCompare(b.title ?? ""),
      );
    } else {
      result = [...result].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    }

    return result;
  }, [works, query, typeFilter, sort]);

  const tabs: { key: Tab; label: string; icon: typeof Library; count: number }[] = [
    { key: "works", label: "Works", icon: Library, count: works.length },
    { key: "series", label: "Series", icon: Layers, count: series.length },
    { key: "collections", label: "Collections", icon: FolderOpen, count: collections.length },
    { key: "releases", label: "Releases", icon: Package, count: releaseFamilies.length },
  ];

  const isAllEmpty = works.length === 0 && series.length === 0 && collections.length === 0 && releaseFamilies.length === 0;

  if (isAllEmpty) {
    return (
      <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-8 sm:p-12">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#ff8fc7]/15">
            <Upload className="h-6 w-6 text-[#ff8fc7]" />
          </div>
          <h2 className="text-lg font-semibold text-[#2b221d]">Your library is empty</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6d6157]">
            Import your songs, videos, and creative work to see them organized here. The Import Pass pulls in metadata and groups everything automatically.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              href="/onboarding/import"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              Run Import Pass <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              tab === t.key
                ? "border-[#ff8fc7] bg-[#ff8fc7]/10 font-medium text-[#2b221d]"
                : "border-[#d8ccb8] bg-white/40 text-[#6d6157] hover:bg-white/60"
            }`}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
              tab === t.key ? "bg-[#ff8fc7]/20 text-[#2b221d]" : "bg-[#efe4d0] text-[#6d6157]"
            }`}>
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Works tab */}
      {tab === "works" && (
        <div className="space-y-4">
          <SearchFilterBar
            query={query}
            onQueryChange={setQuery}
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            sort={sort}
            onSortChange={setSort}
          />
          {filteredWorks.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-12 text-center">
              <Library className="mx-auto h-6 w-6 text-[#d8ccb8]" />
              <p className="mt-2 text-sm text-[#6d6157]">
                {works.length === 0
                  ? "No works imported yet."
                  : `No results for "${query}". Try a different search.`}
              </p>
              {works.length === 0 && (
                <Link
                  href="/onboarding/import"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#ff8fc7] hover:underline"
                >
                  Run Import Pass <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ) : (
            <>
              <p className="text-xs text-[#6d6157]">
                {filteredWorks.length} of {works.length} works
                {typeFilter && ` · filtered by ${typeFilter.replace("_", " ")}`}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredWorks.map((w) => (
                  <WorkCard key={w.id} work={w} />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Series tab */}
      {tab === "series" && <SeriesShelf seriesList={series} />}

      {/* Collections tab */}
      {tab === "collections" && <CollectionShelf collections={collections} />}

      {/* Releases tab */}
      {tab === "releases" && (
        releaseFamilies.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
            <Package className="mx-auto h-6 w-6 text-[#d8ccb8]" />
            <p className="mt-2 text-sm text-[#6d6157]">No releases yet.</p>
            <p className="mt-1 text-xs text-[#6d6157]">
              Group related works — a song, its video, and cover art — into a release family.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {releaseFamilies.map((rf) => (
              <ReleaseFamilyCard key={rf.id} family={rf} />
            ))}
          </div>
        )
      )}
    </div>
  );
}
