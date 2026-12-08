'use client'

import { useMemo, useState } from 'react'

import type { ContentMeta } from '@/lib/mdx'

import { ProjectRow } from './project-row'

export function ProjectIndex({ projects }: { projects: ContentMeta[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean) as string[]))],
    [projects]
  )
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? projects : projects.filter((project) => project.category === active)

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const count =
            category === 'All' ? projects.length : projects.filter((project) => project.category === category).length
          const isActive = active === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                isActive ? 'border-ink bg-ink text-paper' : 'border-line text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {category}
              <span className={`font-mono text-[0.6875rem] ${isActive ? 'text-signal' : 'text-muted/70'}`}>{count}</span>
            </button>
          )
        })}
      </div>
      <ul className="border-t border-ink">
        {visible.map((project, index) => (
          <ProjectRow key={project.slug} project={project} index={index} />
        ))}
      </ul>
    </div>
  )
}
