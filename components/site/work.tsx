"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { work, type Job } from "@/lib/content"
import { Flag } from "./flag"
import { Section } from "./section"
import { StellarDemo, WheelersDemo, ZcashDemo } from "./demos"

const demos = { wheelers: WheelersDemo, stellar: StellarDemo, zcash: ZcashDemo }

function Logo({ job }: { job: Job }) {
  return (
    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center overflow-hidden rounded-[6px] border border-line bg-white">
      <Image
        src={job.logo}
        alt=""
        width={22}
        height={22}
        className={job.logo.includes("wheelers") ? "h-full w-full" : "h-[14px] w-[14px] object-contain"}
      />
    </span>
  )
}

function Plus({ open }: { open: boolean }) {
  return (
    <motion.svg viewBox="0 0 12 12" className="h-[11px] w-[11px] text-dim" animate={{ rotate: open ? 45 : 0 }} aria-hidden>
      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </motion.svg>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" className="h-[10px] w-[10px] text-faint" aria-hidden>
      <path d="M3 9 9 3M4.5 3H9v4.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function Row({ job, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  const Demo = job.demo ? demos[job.demo] : null
  const expandable = Boolean(Demo)

  const inner = (
    <>
      <span className="flex min-w-0 items-center gap-2.5 sm:w-[180px]">
        <Logo job={job} />
        <span className="truncate font-medium">{job.company}</span>
      </span>
      <span className="hidden flex-1 truncate text-dim sm:block">{job.role}</span>
      <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-dim">
        <Flag region={job.region} />
        <span className="hidden sm:inline">{job.country}</span>
      </span>
      <span className="grid w-4 place-items-center">{expandable ? <Plus open={open} /> : job.url ? <Arrow /> : null}</span>
    </>
  )

  const rowClass =
    "flex w-full items-center gap-3 rounded-lg px-3 py-[9px] text-left transition-colors hover:bg-wash/80 focus-visible:bg-wash focus-visible:outline-none"

  return (
    <li>
      {expandable ? (
        <button className={rowClass} onClick={onToggle} aria-expanded={open}>
          {inner}
        </button>
      ) : job.url ? (
        <a className={rowClass} href={job.url} target="_blank" rel="noreferrer">
          {inner}
        </a>
      ) : (
        <div className={rowClass}>{inner}</div>
      )}

      <AnimatePresence initial={false}>
        {open && Demo && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-7 pt-2">
              <p className="text-[13px] text-dim sm:hidden">{job.role}</p>
              <p className="max-w-[52ch] text-pretty text-dim">{job.blurb}</p>
              <Demo />
              <div className="mt-4 flex items-center justify-between gap-4 text-[13px]">
                {job.url ? (
                  <a className="link" href={job.url} target="_blank" rel="noreferrer">
                    {job.url.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <span />
                )}
                <span className="font-mono text-[11px] text-faint">{job.country} · Remote</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Work() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <Section id="work" label="work">
      <div className="pointer-events-none absolute -right-[150px] top-[2px] hidden w-[130px] text-dim xl:block">
        <svg viewBox="0 0 40 30" className="h-[26px] w-[34px]" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M38 26 C 26 26, 10 22, 5 5 M2 11 L5 4 L11 8" />
        </svg>
        <p className="-mt-1 ml-8 font-hand text-[18px] leading-[1.05]">psst, the first three open up</p>
      </div>

      <ul className="-mx-3">
        {work.map((job) => (
          <Row key={job.id} job={job} open={open === job.id} onToggle={() => setOpen((o) => (o === job.id ? null : job.id))} />
        ))}
      </ul>
    </Section>
  )
}
