import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Github, Linkedin, Mail, type LucideIcon } from 'lucide-react'

import { Container } from '@/app/components/container'
import { LocalTime } from '@/app/components/local-time'
import { getSingleton } from '@/lib/mdx'
import { getProfile } from '@/lib/profile'
import { getAbsoluteUrl } from '@/lib/site'

import { PageHeader } from '../components/page-header'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Direct lines to Akbar for logistics, code, hiring, or collaboration.',
  alternates: { canonical: getAbsoluteUrl('/contact') },
}

const icons: Record<string, LucideIcon> = { github: Github, linkedin: Linkedin, mail: Mail }

function displayHref(href: string) {
  return href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default async function ContactPage() {
  const [entry, profile] = await Promise.all([getSingleton('contact'), getProfile()])
  if (!entry) notFound()

  return (
    <Container>
      <PageHeader
        code="05"
        label="Contact"
        title={
          <>
            Let’s talk shop<span className="text-signal">.</span>
          </>
        }
        summary={entry.meta.summary}
      />

      <div className="grid gap-12 border-t border-ink pt-12 lg:grid-cols-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {profile.socials.map((social, index) => {
            const Icon = icons[social.icon ?? ''] ?? ArrowUpRight
            const external = !social.href.startsWith('mailto:')
            return (
              <li key={social.href} className={index === 0 && profile.socials.length % 2 === 1 ? 'sm:col-span-2' : ''}>
                <a
                  href={social.href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex h-full flex-col justify-between gap-10 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-black">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden
                    />
                  </span>
                  <span>
                    <span className="label block">{social.label}</span>
                    <span className="mt-1 block break-all font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      {displayHref(social.href)}
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <aside className="space-y-8 lg:col-span-4">
          <div className="prose-ledger text-base">{entry.content}</div>
          <div className="rounded-2xl border border-line p-5 font-mono text-xs">
            <p className="label mb-2">Right now in Jakarta</p>
            <p className="text-sm text-ink">
              <LocalTime timeZone={profile.timezone} />
            </p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
