"use client";

import { useState } from "react";
import PhoneVerification from "./PhoneVerification";
import { Library, Link2, CheckCircle, Loader2, AlertCircle, ArrowRight } from "lucide-react";

type ImportStep = "verify" | "sources" | "importing" | "grouping" | "complete" | "failed";

interface ImportSource {
  type: "manual_link" | "youtube";
  value: string;
}

export default function ImportPassFlow() {
  const [step, setStep] = useState<ImportStep>("verify");
  const [sources, setSources] = useState<ImportSource[]>([]);
  const [linkInput, setLinkInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function addLink() {
    const url = linkInput.trim();
    if (!url) return;
    setSources((prev) => [...prev, { type: "manual_link", value: url }]);
    setLinkInput("");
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
    await new Promise((r) => setTimeout(r, 1500));
    setStep("grouping");
    await new Promise((r) => setTimeout(r, 1200));
    setStep("complete");
  }

  function retry() {
    setStep("sources");
    setError(null);
  }

  const stepIndicator = (
    <div className="mb-8 flex items-center gap-2 text-xs text-[#6d6157]">
      <StepDot active={step === "verify"} done={step !== "verify"} label="Verify" />
      <StepLine />
      <StepDot active={step === "sources"} done={["importing", "grouping", "complete"].includes(step)} label="Import" />
      <StepLine />
      <StepDot active={step === "importing" || step === "grouping"} done={step === "complete"} label="Organize" />
      <StepLine />
      <StepDot active={step === "complete"} done={false} label="Done" />
    </div>
  );

  return (
    <div>
      {stepIndicator}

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
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="mt-6 flex gap-2">
            <input
              type="url"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addLink()}
              placeholder="https://youtube.com/watch?v=..."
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
            <ul className="mt-4 space-y-2">
              {sources.map((s, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-[#d8ccb8] bg-white/60 px-4 py-3"
                >
                  <Link2 className="h-4 w-4 shrink-0 text-[#6d6157]" />
                  <span className="flex-1 truncate text-sm text-[#2b221d]">{s.value}</span>
                  <button
                    onClick={() => removeSource(i)}
                    className="text-xs text-[#6d6157] hover:text-red-600"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            onClick={startImport}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
          >
            Start import <ArrowRight className="h-4 w-4" />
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
        </div>
      )}

      {step === "grouping" && (
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#ffb55c]" />
          <h2 className="mt-4 text-lg font-semibold text-[#2b221d]">Organizing your library</h2>
          <p className="mt-1 text-sm text-[#6d6157]">
            Finding series, cleaning duplicates, building your starter page…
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
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="/library"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
            >
              <Library className="h-4 w-4" />
              View library
            </a>
            <a
              href="/workspace"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8ccb8] bg-white/68 px-5 py-3.5 text-sm font-medium text-[#51463e] transition hover:bg-white/82"
            >
              Go to Workspace
            </a>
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

function StepDot({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`h-2.5 w-2.5 rounded-full transition ${
          done ? "bg-[#8ddfd1]" : active ? "bg-[#ff8fc7]" : "bg-[#d8ccb8]"
        }`}
      />
      <span className={`text-[10px] ${active ? "font-medium text-[#2b221d]" : ""}`}>{label}</span>
    </div>
  );
}

function StepLine() {
  return <div className="h-px w-8 bg-[#d8ccb8]" />;
}
