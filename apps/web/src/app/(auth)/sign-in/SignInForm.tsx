"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn } from "../actions/auth";
import { Loader2 } from "lucide-react";

export default function SignInForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: { error: string } | null, formData: FormData) => {
      const result = await signIn(formData);
      return result ?? null;
    },
    null,
  );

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
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-[#2b221d]">
            Password
          </label>
          <button type="button" className="text-xs text-[#6d6157] hover:text-[#2b221d]">
            Forgot password?
          </button>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
          placeholder="Your password"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        {isPending ? "Signing in…" : "Sign in"}
      </button>

      <p className="text-center text-sm text-[#6d6157]">
        New to Paper Stage?{" "}
        <Link href="/sign-up" className="font-medium text-[#2b221d] hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
