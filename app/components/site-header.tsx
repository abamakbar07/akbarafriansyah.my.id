'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { navItems } from '@/lib/site'

import { CommandMenuTrigger } from './command-palette'
import { Container } from './container'
import { ThemeToggle } from './theme-toggle'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-paper/85 backdrop-blur-md' : 'border-transparent bg-paper'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Akbar Afriansyah — home">
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-[6px] bg-ink font-mono text-[0.7rem] font-semibold text-paper transition-colors group-hover:bg-signal group-hover:text-black"
          >
            AA
          </span>
          <span className="font-display text-[0.95rem] font-semibold tracking-tight">
            Akbar Afriansyah
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`group inline-flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors ${
                      active ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span
                      className={`font-mono text-[0.625rem] ${active ? 'text-signal' : 'text-muted/70 group-hover:text-signal'}`}
                    >
                      {item.code}
                    </span>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CommandMenuTrigger />
        </div>
      </Container>
    </header>
  )
}
