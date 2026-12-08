import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getSingleton } from '@/lib/mdx'
import { formatDate, getAbsoluteUrl } from '@/lib/site'

import { LongformLayout } from '../components/longform-layout'
import { PageHeader } from '../components/page-header'

export const metadata: Metadata = {
  title: 'Now',
  description: 'What has Akbar’s attention at the moment — at work, after hours, and in between.',
  alternates: { canonical: getAbsoluteUrl('/now') },
}

export default async function NowPage() {
  const entry = await getSingleton('now')
  if (!entry) notFound()

  const updated = formatDate(entry.meta.updatedAt ?? entry.meta.publishedAt, 'long')

  return (
    <LongformLayout
      articleId="now-notes"
      withScrollSpy={false}
      header={
        <PageHeader code="04" label="Now" title="Currently on the floor." summary={entry.meta.summary}>
          {updated ? (
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              <span aria-hidden className="h-2 w-2 animate-blink rounded-full bg-signal" />
              Last updated {updated}
            </p>
          ) : null}
        </PageHeader>
      }
    >
      {entry.content}
    </LongformLayout>
  )
}
