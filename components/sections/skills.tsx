'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skills } from '@/lib/data'

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills."
          description="Every tool in my stack is chosen to build fast, scalable, and beautifully designed digital experiences."
        />

        <div className="mt-12 divide-y divide-border border-y border-border">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i}>
              <div className="group grid gap-5 py-7 sm:grid-cols-[11rem_1fr] sm:items-start sm:py-8">
                <div className="flex items-center gap-4">
                  <span className="label text-primary">0{i + 1}</span>
                  <h3 className="text-lg font-bold text-foreground">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ x: 3 }}
                      className="text-base text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
