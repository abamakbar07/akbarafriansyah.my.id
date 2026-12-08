import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import type { ContentMeta } from '@/lib/mdx'

type ProjectRowProps = {
  project: ContentMeta
  index: number
}

export function ProjectRow({ project, index }: ProjectRowProps) {
  return (
    <li className="border-b border-line">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative isolate grid gap-3 py-7 transition-colors md:grid-cols-12 md:gap-6 md:py-8"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-3 -right-3 -z-10 rounded-xl bg-surface opacity-0 transition-opacity group-hover:opacity-100"
        />
        <span className="font-mono text-xs text-muted md:col-span-1 md:pt-2">
          {String(index + 1).padStart(3, '0')}
        </span>
        <div className="md:col-span-6">
          <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-signal-ink sm:text-[1.75rem]">
            {project.title}
          </h3>
          {project.summary ? <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-muted">{project.summary}</p> : null}
          {project.tools && project.tools.length > 0 ? (
            <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
              {project.tools.join(' · ')}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-start gap-2 md:col-span-4 md:flex-col md:pt-2">
          {project.impact ? (
            <p className="text-sm font-medium leading-snug text-ink">
              <span className="mr-1.5 text-signal" aria-hidden>
                ▲
              </span>
              {project.impact}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            {project.category ? <span className="chip">{project.category}</span> : null}
            {project.status ? (
              <span className="chip">
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full ${project.status === 'Active' || project.status === 'Live' ? 'bg-go' : 'bg-muted'}`}
                />
                {project.status}
              </span>
            ) : null}
          </div>
        </div>
        <span className="hidden justify-end md:col-span-1 md:flex md:pt-2">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </span>
      </Link>
    </li>
  )
}
