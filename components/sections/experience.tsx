'use client'

import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { experience } from '@/lib/data'

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Experience."
          description="Industry exposure in responsive web development and collaborative software delivery."
        />

        <div className="mt-16 space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i}>
              <article className="group grid gap-8 border-y border-border py-8 transition-colors md:grid-cols-[1fr_1.3fr] md:py-10">
                <div>
                  <span className="label text-primary">Now / Recent</span>
                  <h3 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">
                    {job.role}
                  </h3>
                  <p className="mt-2 text-lg text-muted-foreground">
                    <a href={job.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      {job.company}
                    </a>
                  </p>
                  <p className="mt-4 inline-flex rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">
                    {job.period}
                  </p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-muted-foreground">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
