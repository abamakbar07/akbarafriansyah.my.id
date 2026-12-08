import Link from 'next/link'

import type { ContentMeta } from '@/lib/mdx'
import { formatDate } from '@/lib/site'

export function EssayRow({ essay }: { essay: ContentMeta }) {
  return (
    <li className="border-b border-line">
      <Link href={`/essays/${essay.slug}`} className="group grid gap-2 py-6 md:grid-cols-12 md:gap-6">
        <span className="font-mono text-xs text-muted md:col-span-3 md:pt-1.5">
          {formatDate(essay.publishedAt, 'long')}
        </span>
        <div className="md:col-span-7">
          <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-signal-ink sm:text-2xl">
            {essay.title}
          </h3>
          {essay.summary ? <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{essay.summary}</p> : null}
        </div>
        <span className="font-mono text-xs text-muted md:col-span-2 md:pt-1.5 md:text-right">
          {essay.readingTime} min read
        </span>
      </Link>
    </li>
  )
}
