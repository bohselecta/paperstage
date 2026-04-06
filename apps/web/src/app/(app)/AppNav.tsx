"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SignOutButton } from "./SignOutButton";

const navItems = [
  { href: "/workspace", label: "Workspace", match: "/workspace" },
  { href: "/library", label: "Library", match: "/library" },
  { href: "/portal/edit", label: "Portal", match: "/portal" },
  { href: "/feed", label: "Feed", match: "/feed" },
];

export function AppNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(match: string) {
    // Release desk is logically part of workspace flow
    if (match === "/workspace" && pathname.startsWith("/release-desk")) return true;
    return pathname.startsWith(match);
  }

  return (
    <nav className="sticky top-0 z-30 border-b border-[#d8ccb8] bg-[#f4ecdd]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href="/workspace" className="text-lg font-semibold tracking-tight text-[#2b221d]">
          Paper Stage
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                isActive(item.match)
                  ? "bg-white/70 font-medium text-[#2b221d] shadow-sm"
                  : "text-[#6d6157] hover:bg-white/50 hover:text-[#2b221d]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mx-1 h-4 w-px bg-[#d8ccb8]" />
          <Link
            href="/settings/account"
            className={`rounded-lg px-3 py-1.5 text-sm transition ${
              pathname.startsWith("/settings")
                ? "bg-white/70 font-medium text-[#2b221d] shadow-sm"
                : "text-[#6d6157] hover:bg-white/50 hover:text-[#2b221d]"
            }`}
          >
            Settings
          </Link>
          <SignOutButton />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-[#6d6157] transition hover:bg-white/50 sm:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#d8ccb8] bg-[#f4ecdd] px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive(item.match)
                    ? "bg-white/70 font-medium text-[#2b221d]"
                    : "text-[#6d6157] hover:bg-white/50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 h-px bg-[#d8ccb8]" />
            <Link
              href="/settings/account"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm transition ${
                pathname.startsWith("/settings")
                  ? "bg-white/70 font-medium text-[#2b221d]"
                  : "text-[#6d6157] hover:bg-white/50"
              }`}
            >
              Settings
            </Link>
            <SignOutButton />
          </div>
        </div>
      )}
    </nav>
  );
}
