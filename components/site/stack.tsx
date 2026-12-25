"use client"

import { motion } from "framer-motion"
import { stack } from "@/lib/content"
import { Section } from "./section"

function Icon({ name }: { name: string }) {
  // Simple Icons SVGs, tinted to the text colour with a mask.
  const url = `url(/stack/${name}.svg)`
  return (
    <span
      aria-hidden
      className="inline-block h-[13px] w-[13px] shrink-0 bg-current opacity-70"
      style={{ maskImage: url, WebkitMaskImage: url, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }}
    />
  )
}

function Stickers() {
  return (
    <div aria-hidden className="pointer-events-none absolute -right-[10px] -top-[52px] hidden h-[110px] w-[140px] sm:block">
      <motion.div
        initial={{ rotate: -14, scale: 0.7, opacity: 0 }}
        whileInView={{ rotate: -10, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 220, damping: 13 }}
        className="sticker pointer-events-auto absolute left-0 top-[26px] grid h-[62px] w-[62px] place-items-center rounded-full bg-[#F4E3D7] ring-[#F4E3D7] dark:bg-[#F4E3D7] dark:ring-[#F4E3D7]"
        whileHover={{ rotate: 12, scale: 1.08 }}
      >
        <span
          className="block h-[40px] w-[40px] bg-[#1F1B13]"
          style={{ maskImage: "url(/stack/rust.svg)", WebkitMaskImage: "url(/stack/rust.svg)", maskSize: "contain", WebkitMaskSize: "contain" }}
        />
      </motion.div>
      <motion.div
        initial={{ rotate: 20, scale: 0.7, opacity: 0 }}
        whileInView={{ rotate: 8, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 13 }}
        className="sticker pointer-events-auto absolute right-0 top-0 grid h-[40px] w-[40px] place-items-center rounded-[8px] bg-[#3178C6] ring-white dark:bg-[#3178C6]"
        whileHover={{ rotate: -6, scale: 1.08 }}
      >
        <span className="translate-x-[5px] translate-y-[7px] text-[15px] font-bold tracking-tight text-white">TS</span>
      </motion.div>
    </div>
  )
}

export function Stack() {
  return (
    <Section id="stack" label="stack" eyebrow="stack">
      <Stickers />
      <div className="border-t border-dashed border-line">
        {stack.map((row) => (
          <div key={row.group} className="flex flex-col gap-2 border-b border-dashed border-line py-3.5 sm:flex-row sm:gap-0">
            <div className="text-dim sm:w-[164px] sm:shrink-0 sm:pt-[3px]">{row.group}</div>
            <div className="flex flex-wrap gap-1.5">
              {row.items.map((it) => (
                <span key={it.name} className="pill">
                  <Icon name={it.icon} />
                  {it.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
