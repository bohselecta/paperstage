"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUp } from "../actions/auth";

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: { error: string } | null, formData: FormData) => {
      const result = await signUp(formData);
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
          className="mt-1 w-full rounded-xl border border-[#d8ccb8] bg-white/80 px-4 py-3 text-sm text-[#2b221d] outline-none focus:border-[#ff8fc7] focus:ring-2 focus:ring-[#ff8fc7]/20"
          placeholder="At least 8 characters"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-[#ff8fc7] px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-60"
      >
        {isPending ? "Creating account…" : "Create account"}
      </button>

      <p className="text-center text-sm text-[#6d6157]">
        Already have an account?{" "}
        <Link href="/auth/sign-in" className="font-medium text-[#2b221d] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
