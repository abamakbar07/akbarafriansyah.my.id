import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  href?: string
  linkLabel?: string
}

export function SectionHeading({ index, label, title, href, linkLabel }: SectionHeadingProps) {
  return (
    <div className="mb-10 grid gap-6 border-t border-ink pt-5 md:grid-cols-12">
      <p className="label md:col-span-3">
        <span className="text-signal-ink">{index}</span> / {label}
      </p>
      <div className="flex flex-col gap-4 md:col-span-9 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-[2.6rem]">
          {title}
        </h2>
        {href ? (
          <Link
            href={href}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            {linkLabel ?? 'View all'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  )
}
