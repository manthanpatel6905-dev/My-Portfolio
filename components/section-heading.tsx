'use client'

import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
      <div>
        <Reveal>
          <span className="label flex items-center gap-3 text-primary">
            <span className="inline-block h-2 w-2 bg-primary" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="display mt-5 text-5xl text-foreground sm:text-6xl md:text-7xl">
            {title}
          </h2>
        </Reveal>
      </div>
      {description ? (
        <Reveal delay={2}>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground lg:justify-self-end">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
