"use client"

import { useEffect, useState } from "react"
import { me } from "@/lib/content"

// Lagos is UTC+1 all year (no daylight saving).
const LAGOS_OFFSET_HOURS = 1

export function useLagosTime() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  if (!now) return null

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: me.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00"

  const visitorOffset = -now.getTimezoneOffset() / 60
  const diff = LAGOS_OFFSET_HOURS - visitorOffset

  return { h: get("hour"), m: get("minute"), s: get("second"), diff }
}

export function describeDiff(diff: number) {
  if (diff === 0) return "the same time as you"
  const n = Math.abs(diff)
  const hours = Number.isInteger(n) ? `${n}h` : `${n.toFixed(1)}h`
  return `${hours} ${diff > 0 ? "ahead of" : "behind"} you`
}
