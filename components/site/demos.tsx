"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const card = "mt-5 rounded-xl border border-line bg-wash/60 px-4 pb-3.5 pt-4"
const foot = "mt-3.5 border-t border-line pt-3 font-mono text-[11px] text-faint"
const btn =
  "rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:bg-wash active:translate-y-px disabled:opacity-40"

/* ───────────── Wheelers: one ride, as events on Kafka ───────────── */

const ROUTE = "M 18 40 C 70 6, 120 58, 170 26 S 250 18, 282 34"
const STEPS = [
  { topic: "ride.requested", note: "Yaba → Victoria Island", at: 0 },
  { topic: "driver.offered", note: "₦4,200 · 3 min away", at: 0 },
  { topic: "ride.accepted", note: "rider took the offer", at: 0.03 },
  { topic: "ride.started", note: "gps stream open", at: 1 },
  { topic: "ride.completed", note: "11.2 km · 26 min", at: 1 },
  { topic: "payment.settled", note: "on-chain ✓", at: 1 },
]

export function WheelersDemo() {
  const [step, setStep] = useState(-1)
  const [ride, setRide] = useState(1040)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const request = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setRide((r) => r + 1)
    setStep(0)
    const delays = [0, 700, 1300, 1900, 4200, 4900]
    delays.forEach((d, i) => timers.current.push(setTimeout(() => setStep(i), d)))
  }

  const running = step >= 0 && step < STEPS.length - 1
  const progress = step < 0 ? 0 : STEPS[step].at

  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-dim">ride #{ride}</span>
        <button className={btn} onClick={request} disabled={running}>
          {running ? "on the way…" : step === STEPS.length - 1 ? "another ride" : "request a ride"}
        </button>
      </div>

      <svg viewBox="0 0 300 62" className="mt-3 block h-auto w-full" aria-hidden>
        <path d={ROUTE} fill="none" stroke="rgb(var(--line))" strokeWidth="4" strokeLinecap="round" />
        <motion.path
          d={ROUTE}
          fill="none"
          stroke="rgb(var(--flame))"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: progress }}
          transition={{ duration: step === 3 ? 2.3 : 0.4, ease: "easeInOut" }}
        />
        <circle cx="18" cy="40" r="4" fill="rgb(var(--ink))" />
        <circle cx="282" cy="34" r="4" fill="none" stroke="rgb(var(--ink))" strokeWidth="1.6" />
        <text x="18" y="56" fontSize="7" fill="rgb(var(--faint))" fontFamily="var(--font-mono)" textAnchor="middle">
          yaba
        </text>
        <text x="282" y="50" fontSize="7" fill="rgb(var(--faint))" fontFamily="var(--font-mono)" textAnchor="middle">
          v.i.
        </text>
        <g
          style={{
            offsetPath: `path("${ROUTE}")`,
            offsetDistance: `${progress * 100}%`,
            transition: `offset-distance ${step === 3 ? 2.3 : 0.4}s ease-in-out`,
          }}
        >
          <rect x="-6" y="-3.5" width="12" height="7" rx="2.5" fill="rgb(var(--flame))" />
        </g>
      </svg>

      <ul className="mt-2 space-y-1 font-mono text-[11px]">
        {STEPS.map((s, i) => (
          <li
            key={s.topic}
            className={`flex justify-between gap-3 transition-colors duration-300 ${
              i <= step ? "text-ink" : "text-faint/60"
            }`}
          >
            <span>
              <span className={i <= step ? "text-flame" : ""}>●</span> {s.topic}
            </span>
            <span className="truncate text-dim">{i <= step ? s.note : "…"}</span>
          </li>
        ))}
      </ul>

      <p className={foot}>simulated · services never call each other, everything flows through kafka</p>
    </div>
  )
}

/* ───────────── Stellar: a payment counts once, if the ledger says so ───────────── */

type Entry = { id: number; ledger: number; amount: string; verdict: string; tone: "ok" | "warn" | "dim" }

export function StellarDemo() {
  const [status, setStatus] = useState<"unpaid" | "review" | "paid">("unpaid")
  const [log, setLog] = useState<Entry[]>([])
  const ledger = useRef(53_018_402)
  const id = useRef(0)

  const pay = (amount: number) => {
    ledger.current += 1 + Math.floor(Math.random() * 3)
    let verdict: string
    let tone: Entry["tone"]
    if (status === "paid") {
      verdict = "duplicate · not counted"
      tone = "dim"
    } else if (amount === 25) {
      verdict = "exact match · paid"
      tone = "ok"
      setStatus("paid")
    } else {
      verdict = "short by 5.00 · to review"
      tone = "warn"
      setStatus("review")
    }
    id.current += 1
    setLog((l) => [{ id: id.current, ledger: ledger.current, amount: amount.toFixed(2), verdict, tone }, ...l].slice(0, 4))
  }

  const reset = () => {
    setStatus("unpaid")
    setLog([])
  }

  const badge = {
    unpaid: "bg-paper text-dim",
    review: "bg-[#F7C531]/25 text-[#8a6400] dark:text-[#F7C531]",
    paid: "bg-[#1d9a5b]/15 text-[#167a48] dark:text-[#4fd18f]",
  }[status]

  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[13px]">Order #1042</div>
          <div className="font-mono text-[11px] text-dim">25.00 USDC · memo 1042</div>
        </div>
        <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${badge}`}>{status}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button className={btn} onClick={() => pay(25)}>
          pay 25.00
        </button>
        <button className={btn} onClick={() => pay(20)}>
          pay 20.00
        </button>
        <button className={`${btn} ml-auto`} onClick={reset} disabled={!log.length}>
          reset
        </button>
      </div>

      <ul className="mt-3 min-h-[76px] space-y-1 font-mono text-[11px]">
        <AnimatePresence initial={false}>
          {log.length === 0 && (
            <motion.li key="empty" className="text-faint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              waiting for the ledger…
            </motion.li>
          )}
          {log.map((e) => (
            <motion.li
              key={e.id}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between gap-3"
            >
              <span className="text-dim">
                #{e.ledger.toLocaleString("en-US")} <span className="text-ink">{e.amount}</span>
              </span>
              <span
                className={
                  e.tone === "ok" ? "text-[#167a48] dark:text-[#4fd18f]" : e.tone === "warn" ? "text-flame" : "text-faint line-through"
                }
              >
                {e.verdict}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <p className={foot}>simulated · a payment counts once, and only if the ledger says so · tap pay twice</p>
    </div>
  )
}

/* ───────────── Zcash: same payment, two ways ───────────── */

const GLYPHS = "▓▒░█▚▞"

function Scramble({ text, hidden }: { text: string; hidden: boolean }) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    let frame = 0
    const t = setInterval(() => {
      frame++
      setOut(
        text
          .split("")
          .map((c, i) => {
            if (c === " " || c === "." || c === "…") return c
            const settled = frame > i * 0.7 + 3
            if (!settled) return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            return hidden ? "█" : c
          })
          .join(""),
      )
      if (frame > text.length * 0.7 + 4) clearInterval(t)
    }, 32)
    return () => clearInterval(t)
  }, [hidden, text])
  return <span className={hidden ? "text-faint" : "text-ink"}>{out}</span>
}

export function ZcashDemo() {
  const [shielded, setShielded] = useState(false)

  const rows = shielded
    ? [
        ["from", "zs1q8f…m4n7", true],
        ["to", "zs1r2k…9xq3", true],
        ["amount", "1.25 ZEC", true],
        ["memo", "rent, december", true],
      ]
    : [
        ["from", "t1Vx7…9fQe", false],
        ["to", "t1Lm2…3kZa", false],
        ["amount", "1.25 ZEC", false],
        ["memo", "rent, december", false],
      ]

  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-dim">what the chain shows</span>
        <div role="group" className="flex rounded-md border border-line bg-paper p-0.5 font-mono text-[11px]">
          {(["transparent", "shielded"] as const).map((m) => {
            const active = (m === "shielded") === shielded
            return (
              <button
                key={m}
                onClick={() => setShielded(m === "shielded")}
                className={`relative rounded px-2 py-0.5 transition-colors ${active ? "text-paper" : "text-dim hover:text-ink"}`}
              >
                {active && (
                  <motion.span layoutId="zmode" className="absolute inset-0 rounded bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">{m}</span>
              </button>
            )
          })}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-[64px_1fr] gap-y-1.5 font-mono text-[12px]">
        {rows.map(([k, v, h]) => (
          <div key={k as string} className="contents">
            <dt className="text-faint">{k}</dt>
            <dd className="truncate">
              <Scramble text={v as string} hidden={h as boolean} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex items-center gap-2 font-mono text-[11px]">
        <span className="rounded-full bg-[#1d9a5b]/15 px-2 py-0.5 text-[#167a48] dark:text-[#4fd18f]">proof valid ✓</span>
        <span className="text-faint">{shielded ? "nobody sees who, or how much" : "everybody sees everything"}</span>
      </div>

      <p className={foot}>simulated · same payment, and the network can still check it adds up</p>
    </div>
  )
}
