'use client'

import { ArrowUp, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { contact, profile } from '@/lib/data'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-foreground">
              {profile.firstName}
              <span className="text-primary">.</span>
            </span>
            <p className="label mt-2 text-muted-foreground">
              &copy; {year} {profile.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <SocialLink href={contact.github} label="GitHub">
              <GithubIcon className="h-4 w-4" />
            </SocialLink>
            <SocialLink href={contact.linkedin} label="LinkedIn">
              <LinkedinIcon className="h-4 w-4" />
            </SocialLink>
            <SocialLink href={`mailto:${contact.email}`} label="Email">
              <Mail className="h-4 w-4" />
            </SocialLink>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-muted-foreground">{profile.tagline}</p>
          <p className="label text-muted-foreground">Built with Next.js &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {children}
    </a>
  )
}