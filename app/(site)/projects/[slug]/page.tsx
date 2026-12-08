import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { getAllSlugs, getCollection, getEntry } from '@/lib/mdx'
import { sortProjects } from '@/lib/projects'
import { formatDate, getAbsoluteUrl, siteConfig } from '@/lib/site'

import { LongformLayout } from '../../components/longform-layout'
import { PageHeader, SpecList } from '../../components/page-header'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getAllSlugs('projects')
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const entry = await getEntry('projects', slug)
  if (!entry) return { title: 'Project not found' }

  const url = getAbsoluteUrl(`/projects/${entry.meta.slug}`)
  const ogImage = getAbsoluteUrl(`/api/og?title=${encodeURIComponent(entry.meta.title)}&type=Project`)
  const description = entry.meta.summary ?? siteConfig.description

  return {
    title: entry.meta.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: entry.meta.title,
      description,
      publishedTime: entry.meta.publishedAt,
      modifiedTime: entry.meta.updatedAt ?? entry.meta.publishedAt,
      authors: [siteConfig.author],
      tags: entry.meta.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: entry.meta.title }],
    },
    twitter: { card: 'summary_large_image', title: entry.meta.title, description, images: [ogImage] },
  }
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params
  const [entry, all] = await Promise.all([getEntry('projects', slug), getCollection('projects')])
  if (!entry) notFound()

  const ordered = sortProjects(all)
  const position = ordered.findIndex((project) => project.slug === slug)
  const next = ordered[(position + 1) % ordered.length]
  const { meta } = entry

  const spec = [
    meta.status ? { key: 'Status', value: meta.status } : null,
    meta.category ? { key: 'Category', value: meta.category } : null,
    meta.publishedAt ? { key: 'Started', value: formatDate(meta.publishedAt) } : null,
    meta.updatedAt ? { key: 'Updated', value: formatDate(meta.updatedAt) } : null,
    { key: 'Read', value: `${meta.readingTime} min` },
  ].filter(Boolean) as { key: string; value: string }[]

  return (
    <LongformLayout
      articleId={`project-${slug}`}
      withScrollSpy={false}
      header={
        <PageHeader
          code={String(position + 1).padStart(3, '0')}
          label="Case study"
          title={meta.title}
          summary={meta.summary}
          back={{ href: '/projects', label: 'All projects' }}
        >
          {meta.impact ? (
            <p className="inline-flex max-w-2xl items-start gap-3 rounded-2xl border border-ink bg-surface px-5 py-4 text-base font-medium leading-snug sm:text-lg">
              <span className="mt-0.5 text-signal" aria-hidden>
                ▲
              </span>
              <span>
                <span className="label mb-1 block">Impact</span>
                {meta.impact}
              </span>
            </p>
          ) : null}
        </PageHeader>
      }
      aside={
        <div className="space-y-8">
          <SpecList items={spec} />
          {meta.tools && meta.tools.length > 0 ? (
            <div>
              <p className="label mb-3">Stack</p>
              <ul className="flex flex-wrap gap-2">
                {meta.tools.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      }
      footer={
        next && next.slug !== slug ? (
          <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Back to index
            </Link>
            <Link href={`/projects/${next.slug}`} className="group text-right">
              <span className="label block">Next project</span>
              <span className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight group-hover:text-signal-ink">
                {next.title}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </nav>
        ) : null
      }
    >
      {entry.content}
    </LongformLayout>
  )
}
