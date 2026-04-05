import FeedView from "./FeedView";

export default function FeedPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2b221d]">Feed</h1>
        <p className="mt-1 text-sm text-[#6d6157]">Discover and share selected work.</p>
      </div>
      <FeedView />
    </div>
  );
}
