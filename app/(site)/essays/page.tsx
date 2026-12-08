import type { Metadata } from 'next'

import { Container } from '@/app/components/container'
import { EssayRow } from '@/app/components/essay-row'
import { getCollection } from '@/lib/mdx'
import { getAbsoluteUrl } from '@/lib/site'

import { PageHeader } from '../components/page-header'

const title = 'Writing'
const description = 'Essays on logistics, interface design, learning, and the habits that tie them together.'
const ogImage = getAbsoluteUrl(`/api/og?title=${encodeURIComponent('Writing')}&type=Index`)

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: getAbsoluteUrl('/essays') },
  openGraph: { url: getAbsoluteUrl('/essays'), title, description, images: [ogImage] },
  twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
}

export default async function EssaysPage() {
  const essays = await getCollection('essays')

  return (
    <Container>
      <PageHeader code="02" label="Writing" title="Field notes." summary={description} />
      <ul className="border-t border-ink">
        {essays.map((essay) => (
          <EssayRow key={essay.slug} essay={essay} />
        ))}
      </ul>
    </Container>
  )
}
