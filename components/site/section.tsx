"use client"

import { motion } from "framer-motion"
import type React from "react"

// A dotted wave that starts and ends at the same x, so sections join up.
export function Wave({ loop, className = "top-[22px] h-[calc(100%-14px)]" }: { loop?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      className={`absolute left-[118px] w-10 text-faint ${className}`}
      viewBox="0 0 40 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M20 0 C 36 18, 4 36, 20 50 S 38 82, 20 100"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="0 5"
        vectorEffect="non-scaling-stroke"
      />
      {loop && (
        <ellipse
          cx="27"
          cy="52"
          rx="9"
          ry="4.5"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="0 4"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  )
}

export function Rail({ label, loop = true }: { label: string; loop?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute -left-[170px] top-0 hidden h-full w-[170px] lg:block">
      <div className="absolute right-[28px] top-0 flex items-center gap-2">
        <span className="font-hand text-[19px] leading-none text-faint">{label}</span>
        <span className="h-[9px] w-[9px] rounded-full border-[1.3px] border-faint bg-paper" />
      </div>
      <Wave loop={loop} />
    </div>
  )
}

export function Section({
  id,
  label,
  eyebrow,
  aside,
  children,
  className = "",
}: {
  id: string
  label: string
  eyebrow?: string
  aside?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative pb-24 ${className}`}>
      <Rail label={label} />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {(eyebrow || aside) && (
          <div className="mb-5 flex items-baseline justify-between">
            {eyebrow && <h2 className="eyebrow">{eyebrow}</h2>}
            {aside}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  )
}
