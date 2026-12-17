'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '@/lib/data'

export function Loader() {
  const [done, setDone] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const interval = setInterval(() => {
      setCount((c) => {
        const next = c + Math.floor(Math.random() * 8) + 3
        return next >= 100 ? 100 : next
      })
    }, 90)

    const timeout = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, 1900)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="display text-6xl text-foreground sm:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {profile.initials}
            <span className="text-primary">.</span>
          </motion.span>

          <div className="mt-8 h-px w-56 overflow-hidden bg-border">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: '0%' }}
              animate={{ width: `${count}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <span className="label mt-4 text-muted-foreground">
            Loading {count}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
