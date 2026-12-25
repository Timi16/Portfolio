import { Contact } from "@/components/site/contact"
import { Hero } from "@/components/site/hero"
import { OffTheClock } from "@/components/site/off-the-clock"
import { PaperIntro } from "@/components/site/paper-intro"
import { Projects } from "@/components/site/projects"
import { Stack } from "@/components/site/stack"
import { TapeDeck } from "@/components/site/tape-deck"
import { TopBar } from "@/components/site/top-bar"
import { Work } from "@/components/site/work"

export default function Home() {
  return (
    <>
      <PaperIntro />
      <main id="page" className="relative overflow-x-clip">
        <div className="relative mx-auto max-w-[592px] px-5 pt-10 lg:px-0">
          <TopBar />
          <Hero />
          <Work />
          <Projects />
          <Stack />
          <OffTheClock />
          <TapeDeck />
          <Contact />
        </div>
      </main>
    </>
  )
}
