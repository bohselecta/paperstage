import Link from "next/link";
import ImportPassFlow from "./ImportPassFlow";

export default function ImportPassPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4ecdd]">
      <div className="w-full max-w-lg px-6">
        <Link href="/" className="mb-8 inline-block text-lg font-semibold tracking-tight text-[#2b221d]">
          Paper Stage
        </Link>
        <div className="rounded-3xl border border-[#d8ccb8] bg-white/70 p-8">
          <h1 className="text-2xl font-semibold text-[#2b221d]">Import Pass</h1>
          <p className="mt-2 mb-6 text-sm text-[#6d6157]">
            Verify your phone, then bring in your world.
          </p>
          <ImportPassFlow />
        </div>
      </div>
    </div>
  );
}
