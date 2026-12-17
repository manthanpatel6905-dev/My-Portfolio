'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Reveal } from '@/components/reveal'
import { contact } from '@/lib/data'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next: Errors = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!form.email.trim()) next.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address'
    if (!form.message.trim()) next.message = 'Please enter a message'
    else if (form.message.trim().length < 10)
      next.message = 'Message should be at least 10 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    // No backend wired up — open the user's mail client as a graceful fallback.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
          {/* Left */}
          <div>
            <Reveal>
              <span className="label flex items-center gap-3 text-primary">
                <span className="inline-block h-3 w-1 bg-primary" aria-hidden />
                Let&apos;s Connect
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="display mt-6 text-5xl text-foreground sm:text-6xl md:text-7xl">
                Let&apos;s build
                <br />
                something
                <br />
                <span className="text-primary">great.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-8 max-w-md text-pretty leading-relaxed text-muted-foreground">
                I&apos;m open to internship and entry-level opportunities in web development.
                Send a message to discuss a role, project, or collaboration.
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              <ContactItem
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
{contact.phone && (
              <ContactItem
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={contact.phone}
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
              />
)}
{contact.whatsapp && (
              <ContactItem
                icon={<MessageCircle className="h-4 w-4" />}
                label="WhatsApp"
                value="Chat on WhatsApp"
                href={contact.whatsapp}
              />
)}
              <ContactItem
                icon={<MapPin className="h-4 w-4" />}
                label="Location"
                value={contact.location}
              />
            </div>
          </div>

          {/* Form */}
          <Reveal delay={1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-border bg-card/40 p-7 sm:p-9"
            >
              <Field
                label="Name"
                error={errors.name}
                id="name"
                value={form.name}
                onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                placeholder="Your name"
              />
              <Field
                label="Email"
                error={errors.email}
                id="email"
                type="email"
                value={form.email}
                onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                placeholder="you@example.com"
              />
              <div className="mt-6">
                <label htmlFor="message" className="label text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell me about your project or idea..."
                  className="mt-3 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-primary">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Message ready — opening mail
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-center text-sm text-muted-foreground"
                >
                  Thanks, {"we'll"} be in touch soon.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  error,
  type = 'text',
}: {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  error?: string
  type?: string
}) {
  return (
    <div className="mt-6 first:mt-0">
      <label htmlFor={id} className="label text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-3 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
      {error && <p className="mt-2 text-sm text-primary">{error}</p>}
    </div>
  )
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}) {
  const inner = (
    <div className="group flex items-center gap-4 rounded-xl border border-border bg-card/30 p-4 transition-colors hover:border-primary/40">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary">
        {icon}
      </span>
      <div>
        <p className="label text-muted-foreground">{label}</p>
        <p className="mt-1 text-foreground">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  )
}
