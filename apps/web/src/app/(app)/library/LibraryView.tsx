"use client";

import { useState, useMemo } from "react";
import type { Work, Series, Collection, ReleaseFamily } from "@playhouse/types";
import WorkCard from "./components/WorkCard";
import SearchFilterBar from "./components/SearchFilterBar";
import SeriesShelf from "./components/SeriesShelf";
import CollectionShelf from "./components/CollectionShelf";
import ReleaseFamilyCard from "./components/ReleaseFamilyCard";
import { Library, Layers, FolderOpen, Package } from "lucide-react";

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

  return (
    <div>
      <div className="mb-6 flex gap-2 overflow-x-auto">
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
            <span className="rounded-full bg-[#efe4d0] px-1.5 py-0.5 text-[10px] font-medium">
              {t.count}
            </span>
          </button>
        ))}
      </div>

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
                  ? "No works yet. Run your Import Pass to get started."
                  : "No works match your search."}
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredWorks.map((w) => (
                <WorkCard key={w.id} work={w} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "series" && <SeriesShelf seriesList={series} />}
      {tab === "collections" && <CollectionShelf collections={collections} />}
      {tab === "releases" && (
        releaseFamilies.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-8 text-center">
            <Package className="mx-auto h-6 w-6 text-[#d8ccb8]" />
            <p className="mt-2 text-sm text-[#6d6157]">No release families yet. Group related works into a release.</p>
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
