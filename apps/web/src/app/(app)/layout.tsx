import React from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f4ecdd]">
      <nav className="border-b border-[#d8ccb8] bg-white/60 px-6 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="text-lg font-semibold tracking-tight text-[#2b221d]">Paper Stage</div>
          <div className="flex items-center gap-6 text-sm text-[#6d6157]">
            <a href="/workspace" className="hover:text-[#2b221d]">Workspace</a>
            <a href="/library" className="hover:text-[#2b221d]">Library</a>
            <a href="/portal/edit" className="hover:text-[#2b221d]">Portal</a>
            <a href="/feed" className="hover:text-[#2b221d]">Feed</a>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  );
}
