import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'

import { getAllSlugs, getCollection, getEntry } from '@/lib/mdx'
import { formatDate, getAbsoluteUrl, siteConfig } from '@/lib/site'

import { LongformLayout } from '../../components/longform-layout'
import { PageHeader } from '../../components/page-header'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getAllSlugs('essays')
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const entry = await getEntry('essays', slug)
  if (!entry) return { title: 'Essay not found' }

  const url = getAbsoluteUrl(`/essays/${entry.meta.slug}`)
  const ogImage = getAbsoluteUrl(`/api/og?title=${encodeURIComponent(entry.meta.title)}&type=Essay`)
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

export default async function EssayDetailPage({ params }: Params) {
  const { slug } = await params
  const [entry, essays] = await Promise.all([getEntry('essays', slug), getCollection('essays')])
  if (!entry) notFound()

  const { meta } = entry
  const other = essays.find((essay) => essay.slug !== slug)

  return (
    <LongformLayout
      articleId={`essay-${slug}`}
      header={
        <PageHeader
          code="02"
          label="Essay"
          title={meta.title}
          summary={meta.summary}
          back={{ href: '/essays', label: 'All writing' }}
        >
          <p className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {meta.publishedAt ? <span>{formatDate(meta.publishedAt, 'long')}</span> : null}
            <span>{meta.readingTime} min read</span>
            {meta.tags && meta.tags.length > 0 ? <span>{meta.tags.map((tag) => `#${tag}`).join('  ')}</span> : null}
          </p>
        </PageHeader>
      }
      footer={
        other ? (
          <nav aria-label="Keep reading" className="mt-20 border-t border-line pt-8">
            <Link href={`/essays/${other.slug}`} className="group block max-w-2xl">
              <span className="label block">Keep reading</span>
              <span className="mt-2 inline-flex items-center gap-2 font-display text-3xl font-semibold tracking-tight group-hover:text-signal-ink">
                {other.title}
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
              {other.summary ? <span className="mt-2 block text-muted">{other.summary}</span> : null}
            </Link>
          </nav>
        ) : null
      }
    >
      {entry.content}
    </LongformLayout>
  )
}
