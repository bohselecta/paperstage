"use client";

import { useState } from "react";
import PhoneVerification from "./PhoneVerification";
import { Library, Link2, CheckCircle, Loader2, AlertCircle, ArrowRight, Youtube, Globe, X, Sparkles } from "lucide-react";
import Link from "next/link";

type ImportStep = "verify" | "sources" | "importing" | "grouping" | "complete" | "failed";

interface ImportSource {
  type: "youtube" | "manual_link";
  value: string;
  label: string;
}

function detectSourceType(url: string): { type: "youtube" | "manual_link"; label: string } {
  const lower = url.toLowerCase();
  if (lower.includes("youtube.com/") || lower.includes("youtu.be/")) {
    return { type: "youtube", label: "YouTube" };
  }
  return { type: "manual_link", label: "Link" };
}

function isValidUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

export default function ImportPassFlow() {
  const [step, setStep] = useState<ImportStep>("verify");
  const [sources, setSources] = useState<ImportSource[]>([]);
  const [linkInput, setLinkInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [importProgress, setImportProgress] = useState(0);

  function addLink() {
    const url = linkInput.trim();
    if (!url) return;
    if (!isValidUrl(url)) {
      setError("Enter a valid URL starting with https://");
      return;
    }
    if (sources.some((s) => s.value === url)) {
      setError("This link is already added.");
      return;
    }
    const { type, label } = detectSourceType(url);
    setSources((prev) => [...prev, { type, value: url, label }]);
    setLinkInput("");
    setError(null);
  }

  function removeSource(index: number) {
    setSources((prev) => prev.filter((_, i) => i !== index));
  }

  async function startImport() {
    if (sources.length === 0) {
      setError("Add at least one link to import.");
      return;
    }
    setError(null);
    setStep("importing");

    // Simulate import progress — in production, this creates an import_pass record
    // and dispatches to the worker for real processing
    for (let i = 0; i <= 100; i += 20) {
      setImportProgress(i);
      await new Promise((r) => setTimeout(r, 300));
    }
    setStep("grouping");
    await new Promise((r) => setTimeout(r, 1400));
    setStep("complete");
  }

  function retry() {
    setStep("sources");
    setError(null);
    setImportProgress(0);
  }

  const youtubeCount = sources.filter((s) => s.type === "youtube").length;
  const linkCount = sources.filter((s) => s.type === "manual_link").length;

  return (
    <div>
      <StepIndicator step={step} />

      {step === "verify" && (
        <div>
          <h2 className="text-lg font-semibold text-[#2b221d]">Verify your phone</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            One-time verification to unlock your Import Pass.
          </p>
          <div className="mt-6">
            <PhoneVerification onVerified={() => setStep("sources")} />
          </div>
        </div>
      )}

      {step === "sources" && (
        <div>
          <h2 className="text-lg font-semibold text-[#2b221d]">Bring in your world</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            Paste links to your songs, videos, or pages. We&apos;ll organize everything for you.
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="mt-6 flex gap-2">
            <input
              type="url"
              value={linkInput}
              onChange={(e) => { setLinkInput(e.target.value); setError(null); }}
              onKeyDown={(e) => e.key === "Enter" && addLink()}
              placeholder="https://youtube.com/watch?v=... or any link"
              className="flex-1 rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
            />
            <button
              onClick={addLink}
              className="rounded-xl bg-[#ff8fc7] px-4 py-3 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              Add
            </button>
          </div>

          {sources.length > 0 && (
            <>
              <div className="mt-3 flex gap-3 text-xs text-[#6d6157]">
                {youtubeCount > 0 && <span className="flex items-center gap-1"><Youtube className="h-3 w-3" /> {youtubeCount} YouTube</span>}
                {linkCount > 0 && <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {linkCount} link{linkCount !== 1 ? "s" : ""}</span>}
              </div>
              <ul className="mt-3 space-y-2">
                {sources.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-[#d8ccb8] bg-white/60 px-4 py-3"
                  >
                    {s.type === "youtube" ? (
                      <Youtube className="h-4 w-4 shrink-0 text-red-500" />
                    ) : (
                      <Link2 className="h-4 w-4 shrink-0 text-[#6d6157]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-[#2b221d]">{s.value}</span>
                    </div>
                    <button
                      onClick={() => removeSource(i)}
                      className="rounded-lg p-1 text-[#6d6157] transition hover:bg-red-50 hover:text-red-600"
                      aria-label="Remove"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <button
            onClick={startImport}
            disabled={sources.length === 0}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-50 disabled:hover:translate-y-0"
          >
            Import {sources.length} item{sources.length !== 1 ? "s" : ""} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {step === "importing" && (
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#ff8fc7]" />
          <h2 className="mt-4 text-lg font-semibold text-[#2b221d]">Importing your work</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            Fetching metadata, thumbnails, and descriptions…
          </p>
          <div className="mx-auto mt-4 h-1.5 w-48 overflow-hidden rounded-full bg-[#efe4d0]">
            <div
              className="h-full rounded-full bg-[#ff8fc7] transition-all duration-300"
              style={{ width: `${importProgress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-[#6d6157]">{sources.length} item{sources.length !== 1 ? "s" : ""}</p>
        </div>
      )}

      {step === "grouping" && (
        <div className="text-center">
          <Sparkles className="mx-auto h-8 w-8 animate-pulse text-[#ffb55c]" />
          <h2 className="mt-4 text-lg font-semibold text-[#2b221d]">Organizing your library</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            Detecting series, cleaning duplicates, building your starter page…
          </p>
        </div>
      )}

      {step === "complete" && (
        <div className="text-center">
          <CheckCircle className="mx-auto h-8 w-8 text-[#8ddfd1]" />
          <h2 className="mt-4 text-lg font-semibold text-[#2b221d]">Your library is ready</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            {sources.length} item{sources.length !== 1 ? "s" : ""} imported and organized.
          </p>

          {/* Import summary */}
          <div className="mx-auto mt-4 max-w-xs rounded-xl border border-[#d8ccb8] bg-white/60 p-4">
            <div className="flex justify-center gap-6 text-xs text-[#6d6157]">
              {youtubeCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <Youtube className="h-3.5 w-3.5 text-red-500" />
                  {youtubeCount} from YouTube
                </span>
              )}
              {linkCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <Link2 className="h-3.5 w-3.5" />
                  {linkCount} from links
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/library"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              <Library className="h-4 w-4" />
              View your library
            </Link>
            <Link
              href="/portal/edit"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8ccb8] bg-white/68 px-5 py-3.5 text-sm font-medium text-[#51463e] transition hover:bg-white/82"
            >
              Set up your portal
            </Link>
          </div>
        </div>
      )}

      {step === "failed" && (
        <div className="text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-400" />
          <h2 className="mt-4 text-lg font-semibold text-[#2b221d]">Import failed</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            Something went wrong during the import. Your links are saved — you can try again.
          </p>
          <button
            onClick={retry}
            className="mt-6 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

function StepIndicator({ step }: { step: ImportStep }) {
  const steps: { key: string; label: string }[] = [
    { key: "verify", label: "Verify" },
    { key: "sources", label: "Import" },
    { key: "organize", label: "Organize" },
    { key: "done", label: "Done" },
  ];

  function getState(stepKey: string): "done" | "active" | "pending" {
    const order = ["verify", "sources", "importing", "grouping", "complete"];
    const current = order.indexOf(step);
    const map: Record<string, number> = { verify: 0, sources: 1, organize: 2, done: 4 };
    const target = map[stepKey] ?? 0;
    if (step === "complete" && stepKey === "done") return "active";
    if (current > target) return "done";
    if ((step === "importing" || step === "grouping") && stepKey === "organize") return "active";
    if (step === "verify" && stepKey === "verify") return "active";
    if (step === "sources" && stepKey === "sources") return "active";
    return "pending";
  }

  return (
    <div className="mb-8 flex items-center justify-between">
      {steps.map((s, i) => (
        <div key={s.key} className="flex items-center gap-0">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold transition ${
                getState(s.key) === "done"
                  ? "bg-[#8ddfd1] text-[#1a3a32]"
                  : getState(s.key) === "active"
                    ? "bg-[#ff8fc7] text-[#2a231e]"
                    : "bg-[#efe4d0] text-[#6d6157]"
              }`}
            >
              {getState(s.key) === "done" ? "✓" : i + 1}
            </div>
            <span className={`text-[10px] ${getState(s.key) === "active" ? "font-medium text-[#2b221d]" : "text-[#6d6157]"}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`mx-2 h-px w-8 sm:w-12 ${getState(s.key) === "done" ? "bg-[#8ddfd1]" : "bg-[#d8ccb8]"}`} />
          )}
        </div>
      ))}
    </div>
  );
}
