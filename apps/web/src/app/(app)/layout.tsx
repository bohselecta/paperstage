import React from "react";
import Link from "next/link";
import { SignOutButton } from "./SignOutButton";

const navItems = [
  { href: "/workspace", label: "Workspace" },
  { href: "/library", label: "Library" },
  { href: "/portal/edit", label: "Portal" },
  { href: "/feed", label: "Feed" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f4ecdd]">
      <nav className="border-b border-[#d8ccb8] bg-white/60 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/workspace" className="text-lg font-semibold tracking-tight text-[#2b221d]">
            Paper Stage
          </Link>
          <div className="flex items-center gap-1 sm:gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-sm text-[#6d6157] transition hover:bg-white/60 hover:text-[#2b221d] sm:px-3"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/settings/account"
              className="ml-1 rounded-lg px-2.5 py-1.5 text-sm text-[#6d6157] transition hover:bg-white/60 hover:text-[#2b221d] sm:ml-2 sm:px-3"
            >
              Settings
            </Link>
            <SignOutButton />
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
