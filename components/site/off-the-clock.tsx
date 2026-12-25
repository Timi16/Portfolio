"use client"

import { motion, useAnimationControls } from "framer-motion"
import { useState } from "react"
import { Section } from "./section"

const NAVY = "#1B2A6B"
const GOLD = "#D4A82A"

type Pose = "folded" | "dance" | "wide"

type Player = { name: string; number: number; skin: string; hair: "buzz" | "twists" | "crop"; pose: Pose; move: string }

const players: Player[] = [
  { name: "Mbappé", number: 10, skin: "#7A4A2A", hair: "buzz", pose: "folded", move: "arms folded, unbothered" },
  { name: "Vini Jr.", number: 7, skin: "#5E3A22", hair: "twists", pose: "dance", move: "the dance" },
  { name: "Bellingham", number: 5, skin: "#8E5A36", hair: "crop", pose: "wide", move: "arms out, take it in" },
]

function Hair({ kind }: { kind: Player["hair"] }) {
  if (kind === "buzz") return <path d="M39.5 22 C 40 12, 60 12, 60.5 22 C 56 18, 44 18, 39.5 22 Z" fill="#1a120c" />
  if (kind === "twists")
    return (
      <g fill="#1a120c">
        <path d="M38.5 24 C 38 9, 62 9, 61.5 24 C 57 17, 43 17, 38.5 24 Z" />
        {[40, 44, 48, 52, 56, 60].map((x) => (
          <circle key={x} cx={x} cy={14 + Math.abs(50 - x) * 0.35} r="2.6" />
        ))}
      </g>
    )
  return <path d="M39 23 C 38 10, 62 10, 61 23 C 58 15, 46 14, 39 23 Z" fill="#1a120c" />
}

function Arms({ pose, skin }: { pose: Pose; skin: string }) {
  const sleeve = { stroke: "#fff", strokeWidth: 8, strokeLinecap: "round" as const }
  const arm = { stroke: skin, strokeWidth: 6, strokeLinecap: "round" as const }
  if (pose === "folded")
    return (
      <g fill="none">
        <path d="M35 46 L31 62" {...sleeve} />
        <path d="M65 46 L69 62" {...sleeve} />
        <path d="M31 62 L36 77 L64 79" {...arm} />
        <path d="M69 62 L64 75 L36 78" {...arm} />
      </g>
    )
  if (pose === "wide")
    return (
      <g fill="none">
        <path d="M35 46 L22 40" {...sleeve} />
        <path d="M65 46 L78 40" {...sleeve} />
        <path d="M22 40 L8 28" {...arm} />
        <path d="M78 40 L92 28" {...arm} />
      </g>
    )
  return (
    <g fill="none">
      <path d="M35 46 L25 55" {...sleeve} />
      <path d="M25 55 L13 46" {...arm} />
      <path d="M65 46 L75 38" {...sleeve} />
      <path d="M75 38 L79 22" {...arm} />
    </g>
  )
}

function Figure({ p }: { p: Player }) {
  return (
    <svg viewBox="0 0 100 180" className="h-[150px] w-[84px] overflow-visible" aria-hidden>
      <ellipse cx="50" cy="172" rx="26" ry="4" fill="rgba(0,0,0,0.12)" />
      {/* legs, socks, boots */}
      <rect x="37" y="106" width="9" height="26" rx="3" fill={p.skin} />
      <rect x="54" y="106" width="9" height="26" rx="3" fill={p.skin} />
      <rect x="36.5" y="128" width="10" height="34" rx="3" fill="#fff" stroke="#e4dfd3" strokeWidth="0.8" />
      <rect x="53.5" y="128" width="10" height="34" rx="3" fill="#fff" stroke="#e4dfd3" strokeWidth="0.8" />
      <rect x="36.5" y="130" width="10" height="2" fill={GOLD} />
      <rect x="53.5" y="130" width="10" height="2" fill={GOLD} />
      <path d="M33 163 h14 v5 h-16 z" fill="#111" />
      <path d="M53 163 h14 l2 5 h-16 z" fill="#111" />
      {/* shorts */}
      <path d="M33 86 L67 86 L70 110 L53 111 L50 101 L47 111 L30 110 Z" fill="#fff" stroke="#e4dfd3" strokeWidth="0.8" />
      {/* shirt */}
      <path d="M35 43 Q50 38 65 43 L67 88 L33 88 Z" fill="#fff" stroke="#e4dfd3" strokeWidth="0.8" />
      <path d="M44 41.5 Q50 47 56 41.5" fill="none" stroke={GOLD} strokeWidth="1.6" />
      <path d="M33.5 84 L66.5 84" stroke={NAVY} strokeWidth="1.2" opacity="0.5" />
      <text x="50" y="66" textAnchor="middle" fontSize="16" fontWeight="700" fill={NAVY} fontFamily="var(--font-sans)">
        {p.number}
      </text>
      {/* neck + head */}
      <rect x="46" y="34" width="8" height="8" fill={p.skin} />
      <circle cx="50" cy="25" r="11" fill={p.skin} />
      <Hair kind={p.hair} />
      <Arms pose={p.pose} skin={p.skin} />
    </svg>
  )
}

function Celebrating({ p }: { p: Player }) {
  const controls = useAnimationControls()
  const play = () => {
    if (p.pose === "dance")
      controls.start({ rotate: [0, -9, 9, -9, 9, 0], y: [0, -3, 0, -3, 0, 0], transition: { duration: 1.1 } })
    else if (p.pose === "wide") controls.start({ y: [0, -18, 0, -10, 0], scale: [1, 1.05, 1, 1.03, 1], transition: { duration: 0.9 } })
    else controls.start({ rotate: [0, -3, 0], y: [0, -6, 0], transition: { duration: 0.7 } })
  }
  return (
    <button onClick={play} className="group flex flex-col items-center focus:outline-none" aria-label={`${p.name}: ${p.move}`}>
      <motion.div animate={controls} style={{ originY: 1 }}>
        <motion.div animate={{ y: [0, -1.5, 0] }} transition={{ duration: 3 + p.number * 0.1, repeat: Infinity, ease: "easeInOut" }}>
          <Figure p={p} />
        </motion.div>
      </motion.div>
      <span className="mt-1 font-hand text-[19px] leading-none text-ink">
        {p.name} <span className="font-mono text-[10px] text-faint">{p.number}</span>
      </span>
    </button>
  )
}

/* ───────────── a penalty vs a keeper who guesses ───────────── */

type Side = -1 | 0 | 1

function Penalty() {
  const [shot, setShot] = useState<{ aim: Side; dive: Side; n: number } | null>(null)
  const [score, setScore] = useState({ you: 0, keeper: 0 })
  const [busy, setBusy] = useState(false)

  const shoot = (aim: Side) => {
    if (busy) return
    const dive = ([-1, 0, 1] as Side[])[Math.floor(Math.random() * 3)]
    setBusy(true)
    setShot({ aim, dive, n: (shot?.n ?? 0) + 1 })
    setTimeout(() => {
      setScore((s) => (aim === dive ? { ...s, keeper: s.keeper + 1 } : { ...s, you: s.you + 1 }))
      setBusy(false)
    }, 650)
  }

  const saved = shot && shot.aim === shot.dive
  const ballX = shot ? 80 + shot.aim * 46 : 80
  const ballY = shot ? 38 : 104

  return (
    <div className="w-[170px]">
      <div className="sticker relative overflow-hidden rounded-[6px] bg-[#5b9a4e] ring-0 dark:bg-[#3f7536]">
        <svg viewBox="0 0 160 120" className="block h-auto w-full">
          <defs>
            <pattern id="net" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M0 0 L7 7 M7 0 L0 7" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
            </pattern>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} y={i * 30} width="160" height="15" fill="rgba(255,255,255,0.06)" />
          ))}
          <rect x="18" y="14" width="124" height="52" fill="url(#net)" />
          <path d="M18 66 V14 H142 V66" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          <path d="M0 66 H160" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
          {/* keeper */}
          <motion.g
            initial={false}
            animate={{ x: shot ? shot.dive * 40 : 0, rotate: shot ? shot.dive * 70 : 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ originX: "80px", originY: "60px" }}
          >
            <rect x="74" y="36" width="12" height="17" rx="3" fill="#2b2b2b" />
            <rect x="75" y="52" width="4" height="12" rx="2" fill="#2b2b2b" />
            <rect x="81" y="52" width="4" height="12" rx="2" fill="#2b2b2b" />
            <path d="M74 40 L64 30 M86 40 L96 30" stroke="#2b2b2b" strokeWidth="4" strokeLinecap="round" />
            <circle cx="80" cy="30" r="5" fill="#6b4226" />
          </motion.g>
          {/* ball */}
          <motion.g
            key={shot?.n ?? 0}
            initial={{ x: 80, y: 104, scale: 1 }}
            animate={{ x: saved ? 80 + (shot?.aim ?? 0) * 30 : ballX, y: saved ? 58 : ballY, scale: shot ? 0.6 : 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <circle r="6" fill="#fff" stroke="#222" strokeWidth="0.8" />
            <path d="M0 -2.6 L2.5 -0.8 L1.5 2.2 L-1.5 2.2 L-2.5 -0.8 Z" fill="#222" />
          </motion.g>
          {/* aim zones */}
          {([-1, 0, 1] as Side[]).map((s) => (
            <rect
              key={s}
              x={18 + (s + 1) * 41.3}
              y={14}
              width={41.3}
              height={52}
              fill="transparent"
              className="cursor-crosshair hover:fill-white/10"
              onClick={() => shoot(s)}
            />
          ))}
        </svg>
      </div>
      <p className="mt-2 text-[13px] text-dim">
        <span className="font-hand text-[19px] font-bold text-flame">take a pen</span> vs a keeper who guesses
      </p>
      <p className="font-mono text-[11px] text-faint">
        {score.you + score.keeper === 0 ? (
          "tap a corner of the goal"
        ) : (
          <>
            you <span className="text-ink">{score.you}</span> – <span className="text-ink">{score.keeper}</span> keeper
            {shot && !busy ? (saved ? " · saved!" : " · goal!") : ""}
          </>
        )}
      </p>
    </div>
  )
}

function Stickers() {
  return (
    <div aria-hidden className="pointer-events-none absolute -right-[6px] -top-[46px] hidden h-[110px] w-[110px] sm:block">
      <motion.div
        initial={{ rotate: 30, scale: 0.6, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="sticker pointer-events-auto absolute right-0 top-0 grid h-[42px] w-[42px] place-items-center rounded-full"
        whileHover={{ rotate: 180 }}
      >
        <svg viewBox="0 0 40 40" className="h-[36px] w-[36px]">
          <circle cx="20" cy="20" r="18" fill="#fff" stroke="#111" strokeWidth="2" />
          <path d="M20 12 L27 17 L24.5 25.5 L15.5 25.5 L13 17 Z" fill="#111" />
          <path d="M20 12 V3 M27 17 L36 14 M24.5 25.5 L30 33 M15.5 25.5 L10 33 M13 17 L4 14" stroke="#111" strokeWidth="1.8" />
        </svg>
      </motion.div>
      <motion.div
        initial={{ rotate: -30, scale: 0.6, opacity: 0 }}
        whileInView={{ rotate: -12, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.12, type: "spring", stiffness: 200, damping: 12 }}
        className="sticker pointer-events-auto absolute left-0 top-[34px] grid h-[48px] w-[48px] place-items-center rounded-[10px]"
        style={{ background: NAVY }}
        whileHover={{ rotate: 6, scale: 1.08 }}
      >
        <svg viewBox="0 0 24 24" className="h-[26px] w-[26px]" fill={GOLD}>
          <path d="M3 18h18l-1.5-9-4.5 4-3-7-3 7-4.5-4L3 18Zm0 1.6h18V21H3z" />
        </svg>
      </motion.div>
    </div>
  )
}

export function OffTheClock() {
  return (
    <Section id="off" label="off the clock" eyebrow="off the clock">
      <Stickers />
      <p className="text-dim">
        <span className="text-ink">Football</span>, and Real Madrid above all of it.{" "}
        <span className="font-hand text-[20px] font-bold text-flame">(tap the lads)</span>
      </p>

      <div className="mt-7 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <Penalty />
        <div className="relative flex items-end gap-1 sm:gap-2">
          {players.map((p) => (
            <Celebrating key={p.name} p={p} />
          ))}
          <p
            className="mb-[46px] -rotate-6 self-end font-hand text-[24px] font-bold leading-[0.95]"
            style={{ color: NAVY }}
          >
            <span className="dark:text-[#8EA2F0]">
              Hala
              <br />
              Madrid!
            </span>
          </p>
        </div>
      </div>
    </Section>
  )
}
