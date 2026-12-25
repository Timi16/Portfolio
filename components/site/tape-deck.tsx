"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { me } from "@/lib/content"
import { Section } from "./section"

function Reel({ spinning }: { spinning: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      className="h-[38px] w-[38px]"
      animate={spinning ? { rotate: 360 } : { rotate: 0 }}
      transition={spinning ? { duration: 2.2, repeat: Infinity, ease: "linear" } : { duration: 0.4 }}
    >
      <circle cx="20" cy="20" r="18" fill="#3a2a1e" />
      <circle cx="20" cy="20" r="11" fill="#f1ebe0" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x="18.6" y="10.5" width="2.8" height="5" rx="1" fill="#1b1612" transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="3" fill="#1b1612" />
    </motion.svg>
  )
}

export function TapeDeck() {
  const [playing, setPlaying] = useState(false)

  return (
    <Section id="tape" label="tape deck" eyebrow="on the tape deck">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
        <motion.button
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          aria-label={playing ? "Stop the tape" : "Play the tape"}
          initial={{ rotate: -2 }}
          whileHover={{ rotate: 0, y: -2 }}
          className="relative w-[330px] max-w-full rounded-[10px] bg-gradient-to-br from-[#3a352d] via-[#1f1b16] to-[#2b2620] p-[14px] pb-[46px] text-left shadow-[0_2px_2px_rgba(0,0,0,0.2),0_18px_28px_-12px_rgba(0,0,0,0.55)]"
        >
          {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((p) => (
            <span key={p} className={`absolute ${p} h-[7px] w-[7px] rounded-full bg-[#6b655b] ring-1 ring-black/40`} />
          ))}

          <div className="rounded-[5px] bg-[#f3ede0] px-3 pb-2 pt-2.5 [background-image:linear-gradient(115deg,rgba(0,0,0,0.04)_10%,transparent_30%,rgba(0,0,0,0.05)_55%,transparent_70%)]">
            <div className="flex items-center gap-2">
              <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#1f1b16] font-mono text-[10px] font-bold text-[#f3ede0]">
                A
              </span>
              <span className="font-hand text-[22px] font-bold leading-none text-[#5d564b]">
                {playing ? "build tape, vol. 1" : "blank tape"}
              </span>
            </div>
            <div className="mt-1.5 h-[3px] rounded bg-flame" />
            <p className="mt-1 pl-5 font-hand text-[16px] leading-tight text-[#8a8375]">
              {playing ? `the sound of a green build, ${me.name}` : `press play on something, ${me.name}`}
            </p>

            <div className="mx-auto mt-2 flex w-[170px] items-center justify-between rounded-[6px] bg-[#1b1612] px-2 py-1">
              <Reel spinning={playing} />
              <motion.span
                className="h-[2px] flex-1 bg-[#4a3a2c]"
                animate={playing ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.6 }}
                transition={{ duration: 1.2, repeat: playing ? Infinity : 0 }}
              />
              <Reel spinning={playing} />
            </div>

            <div className="mt-1.5 flex justify-between border-t border-[#d8d0bf] pt-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#6c6559]">
              <span>{playing ? "now playing ▸ npm test" : "nothing on right now"}</span>
              <span>C-60</span>
            </div>
          </div>

          <div className="absolute bottom-[10px] left-1/2 flex -translate-x-1/2 items-center gap-5">
            <span className="h-[9px] w-[9px] rounded-full bg-[#0f0d0b]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[#0f0d0b]" />
            <span className="h-[7px] w-[30px] rounded-sm bg-[#0f0d0b]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[#0f0d0b]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[#0f0d0b]" />
          </div>
        </motion.button>

        <p className="font-hand text-[20px] leading-none text-dim sm:mb-3">{playing ? "ahh, that’s better" : "quiet in here"}</p>
      </div>
    </Section>
  )
}
