'use client'

import { Award, Trophy } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { achievements, certifications } from '@/lib/data'

export function More() {
  return (
    <section id="more" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Leadership & Activities"
          title="Beyond Code."
          description="Additional experience demonstrating ownership, communication, and teamwork."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {/* Certifications */}
          {certifications.length > 0 && (
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
              </div>
            </Reveal>
            <div className="mt-8 space-y-4">
              {certifications.map((cert, i) => (
                <Reveal key={i} delay={i}>
                  <article className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/40">
                    <div>
                      <p className="text-lg font-semibold text-foreground">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="label shrink-0 text-primary">{cert.year}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          )}

          {/* Achievements */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <Trophy className="h-5 w-5 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Achievements</h3>
              </div>
            </Reveal>
            <div className="mt-8 space-y-4">
              {achievements.map((item, i) => (
                <Reveal key={i} delay={i}>
                  <article className="group rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/40">
                    <div className="flex items-center gap-3">
                      <span className="label text-primary">0{i + 1}</span>
                      <p className="text-lg font-semibold text-foreground">
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
