"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { links, me } from "@/lib/content"
import { Section } from "./section"
import { describeDiff, useLagosTime } from "./use-lagos-time"

export function Contact() {
  const time = useLagosTime()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${me.email}`
    }
  }

  return (
    <Section id="contact" label="contact" eyebrow="contact" className="pb-16">
      <motion.div
        aria-hidden
        initial={{ rotate: -40, scale: 0.5, opacity: 0 }}
        whileInView={{ rotate: -14, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 220, damping: 12 }}
        whileHover={{ rotate: -4 }}
        className="sticker absolute -top-[4px] right-0 hidden rounded-full bg-flame px-3.5 py-1 font-hand text-[22px] font-bold text-white ring-white sm:block dark:bg-flame dark:ring-white"
      >
        say hi!
        <span className="absolute -bottom-[7px] left-6 h-3 w-3 rotate-45 bg-flame" />
      </motion.div>

      <div className="flex items-center gap-2">
        <a
          href={`mailto:${me.email}`}
          className="break-all border-b border-line pb-1 font-hand text-[30px] font-bold leading-none text-ink transition-colors hover:border-ink sm:text-[38px]"
        >
          {me.email}
        </a>
        <button
          onClick={copy}
          aria-label="Copy email"
          className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-wash text-dim transition-colors hover:text-ink"
        >
          {copied ? (
            <svg viewBox="0 0 12 12" className="h-[11px] w-[11px]" aria-hidden>
              <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" className="h-[11px] w-[11px]" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.1">
              <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2" />
              <path d="M2 8V2.8C2 2.4 2.4 2 2.8 2H8" />
            </svg>
          )}
        </button>
        {copied && <span className="font-mono text-[11px] text-faint">copied</span>}
      </div>

      <p className="mt-5 text-dim">
        {time ? (
          <>
            It’s{" "}
            <span className="text-ink tabular-nums">
              {time.h}:{time.m}
            </span>{" "}
            where I am, {describeDiff(time.diff)}.
          </>
        ) : (
          <>&nbsp;</>
        )}
      </p>

      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="link">
              {l.label}
              <span className="ml-0.5 text-[11px] text-faint">↗</span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="mt-24 flex items-center justify-between border-t border-line pt-6 font-mono text-[11px] text-dim">
        <span className="flex items-center gap-2">
          <span className="relative grid h-[11px] w-[11px] place-items-center rounded-full bg-[#1d9a5b]/20">
            <span className="h-[5px] w-[5px] rounded-full bg-[#1d9a5b]" />
          </span>
          All systems normal
        </span>
        <span className="text-faint">© {new Date().getFullYear()} {me.name}</span>
      </footer>
    </Section>
  )
}
