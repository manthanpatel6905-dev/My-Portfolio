'use client'

import { ArrowLeft, Download, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'
import { contact, education, experience, profile, projects, skills } from '@/lib/data'

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground print:bg-white print:p-0 print:text-black sm:px-6">
      <div className="mx-auto mb-5 flex max-w-[800px] items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
        >
          <Download className="h-4 w-4" />
          Print / Save PDF
        </button>
      </div>

      <article className="resume-page mx-auto max-w-[800px] rounded-xl border border-border bg-card p-8 sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:text-black">
        <header className="border-b-2 border-primary pb-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 text-lg font-semibold text-primary">{profile.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground print:text-gray-700">
            <a className="inline-flex items-center gap-2" href={`mailto:${contact.email}`}>
              <Mail className="h-4 w-4" />
              {contact.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {contact.location}
            </span>
          </div>
        </header>

        <section className="mt-7">
          <h2 className="resume-heading">Professional Summary</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground print:text-gray-800">
            {profile.heroIntro} Interested in frontend, full-stack, and MERN stack opportunities where
            strong fundamentals, practical project experience, and a willingness to learn add value.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="resume-heading">Experience</h2>
          {experience.map((job) => (
            <div key={job.company} className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold">{job.role} · {job.company}</h3>
                <p className="text-sm text-muted-foreground print:text-gray-700">{job.period}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground print:text-gray-800">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-7">
          <h2 className="resume-heading">Technical Skills</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {skills.map((group) => (
              <p key={group.category} className="text-sm leading-relaxed text-muted-foreground print:text-gray-800">
                <strong className="text-foreground print:text-black">{group.category}: </strong>
                {group.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="resume-heading">Projects</h2>
          <div className="mt-3 grid gap-3">
            {projects.map((project) => (
              <div key={project.id} className="border-l-2 border-primary/60 pl-4">
                <h3 className="font-bold">{project.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground print:text-gray-800">
                  {project.description}
                </p>
                <p className="mt-1 text-sm text-primary">{project.tech.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="resume-heading">Education</h2>
          {education.map((edu) => (
            <div key={edu.degree} className="mt-3">
              <h3 className="font-bold">{edu.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground print:text-gray-800">
                {edu.school} · {edu.period}
              </p>
            </div>
          ))}
        </section>
      </article>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }
          body {
            background: white !important;
          }
        }
        .resume-heading {
          border-bottom: 1px solid oklch(1 0 0 / 12%);
          padding-bottom: 0.5rem;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: oklch(0.62 0.16 255);
        }
        @media print {
          .resume-heading {
            border-color: #d1d5db;
          }
        }
      `}</style>
    </main>
  )
}
