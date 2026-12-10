import { getProfile } from '@/lib/profile'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default async function Home() {
  const profile = await getProfile()

  return (
    <main className="flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-md px-6 py-24">
        <header className="fade-in">
          <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">{profile.name}</h1>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            {profile.headline}
            <br />
            {profile.company}
          </p>
        </header>

        <nav aria-label="Links" className="fade-in mt-14" style={{ animationDelay: '120ms' }}>
          <ul className="border-t border-line">
            {profile.links.map((link) => {
              const external = !link.href.startsWith('mailto:')
              return (
                <li key={link.href} className="border-b border-line">
                  <a
                    href={link.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-6 py-4 text-[0.95rem]"
                  >
                    <span className="font-medium">{link.label}</span>
                    <span className="flex min-w-0 items-center gap-1.5 text-muted transition-colors group-hover:text-ink">
                      <span className="truncate">{link.display}</span>
                      <span className="shrink-0 transition-transform group-hover:-translate-y-px group-hover:translate-x-px">
                        <ArrowIcon />
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <footer className="fade-in mt-14 text-xs text-muted" style={{ animationDelay: '240ms' }}>
          {profile.location}
        </footer>
      </div>
    </main>
  )
}
