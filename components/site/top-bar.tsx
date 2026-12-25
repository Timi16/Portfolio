"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { me } from "@/lib/content"
import { useLagosTime } from "./use-lagos-time"

export function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M13.5 2 4 13.5h6.5L9 22l10-12.5h-6.6L13.5 2Z" fill="currentColor" />
    </svg>
  )
}

export function TopBar() {
  const time = useLagosTime()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="relative flex items-center justify-between">
      <div className="pointer-events-none absolute -left-[170px] top-1/2 hidden -translate-y-1/2 items-center gap-2 lg:flex lg:w-[142px] lg:justify-end">
        <span className="font-hand text-[19px] leading-none text-ink">hello</span>
        <span className="h-[9px] w-[9px] rounded-full bg-flame" />
      </div>

      <div className="flex items-center gap-2.5">
        <Image src={me.photo} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-full object-cover" />
        <span className="font-medium">{me.name}</span>
        <Bolt className="-ml-1 h-[14px] w-[14px] text-flame" />
        <span className="text-dim">
          {me.title}, {me.city}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-[11px] tabular-nums text-dim sm:inline">
          {time ? (
            <>
              {time.h}
              <span className="animate-pulse text-faint">:</span>
              {time.m}
              <span className="text-faint">:</span>
              {time.s} <span className="text-faint">{me.tz}</span>
            </>
          ) : (
            <span className="text-faint">--:--:-- {me.tz}</span>
          )}
        </span>
        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label="Toggle dark mode"
          className="grid h-6 w-6 place-items-center rounded-full text-dim transition-colors hover:bg-wash hover:text-ink"
        >
          <svg viewBox="0 0 16 16" className="h-[14px] w-[14px]" aria-hidden>
            <circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.8a6.2 6.2 0 0 1 0 12.4Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  )
}
