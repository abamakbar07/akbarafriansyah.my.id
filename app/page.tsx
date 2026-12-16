import { getProfile } from '@/lib/profile'

import { nameDuration } from '@/lib/name'

import { KineticBackground } from './components/kinetic-background'
import { NameGame } from './components/name-game'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Wraps the "&" in a title with the accent colour. */
function Headline({ text }: { text: string }) {
  const parts = text.split('&')
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? <span className="text-accent">&amp;</span> : null}
        </span>
      ))}
    </>
  )
}

export default async function Home() {
  const profile = await getProfile()
  const afterName = nameDuration(profile.name) + 250

  return (
    <>
      <KineticBackground words={profile.keywords} />
      <main className="flex min-h-[100svh] items-center">
        <div className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10">
          <NameGame name={profile.name} headline={profile.headline} links={profile.links} />

          <p
            className="rise-in mt-6 flex items-center gap-3 text-lg font-medium text-muted sm:text-xl"
            style={{ animationDelay: `${afterName}ms` }}
          >
            <span aria-hidden className="h-px w-8 bg-accent sm:w-12" />
            <span>
              <Headline text={profile.headline} />
            </span>
          </p>

          <nav
            aria-label="Links"
            className="rise-in mt-14 max-w-md"
            style={{ animationDelay: `${afterName + 200}ms` }}
          >
            <ul className="rounded-2xl border border-line bg-paper/70 px-5 backdrop-blur-md">
              {profile.links.map((link) => {
                const external = !link.href.startsWith('mailto:')
                return (
                  <li key={link.href} className="border-b border-line last:border-b-0">
                    <a
                      href={link.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center justify-between gap-6 py-4 text-[0.95rem]"
                    >
                      <span className="font-semibold transition-transform duration-300 group-hover:translate-x-1">
                        {link.label}
                      </span>
                      <span className="flex min-w-0 items-center gap-1.5 text-muted transition-colors group-hover:text-ink">
                        <span className="truncate">{link.display}</span>
                        <span className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                          <ArrowIcon />
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </main>
    </>
  )
}
