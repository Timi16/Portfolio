"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { me } from "@/lib/content"

function PaperBall() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <filter id="crumple" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency="0.038" numOctaves="3" seed="11" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#ffffff" surfaceScale="3.2" result="light">
            <feDistantLight azimuth="235" elevation="52" />
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceAlpha" operator="in" result="lit" />
          <feDisplacementMap in="lit" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <circle cx="100" cy="100" r="58" fill="#fff" filter="url(#crumple)" />
    </svg>
  )
}

export function PaperIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })

  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 9])
  const rotate = useTransform(scrollYProgress, [0, 0.55], [0, 60])
  const ballOpacity = useTransform(scrollYProgress, [0.3, 0.55], [1, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const sheet = useTransform(scrollYProgress, [0.35, 0.6], [0, 1])

  const open = () => document.getElementById("page")?.scrollIntoView({ behavior: "smooth" })

  return (
    <div ref={ref} className="relative h-[170vh]">
      <div className="grain sticky top-0 flex h-screen flex-col items-center overflow-hidden bg-wash">
        <p className="mt-9 font-mono text-[12px] text-dim [text-shadow:0_1px_0_rgba(255,255,255,0.7)] dark:[text-shadow:none]">
          {me.name} · {me.title.toLowerCase()}
        </p>

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            onClick={open}
            aria-label="Open the page"
            className="h-[170px] w-[170px] cursor-pointer drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)] focus:outline-none"
            style={{ scale, rotate, opacity: ballOpacity }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <PaperBall />
          </motion.button>
        </div>

        <motion.div style={{ opacity: hintOpacity }} className="absolute inset-x-0 bottom-6 flex flex-col items-center text-dim">
          <span className="font-hand text-[22px] leading-none">scroll to open</span>
          <span className="mt-2 font-hand text-[16px] leading-none text-faint">or tap the paper</span>
          <svg width="14" height="26" viewBox="0 0 14 26" className="mt-2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M7 1 C 6 9, 8 15, 7 24 M2 19 L7 24 L12 19" />
          </svg>
        </motion.div>

        <motion.div style={{ opacity: sheet }} className="pointer-events-none absolute inset-0 bg-paper" />
      </div>
    </div>
  )
}
