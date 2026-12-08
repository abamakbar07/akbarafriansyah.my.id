import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import type { Profile } from '@/lib/profile'
import { navItems } from '@/lib/site'

import { Barcode } from './barcode'
import { Container } from './container'
import { LocalTime } from './local-time'

type SiteFooterProps = {
  profile: Pick<Profile, 'name' | 'email' | 'tagline' | 'location' | 'socials' | 'timezone'>
}

export function SiteFooter({ profile }: SiteFooterProps) {
  const externalSocials = profile.socials.filter((social) => !social.href.startsWith('mailto:'))

  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <Container className="py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label mb-4">Say hello</p>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex flex-wrap items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              <span className="link-underline break-all">{profile.email}</span>
              <ArrowUpRight
                className="h-6 w-6 text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">“{profile.tagline}”</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm md:col-span-6 md:grid-cols-3">
            <div>
              <p className="label mb-3">Index</p>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/quotes" className="text-muted transition-colors hover:text-ink">
                    Quotes
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="label mb-3">Elsewhere</p>
              <ul className="space-y-2">
                {externalSocials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="label mb-3">Local time</p>
              <p className="font-mono text-xs text-ink">
                <LocalTime timeZone={profile.timezone} />
              </p>
              <p className="mt-1 font-mono text-xs text-muted">{profile.location}</p>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
            © {new Date().getFullYear()} {profile.name} · End of manifest
          </p>
          <Barcode value={profile.name} className="h-8 w-40 text-ink/80" />
        </div>
      </Container>
    </footer>
  )
}
