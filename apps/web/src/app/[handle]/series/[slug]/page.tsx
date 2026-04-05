export default async function PublicSeriesPage({
  params,
}: {
  params: Promise<{ handle: string; slug: string }>;
}) {
  const { handle, slug } = await params;
  return (
    <div className="min-h-screen bg-[#111318] text-white">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-semibold">@{handle} / {slug}</h1>
        <p className="mt-2 text-sm text-white/60">Series view.</p>
      </div>
    </div>
  );
}
