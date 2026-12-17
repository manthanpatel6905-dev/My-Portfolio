'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/reveal'
import { education, profile } from '@/lib/data'

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id="about" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="label flex items-center gap-3 text-primary">
            <span className="inline-block h-2 w-2 bg-primary" aria-hidden />
            The Story
          </span>
        </Reveal>

        <div ref={ref} className="mt-12 grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <motion.div style={{ y }} className="hidden lg:block">
            <p className="label text-muted-foreground">01 / About</p>
          </motion.div>

          <div>
            {profile.about.map((para, i) => (
              <Reveal key={i} delay={i}>
                <p className="text-balance text-2xl leading-snug text-foreground/90 sm:text-3xl md:text-4xl [&:not(:first-child)]:mt-8">
                  {para}
                </p>
              </Reveal>
            ))}

            <div className="mt-16 grid gap-8 sm:grid-cols-2">
              <Reveal>
                <InfoBlock label="Education">
                  {education.map((edu) => (
                    <div key={edu.degree}>
                      <p className="text-lg font-semibold text-foreground">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-muted-foreground">{edu.school}</p>
                      <p className="mt-1 text-sm text-primary">{edu.period}</p>
                    </div>
                  ))}
                </InfoBlock>
              </Reveal>
              <Reveal delay={1}>
                <InfoBlock label="Status">
                  <p className="text-lg font-semibold text-foreground">
                    {profile.status}
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    Based in {profile.location}
                  </p>
                </InfoBlock>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoBlock({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="border-l-2 border-primary pl-5">
      <span className="label text-muted-foreground">{label}</span>
      <div className="mt-4">{children}</div>
    </div>
  )
}
