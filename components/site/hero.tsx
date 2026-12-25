"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { me } from "@/lib/content"
import { Bolt } from "./top-bar"
import { Wave } from "./section"

const words = ["I’m", "Timmy,", "and", "I", "love", "building"]
const tail = ["and", "learning", "about", "new", "problems."]

function HelloArrow() {
  // Loops down from the "hello" dot and hands over to the dotted rail.
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -left-[60px] -top-[116px] hidden h-[330px] w-[90px] text-ink lg:block"
      viewBox="0 0 90 330"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M28 6 C -4 60, -10 150, 10 196 C 22 224, 52 226, 50 204 C 48 182, 18 186, 16 210 C 14 236, 34 258, 50 276" />
      <path d="M41 268 L52 279 L52 263" />
      <path d="M54 286 C 52 302, 34 316, 28 330" strokeDasharray="0 5" className="text-faint" stroke="currentColor" />
    </svg>
  )
}

function Polaroid() {
  return (
    <motion.div
      initial={{ rotate: 8, opacity: 0, y: 10 }}
      animate={{ rotate: 6, opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      whileHover={{ rotate: -2, scale: 1.04 }}
      className="sticker absolute right-[-170px] top-[80px] hidden w-[98px] rounded-[2px] p-[6px] pb-[18px] xl:block"
    >
      <Image src={me.photo} alt={`${me.name}`} width={86} height={86} className="h-[86px] w-[86px] object-cover grayscale" />
    </motion.div>
  )
}

function Stamp() {
  const text = "LAGOS · NIGERIA · WAT ·"
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="sticker absolute right-[-150px] top-[200px] hidden h-[74px] w-[74px] rounded-full xl:block"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full text-flame"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="stamp-circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
        </defs>
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.5 3" />
        <text fontSize="10.5" fontWeight="700" fill="currentColor" fontFamily="var(--font-mono)">
          <textPath href="#stamp-circle" textLength="222" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      <svg viewBox="0 0 30 20" className="absolute left-1/2 top-1/2 h-[17px] w-[24px] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[2px]">
        <rect width="10" height="20" fill="#008753" />
        <rect x="10" width="10" height="20" fill="#fff" />
        <rect x="20" width="10" height="20" fill="#008753" />
      </svg>
    </motion.div>
  )
}

function Underline() {
  return (
    <svg aria-hidden className="absolute -bottom-[6px] left-0 h-[10px] w-full text-flame" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none">
      <motion.path
        d="M2 6 C 40 2, 90 9, 130 5 S 185 3, 198 6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.1, duration: 0.7, ease: "easeInOut" }}
      />
    </svg>
  )
}

export function Hero() {
  const word = (w: string, i: number) => (
    <motion.span
      key={w + i}
      className="inline-block"
      initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
    >
      {w}&nbsp;
    </motion.span>
  )

  return (
    <section className="relative mt-20 pb-24 sm:mt-28">
      <HelloArrow />
      <div aria-hidden className="pointer-events-none absolute -left-[170px] bottom-0 top-[214px] hidden w-[170px] lg:block">
        <Wave className="top-0 h-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, rotate: -20, scale: 0.6 }}
        animate={{ opacity: 1, rotate: -8, scale: 1 }}
        transition={{ delay: 0.7, type: "spring", stiffness: 200, damping: 12 }}
        whileHover={{ rotate: 6, scale: 1.1 }}
        className="absolute right-[-110px] top-[10px] hidden xl:block"
      >
        <Bolt className="h-12 w-12 text-[#F7C531] drop-shadow-[0_0_0_white] [filter:drop-shadow(0_0_0_#fff)_drop-shadow(2px_0_0_#fff)_drop-shadow(-2px_0_0_#fff)_drop-shadow(0_2px_0_#fff)_drop-shadow(0_-2px_0_#fff)_drop-shadow(0_6px_6px_rgba(0,0,0,0.3))]" />
      </motion.div>
      <Polaroid />
      <Stamp />

      <h1 className="max-w-[500px] text-balance text-[30px] font-medium leading-[1.22] tracking-[-0.02em] sm:text-[34px]">
        {words.map(word)}
        <motion.span
          className="relative inline-block font-hand text-[1.15em] font-bold leading-none text-flame"
          initial={{ opacity: 0, y: 8, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          hard things
          <Underline />
        </motion.span>
        &nbsp;
        {tail.map((w, i) => word(w, i + words.length + 2))}
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-7 space-y-4 text-dim"
      >
        <p className="max-w-[58ch] text-pretty">
          Software engineer, five years in, and mobile when the job needs it. Most of what I build moves money: ride payments that settle
          on-chain, Soroban smart contracts in Rust, and services that check every payment against the ledger before
          they count it. Mostly TypeScript and Rust. I like owning a problem from the first sketch to the day it is
          quietly doing its job in production.
        </p>
        <p className="max-w-[58ch] text-pretty">
          Lately that has meant{" "}
          <a className="link" href="https://wheelersng.com" target="_blank" rel="noreferrer">
            Wheelers
          </a>
          ,{" "}
          <a className="link" href="https://stellar.org" target="_blank" rel="noreferrer">
            Stellar
          </a>{" "}
          and{" "}
          <a className="link" href="https://z.cash" target="_blank" rel="noreferrer">
            Zcash
          </a>
          .
        </p>
      </motion.div>
    </section>
  )
}
