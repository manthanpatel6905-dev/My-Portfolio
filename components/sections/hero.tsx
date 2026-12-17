'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '@/lib/data'

function useTyping(words: string[], speed = 90, pause = 1600) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          )
        },
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export function Hero() {
  const typed = useTyping(profile.roles)

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-border pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-10">
        {/* Left: name */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="label text-primary">Portfolio / 2026</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="display mt-7 max-w-[9ch] text-[clamp(4.25rem,9vw,8.5rem)] text-foreground"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
            <span className="text-primary"> /</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-7 flex h-8 items-center gap-2 border-l-2 border-primary pl-4 font-mono text-base text-muted-foreground sm:text-lg"
          >
            <span className="text-primary">01.</span>
            <span className="text-foreground">{typed}</span>
            <span className="inline-block h-5 w-2 animate-pulse bg-primary" aria-hidden />
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border border-primary bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground"
            >
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Contact Me
              <Mail className="h-4 w-4" />
            </a>
{profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="group inline-flex items-center gap-3 border border-border px-6 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              Resume
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
)}
          </motion.div>
        </motion.div>

        {/* Right: meta panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-7"
        >
          <MetaRow label="Role" value={profile.role} />
          <MetaRow label="Location" value={profile.location} />
          <div>
            <span className="label text-muted-foreground">About</span>
            <p className="mt-3 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              {profile.heroIntro}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="label text-foreground">{profile.status}</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="label text-[0.6rem] text-muted-foreground">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
        >
          <ArrowDown className="h-4 w-4 text-primary" />
        </motion.span>
      </motion.div>
    </section>
  )
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border pb-5">
      <span className="label text-muted-foreground">{label}</span>
      <p className="mt-2 text-xl font-medium text-foreground">{value}</p>
    </div>
  )
}
