'use client'

import { useEffect, useState } from 'react'

import { slugify } from '@/lib/slugify'

type Heading = {
  id: string
  title: string
  level: number
}

export function ScrollSpy({ containerSelector = 'article[data-prose]' }: { containerSelector?: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const container = document.querySelector<HTMLElement>(containerSelector)
    if (!container) return

    const elements = Array.from(container.querySelectorAll<HTMLElement>('h2, h3'))
    setHeadings(
      elements.map((element) => {
        if (!element.id) element.id = slugify(element.textContent ?? 'section')
        return {
          id: element.id,
          title: (element.textContent ?? '').trim(),
          level: Number(element.tagName.replace('H', '')),
        }
      })
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => (a.target as HTMLElement).offsetTop - (b.target as HTMLElement).offsetTop)
        if (visible.length > 0) setActive((visible[0].target as HTMLElement).id)
      },
      { rootMargin: '-20% 0px -65% 0px' }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [containerSelector])

  if (headings.length < 2) return null

  return (
    <nav aria-label="On this page">
      <p className="label mb-4">On this page</p>
      <ol className="space-y-1 border-l border-line">
        {headings.map((heading, index) => {
          const isActive = active === heading.id
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`-ml-px flex gap-3 border-l py-1.5 pl-4 text-sm transition-colors ${
                  heading.level === 3 ? 'pl-8' : ''
                } ${isActive ? 'border-signal text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              >
                <span className="font-mono text-[0.6875rem] text-muted/80">{String(index + 1).padStart(2, '0')}</span>
                {heading.title}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
