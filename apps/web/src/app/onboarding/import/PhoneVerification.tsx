"use client";

import { useState } from "react";

type VerifyState = "idle" | "sending" | "sent" | "verifying" | "verified" | "error";

export default function PhoneVerification({
  onVerified,
}: {
  onVerified: () => void;
}) {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [state, setState] = useState<VerifyState>("idle");
  const [error, setError] = useState<string | null>(null);

  const twilioConfigured = Boolean(process.env.NEXT_PUBLIC_TWILIO_CONFIGURED);

  async function handleSendCode() {
    if (!phone.trim()) {
      setError("Enter your phone number.");
      return;
    }
    setState("sending");
    setError(null);

    try {
      const res = await fetch("/api/verify/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send code.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  async function handleVerifyCode() {
    if (!code.trim()) {
      setError("Enter the code.");
      return;
    }
    setState("verifying");
    setError(null);

    try {
      const res = await fetch("/api/verify/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim(), code: code.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Verification failed.");
      setState("verified");
      onVerified();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed.");
      setState("error");
    }
  }

  if (!twilioConfigured) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Phone verification is not configured yet. In production, you will verify your phone number before importing.
        </div>
        <button
          onClick={onVerified}
          className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]"
        >
          Continue without verification
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {(state === "idle" || state === "sending" || state === "error") && (
        <>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#2b221d]">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
            />
          </div>
          <button
            onClick={handleSendCode}
            disabled={state === "sending"}
            className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60"
          >
            {state === "sending" ? "Sending…" : "Send verification code"}
          </button>
        </>
      )}

      {(state === "sent" || state === "verifying") && (
        <>
          <p className="text-sm text-[#6d6157]">
            Code sent to {phone}. Check your messages.
          </p>
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-[#2b221d]">
              Verification code
            </label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              maxLength={6}
              className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-center text-lg tracking-[0.3em] text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
            />
          </div>
          <button
            onClick={handleVerifyCode}
            disabled={state === "verifying"}
            className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60"
          >
            {state === "verifying" ? "Verifying…" : "Verify"}
          </button>
          <button
            onClick={() => { setState("idle"); setCode(""); }}
            className="w-full text-center text-sm text-[#6d6157] hover:text-[#2b221d]"
          >
            Use a different number
          </button>
        </>
      )}

      {state === "verified" && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Phone verified. Starting import…
        </div>
      )}
    </div>
  );
}
