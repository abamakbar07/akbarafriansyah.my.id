import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getSingleton } from '@/lib/mdx'
import { getAbsoluteUrl } from '@/lib/site'

import { LongformLayout } from '../components/longform-layout'
import { PageHeader } from '../components/page-header'

export const metadata: Metadata = {
  title: 'Quotes',
  description: 'Lines I come back to when I need to recalibrate focus.',
  alternates: { canonical: getAbsoluteUrl('/quotes') },
}

export default async function QuotesPage() {
  const entry = await getSingleton('quotes')
  if (!entry) notFound()

  return (
    <LongformLayout
      articleId="quotes-collection"
      withScrollSpy={false}
      header={<PageHeader code="06" label="Quotes" title="Fragments I keep close." summary={entry.meta.summary} />}
    >
      {entry.content}
    </LongformLayout>
  )
}
