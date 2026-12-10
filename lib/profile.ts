import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'

export type ProfileLink = {
  label: string
  href: string
  display: string
}

export type Profile = {
  name: string
  headline: string
  company: string
  location: string
  links: ProfileLink[]
}

const DEFAULT_PROFILE: Profile = {
  name: 'Muhamad Akbar Afriansyah',
  headline: 'Warehouse Admin & SAP Specialist',
  company: 'PT DSV Solutions Indonesia',
  location: 'Jakarta, Indonesia',
  links: [],
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function asLinks(value: unknown): ProfileLink[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item) => {
      const href = asString(item.href)
      return {
        label: asString(item.label),
        href,
        display: asString(item.display, href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '')),
      }
    })
    .filter((link) => link.label && link.href)
}

export const getProfile = cache(async (): Promise<Profile> => {
  try {
    const source = await readFile(path.join(process.cwd(), 'content', 'profile.json'), 'utf8')
    const data = JSON.parse(source) as Record<string, unknown>
    return {
      name: asString(data.name, DEFAULT_PROFILE.name),
      headline: asString(data.headline, DEFAULT_PROFILE.headline),
      company: asString(data.company, DEFAULT_PROFILE.company),
      location: asString(data.location, DEFAULT_PROFILE.location),
      links: asLinks(data.links),
    }
  } catch (error) {
    console.warn('[profile] Unable to read content/profile.json. Falling back to defaults.', error)
    return DEFAULT_PROFILE
  }
})
