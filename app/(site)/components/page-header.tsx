import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'

type PageHeaderProps = {
  code: string
  label: string
  title: ReactNode
  summary?: ReactNode
  back?: { href: string; label: string }
  children?: ReactNode
}

export function PageHeader({ code, label, title, summary, back, children }: PageHeaderProps) {
  return (
    <header className="pb-12 pt-10 sm:pb-16 sm:pt-16">
      {back ? (
        <Link
          href={back.href}
          className="group mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          {back.label}
        </Link>
      ) : null}
      <p className="label animate-rise">
        <span className="text-signal-ink">{code}</span> / {label}
      </p>
      <h1
        className="mt-5 max-w-4xl animate-rise font-display text-[2.6rem] font-semibold leading-[1] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
        style={{ animationDelay: '60ms' }}
      >
        {title}
      </h1>
      {summary ? (
        <p
          className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-muted sm:text-xl"
          style={{ animationDelay: '120ms' }}
        >
          {summary}
        </p>
      ) : null}
      {children ? (
        <div className="mt-8 animate-rise" style={{ animationDelay: '180ms' }}>
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** A key/value list styled like the fields of a spec sheet. */
export function SpecList({ items }: { items: { key: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.key} className="flex items-baseline justify-between gap-4 py-3">
          <dt className="label shrink-0">{item.key}</dt>
          <dd className="text-right text-sm text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
