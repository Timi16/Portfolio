"use client"

import { motion } from "framer-motion"
import { projects } from "@/lib/content"
import { Section } from "./section"

export function Projects() {
  return (
    <Section
      id="projects"
      label="projects"
      eyebrow="projects · software engineer"
      aside={
        <a
          href="https://github.com/Timi16"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          all on github ↗
        </a>
      }
    >
      <ul className="-mx-3 space-y-1">
        {projects.map((p, i) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
          >
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group flex gap-6 rounded-lg px-3 py-3 transition-colors hover:bg-wash/80"
            >
              <div className="min-w-0 flex-1">
                <div className="font-medium">
                  {p.name}
                  <span className="ml-1.5 inline-block translate-y-[-1px] text-[11px] text-faint opacity-0 transition-opacity group-hover:opacity-100">
                    ↗
                  </span>
                </div>
                <p className="mt-0.5 max-w-[52ch] text-pretty text-dim">{p.blurb}</p>
              </div>
              <span className="hidden shrink-0 pt-[3px] font-mono text-[11px] text-faint sm:block">{p.tag}</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
