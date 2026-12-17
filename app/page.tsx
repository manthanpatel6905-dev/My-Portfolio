import { CursorGlow } from '@/components/effects/cursor-glow'
import { Particles } from '@/components/effects/particles'
import { ScrollProgress } from '@/components/effects/scroll-progress'
import { Footer } from '@/components/footer'
import { Loader } from '@/components/loader'
import { Navbar } from '@/components/navbar'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Hero } from '@/components/sections/hero'
import { More } from '@/components/sections/more'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Particles />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <More />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
