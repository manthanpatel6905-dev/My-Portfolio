'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/data'

export function Projects() {
  const filters = useMemo(() => {
    const all = new Set<string>()
    projects.forEach((p) => p.tech.forEach((t) => all.add(t)))
    return ['All', ...Array.from(all)]
  }, [])

  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () =>
      active === 'All'
        ? projects
        : projects.filter((p) => p.tech.includes(active)),
    [active],
  )

  return (
    <section id="work" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects."
          description="Full-stack and UI/UX projects demonstrating practical application of modern web technologies."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap border-y border-border">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`label border-r border-border px-4 py-3 transition-colors first:border-l ${
                active === f
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative border-t-2 border-border bg-transparent transition-colors hover:border-primary"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image || '/placeholder.svg'}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 border border-border/60" />
                </div>

                <div className="py-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-border transition-colors group-hover:border-primary group-hover:text-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="border-r border-border px-3 text-xs text-foreground/80 first:pl-0"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex gap-3">
{project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Code
                    </a>
)}
{project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
)}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <Reveal>
            <p className="mt-12 text-center text-muted-foreground">
              No projects match this filter yet.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
