"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Library, PencilLine, PanelsTopLeft } from "lucide-react";

const brand = {
  paper: "#f4ecdd",
  paperDeep: "#efe4d0",
  text: "#2b221d",
  soft: "#6d6157",
  stroke: "#d8ccb8",
  white: "#fffaf1",
  pink: "#ff8fc7",
  peach: "#ffb55c",
  yellow: "#ffe16a",
  mint: "#8ddfd1",
};

function StagePetalMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-x-[10%] bottom-[8%] h-[20%] rounded-full border border-[#d7cab8] bg-white/65 shadow-[0_4px_10px_rgba(93,72,49,0.05)]" />
      <div
        className="absolute left-[6%] top-[34%] h-[34%] w-[34%] rotate-45 rounded-[22%] border border-[#d2c6b6] shadow-[0_8px_16px_rgba(93,72,49,0.06)]"
        style={{ background: "linear-gradient(135deg, #ffd8ea, #ff8fc7)" }}
      />
      <div
        className="absolute right-[6%] top-[34%] h-[34%] w-[34%] rotate-45 rounded-[22%] border border-[#d2c6b6] shadow-[0_8px_16px_rgba(93,72,49,0.06)]"
        style={{ background: "linear-gradient(135deg, #dff8f3, #8ddfd1)" }}
      />
      <div
        className="absolute left-1/2 top-[8%] h-[38%] w-[38%] -translate-x-1/2 rotate-45 rounded-[24%] border border-[#cec2b3] shadow-[0_10px_18px_rgba(93,72,49,0.07)]"
        style={{ background: "linear-gradient(135deg, #ffe8bf, #ffb55c)" }}
      />
      <div
        className="absolute left-1/2 top-[46%] z-20 h-[20%] w-[20%] -translate-x-1/2 rounded-full border border-[#d3c7b7] shadow-[0_6px_12px_rgba(93,72,49,0.05)]"
        style={{ background: "linear-gradient(180deg, #fff7bb, #ffe16a)" }}
      />
    </div>
  );
}

function Wordmark() {
  return (
    <div className="flex items-center gap-3">
      <StagePetalMark className="h-11 w-11" />
      <div>
        <div className="text-[1.35rem] font-semibold tracking-[-0.04em] text-[#2b221d]">Paper Stage</div>
        <div className="text-[0.84rem] text-[#7b7066]">Create, organize, and share.</div>
      </div>
    </div>
  );
}

function FloatingPaper({
  className = "",
  color = brand.pink,
  delay = 0,
  rotate = 0,
}: {
  className?: string;
  color?: string;
  delay?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, rotate: rotate - 6 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 0.7, delay }}
      className={`absolute ${className}`}
      style={{
        background: color,
        clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        boxShadow: "0 18px 40px rgba(60,40,20,0.08)",
      }}
    />
  );
}

function HeroStage() {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[640px] lg:h-[620px]">
      <div className="absolute inset-0 rounded-[42px] bg-white/25 blur-3xl" />

      <FloatingPaper className="left-[2%] top-[9%] h-20 w-20" color={brand.pink} rotate={10} delay={0.05} />
      <FloatingPaper className="right-[4%] top-[7%] h-16 w-16" color={brand.mint} rotate={-8} delay={0.12} />
      <FloatingPaper className="left-[8%] bottom-[10%] h-14 w-14" color={brand.peach} rotate={6} delay={0.18} />
      <FloatingPaper className="right-[8%] bottom-[6%] h-20 w-20" color={brand.yellow} rotate={-6} delay={0.24} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-x-[6%] top-[6%] bottom-[4%]"
      >
        <div className="absolute inset-0 rounded-[38px] border border-[#dbcfbc] bg-[#fff8ef]/88 shadow-[0_34px_80px_rgba(84,64,40,0.12)]" />

        <div className="absolute inset-x-[12%] top-[8%] h-[62%] overflow-hidden rounded-[34px] border border-[#ddd1be] bg-[#fffaf2] shadow-[0_20px_40px_rgba(84,64,40,0.06)]">
          <div className="absolute inset-x-[8%] top-[8%] h-[68%] rounded-[28px] border border-[#e1d6c6] bg-[#f8efdf]" />
          <div className="absolute inset-x-[15%] top-[15%] h-[54%] rounded-[24px] border border-[#e3d8c8] bg-[#fbf3e6]" />

          <div className="absolute inset-x-[19%] top-[18%] h-[50%] overflow-hidden rounded-[22px] border border-[#e0d4c3] bg-[linear-gradient(180deg,#fff8ef_0%,#f7ebd9_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,255,255,0.95),rgba(255,255,255,0.15)_36%,transparent_50%)]" />
            <div className="absolute left-[8%] top-[14%] h-24 w-24 rotate-45 rounded-[28px] border border-[#d6c8b6] opacity-85" style={{ background: "linear-gradient(135deg, #ffd7e9, #ff8fc7)" }} />
            <div className="absolute right-[9%] top-[18%] h-20 w-20 rotate-45 rounded-[24px] border border-[#d6c8b6] opacity-85" style={{ background: "linear-gradient(135deg, #dff8f3, #8ddfd1)" }} />
            <div className="absolute left-1/2 top-[8%] h-24 w-24 -translate-x-1/2 rotate-45 rounded-[30px] border border-[#d4c7b5] opacity-90" style={{ background: "linear-gradient(135deg, #ffe7bf, #ffb55c)" }} />
            <div className="absolute inset-x-[18%] bottom-[12%] h-7 rounded-full border border-[#d9ccb8] bg-white/65" />
            <div className="absolute left-1/2 top-[53%] z-20 h-7 w-7 -translate-x-1/2 rounded-full border border-[#d2c5b5] shadow-[0_6px_10px_rgba(93,72,49,0.06)]" style={{ background: "linear-gradient(180deg, #fff7bb, #ffe16a)" }} />
          </div>

          <div className="absolute left-[6%] right-[6%] bottom-[7%] flex items-end justify-between gap-3">
            <div className="rounded-[22px] border border-[#e3d8c8] bg-white/72 px-4 py-3 shadow-[0_10px_20px_rgba(84,64,40,0.04)]">
              <div className="text-[0.8rem] font-medium text-[#2c241f]">Ari Vale</div>
              <div className="mt-0.5 text-[0.72rem] text-[#7a6f65]">248 works · 11 series</div>
            </div>
            <div className="rounded-[22px] border border-[#e3d8c8] bg-white/72 px-4 py-3 text-right shadow-[0_10px_20px_rgba(84,64,40,0.04)]">
              <div className="text-[0.72rem] uppercase tracking-[0.18em] text-[#8a7f74]">Accent</div>
              <div className="mt-1 h-3 w-16 rounded-full" style={{ background: "linear-gradient(90deg, #ff8fc7, #ffb55c, #ffe16a, #8ddfd1)" }} />
            </div>
          </div>
        </div>

        <div className="absolute left-[2%] bottom-[13%] rounded-[24px] border border-[#ded2c0] bg-white/82 px-5 py-4 shadow-[0_16px_32px_rgba(84,64,40,0.06)]">
          <div className="flex items-center gap-3 text-[#2c241f]">
            <div className="grid h-10 w-10 place-items-center rounded-full" style={{ background: brand.pink }}>
              <Library className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-medium">Import your world</div>
              <div className="text-xs text-[#7b7066]">Links, series, and order — done.</div>
            </div>
          </div>
        </div>

        <div className="absolute right-[0%] bottom-[4%] rounded-[24px] border border-[#ded2c0] bg-white/82 px-5 py-4 shadow-[0_16px_32px_rgba(84,64,40,0.06)]">
          <div className="flex items-center gap-3 text-[#2c241f]">
            <div className="grid h-10 w-10 place-items-center rounded-full" style={{ background: brand.yellow }}>
              <PencilLine className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-medium">Shape the next release</div>
              <div className="text-xs text-[#7b7066]">Write, tighten, publish.</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Pill({ icon: Icon, label, color }: { icon: any; label: string; color: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#ddd0be] bg-white/62 px-4 py-2.5 text-sm text-[#5f544b] shadow-[0_8px_24px_rgba(92,72,49,0.04)]">
      <div className="grid h-7 w-7 place-items-center rounded-full" style={{ backgroundColor: color }}>
        <Icon className="h-3.5 w-3.5 text-[#2b241f]" />
      </div>
      {label}
    </div>
  );
}

export default function PaperStageLandingPage() {
  return (
    <div className="min-h-screen bg-[#f4ecdd] text-[#2b221d]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.45),transparent_34%),radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.28),transparent_24%)]" />

      <header className="relative mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-8 lg:px-10 lg:py-8">
        <Wordmark />
        <div className="flex items-center gap-2">
          <Link href="/auth/sign-in" className="rounded-full px-4 py-2 text-sm text-[#6c6158] transition hover:bg-white/55 hover:text-[#2b221d]">Sign in</Link>
          <Link href="/auth/sign-up" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]" style={{ backgroundColor: brand.pink }}>
            Start free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1400px] px-6 pb-20 pt-2 md:px-8 lg:px-10 lg:pb-24 lg:pt-6">
        <section className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-6">
          <div className="max-w-[520px]">
            <div className="mb-5 inline-flex items-center rounded-full border border-[#ddd0be] bg-white/62 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#71655c] shadow-[0_8px_24px_rgba(92,72,49,0.03)]">
              Paper Stage
            </div>

            <h1 className="max-w-[9ch] text-[3.6rem] font-semibold leading-[0.96] tracking-[-0.065em] text-[#2b221d] sm:text-[4.5rem] lg:text-[5.8rem]">
              Your work deserves a better home.
            </h1>

            <p className="mt-6 max-w-[28ch] text-[1.35rem] leading-[1.55] text-[#6d6157]">
              Create, organize, and share from one beautiful place.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/auth/sign-up" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px]" style={{ backgroundColor: brand.pink }}>
                Start with import <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/arivale" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dccfbe] bg-white/68 px-5 py-3.5 text-sm font-medium text-[#51463e] transition hover:bg-white/82">
                See a page <Play className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Pill icon={Library} label="Import" color={brand.pink} />
              <Pill icon={PencilLine} label="Write" color={brand.peach} />
              <Pill icon={PanelsTopLeft} label="Show" color={brand.yellow} />
            </div>
          </div>

          <div className="lg:pl-6">
            <HeroStage />
          </div>
        </section>
      </main>
    </div>
  );
}
