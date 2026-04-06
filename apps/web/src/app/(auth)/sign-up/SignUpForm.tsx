"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { signUp } from "../actions/auth";
import { Loader2, Check, X } from "lucide-react";

export default function SignUpForm() {
  const [password, setPassword] = useState("");
  const [state, formAction, isPending] = useActionState(
    async (_prev: { error: string } | null, formData: FormData) => {
      const result = await signUp(formData);
      return result ?? null;
    },
    null,
  );

  const hasLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const showRules = password.length > 0;

  return (
    <form action={formAction} className="mt-6 space-y-4">
      {state?.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#2b221d]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-[#2b221d]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
          placeholder="Create a password"
        />
        {showRules && (
          <div className="mt-2 space-y-1">
            <PasswordRule passed={hasLength} label="At least 8 characters" />
            <PasswordRule passed={hasLetter} label="Contains a letter" />
            <PasswordRule passed={hasNumber} label="Contains a number" />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        {isPending ? "Creating account…" : "Create account"}
      </button>

      <p className="text-center text-xs text-[#6d6157]">
        Free to use. No credit card required.
      </p>

      <p className="text-center text-sm text-[#6d6157]">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-[#2b221d] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

function PasswordRule({ passed, label }: { passed: boolean; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      {passed ? (
        <Check className="h-3 w-3 text-[#8ddfd1]" />
      ) : (
        <X className="h-3 w-3 text-[#d8ccb8]" />
      )}
      <span className={passed ? "text-[#6d6157]" : "text-[#a89c90]"}>{label}</span>
    </div>
  );
}
