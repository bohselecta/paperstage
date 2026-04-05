import Link from "next/link";
import SignUpForm from "./SignUpForm";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4ecdd]">
      <div className="w-full max-w-md px-6">
        <Link href="/" className="mb-8 inline-block text-lg font-semibold tracking-tight text-[#2b221d]">
          Paper Stage
        </Link>
        <div className="rounded-3xl border border-[#d8ccb8] bg-white/70 p-8">
          <h1 className="text-2xl font-semibold text-[#2b221d]">Create your account</h1>
          <p className="mt-2 text-sm text-[#6d6157]">Start building your creative home.</p>
          <SignUpForm />
        </div>
      </div>
    </div>
  );
}
