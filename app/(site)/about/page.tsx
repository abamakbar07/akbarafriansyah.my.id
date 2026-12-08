import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getSingleton } from '@/lib/mdx'
import { getProfile } from '@/lib/profile'
import { getAbsoluteUrl } from '@/lib/site'

import { LongformLayout } from '../components/longform-layout'
import { PageHeader, SpecList } from '../components/page-header'

export const metadata: Metadata = {
  title: 'About',
  description: 'The long version: from 3PL warehouse operations to automation side projects, and how I like to work.',
  alternates: { canonical: getAbsoluteUrl('/about') },
}

export default async function AboutPage() {
  const [entry, profile] = await Promise.all([getSingleton('about'), getProfile()])
  if (!entry) notFound()

  return (
    <LongformLayout
      articleId="about-essay"
      header={<PageHeader code="03" label="About" title={entry.meta.title} summary={entry.meta.summary} />}
      aside={
        <div>
          <p className="label mb-3">Fact sheet</p>
          <SpecList
            items={[
              { key: 'Name', value: profile.name },
              { key: 'Based', value: profile.location },
              { key: 'Born', value: '1998 · Indonesia' },
              { key: 'Day job', value: `${profile.headline}, DSV` },
              { key: 'Program', value: 'SDP-11' },
              { key: 'Languages', value: 'Bahasa Indonesia, English' },
              { key: 'Type', value: 'INTP' },
              { key: 'Heading', value: 'Data analyst → data scientist' },
            ]}
          />
        </div>
      }
    >
      {entry.content}
    </LongformLayout>
  )
}
