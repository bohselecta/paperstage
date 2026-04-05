import LibraryView from "./LibraryView";

// In production, this fetches from Supabase via server component.
// For now, render the full Library UI with empty state.
export default function LibraryPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2b221d]">Library</h1>
        <p className="mt-1 text-sm text-[#6d6157]">Your works, series, and collections.</p>
      </div>
      <LibraryView works={[]} series={[]} collections={[]} releaseFamilies={[]} />
    </div>
  );
}
