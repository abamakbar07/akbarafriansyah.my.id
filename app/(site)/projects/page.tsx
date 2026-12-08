import type { Metadata } from 'next'

import { Container } from '@/app/components/container'
import { ProjectIndex } from '@/app/components/project-index'
import { getCollection } from '@/lib/mdx'
import { sortProjects } from '@/lib/projects'
import { getAbsoluteUrl } from '@/lib/site'

import { PageHeader } from '../components/page-header'

const title = 'Projects'
const description =
  'Warehouse operations tooling, data validation, dashboards, and side projects — each with the problem, the build, and the measured impact.'
const ogImage = getAbsoluteUrl(`/api/og?title=${encodeURIComponent('Projects')}&type=Index`)

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: getAbsoluteUrl('/projects') },
  openGraph: { url: getAbsoluteUrl('/projects'), title, description, images: [ogImage] },
  twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
}

export default async function ProjectsPage() {
  const projects = sortProjects(await getCollection('projects'))

  return (
    <Container>
      <PageHeader
        code="01"
        label="Projects"
        title={
          <>
            Built for real shifts,
            <br />
            <span className="text-muted">not for demos.</span>
          </>
        }
        summary={description}
      />
      <ProjectIndex projects={projects} />
    </Container>
  )
}
