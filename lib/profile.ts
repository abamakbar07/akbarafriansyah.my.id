import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'

export type ProfileSocial = {
  label: string
  href: string
  icon?: string
}

export type ProfileStat = {
  label: string
  value: string
}

export type ProfileExperience = {
  role: string
  company: string
  period: string
  points: string[]
}

export type ProfileToolkit = {
  title: string
  caption: string
  items: string[]
}

export type Profile = {
  name: string
  shortName: string
  headline: string
  company: string
  location: string
  timezone: string
  email: string
  availability: string
  bioShort: string
  tagline: string
  socials: ProfileSocial[]
  highlights: string[]
  stats?: ProfileStat[]
  metrics: ProfileStat[]
  experience: ProfileExperience[]
  toolkit: ProfileToolkit[]
}

const DEFAULT_PROFILE: Profile = {
  name: 'Muhamad Akbar Afriansyah',
  shortName: 'Akbar',
  headline: 'Warehouse Admin & SAP Specialist',
  company: 'PT DSV Solutions Indonesia',
  location: 'Jakarta, Indonesia',
  timezone: 'Asia/Jakarta',
  email: 'hai@akbarafriansyah.my.id',
  availability: '',
  bioShort: 'I build calm logistics workflows with SAP discipline, automation, and clear documentation.',
  tagline: 'Automate what feels repetitive. Simplify what feels complex.',
  socials: [],
  highlights: [],
  metrics: [],
  experience: [],
  toolkit: [],
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() || fallback : fallback
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean)
}

function asRecords(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter(isRecord) : []
}

function asSocials(value: unknown): ProfileSocial[] {
  return asRecords(value)
    .map((item) => ({
      label: asString(item.label),
      href: asString(item.href),
      icon: asString(item.icon) || undefined,
    }))
    .filter((social) => social.label && social.href)
}

function asStats(value: unknown): ProfileStat[] {
  return asRecords(value)
    .map((item) => ({ label: asString(item.label), value: asString(item.value) }))
    .filter((stat) => stat.label && stat.value)
}

function asExperience(value: unknown): ProfileExperience[] {
  return asRecords(value)
    .map((item) => ({
      role: asString(item.role),
      company: asString(item.company),
      period: asString(item.period),
      points: asStringList(item.points),
    }))
    .filter((entry) => entry.role)
}

function asToolkit(value: unknown): ProfileToolkit[] {
  return asRecords(value)
    .map((item) => ({
      title: asString(item.title),
      caption: asString(item.caption),
      items: asStringList(item.items),
    }))
    .filter((group) => group.title && group.items.length > 0)
}

function normalizeProfile(value: unknown): Profile {
  if (!isRecord(value)) {
    console.warn('[profile] Expected profile JSON to be an object. Falling back to defaults.')
    return DEFAULT_PROFILE
  }

  const stats = asStats(value.stats)

  return {
    name: asString(value.name, DEFAULT_PROFILE.name),
    shortName: asString(value.shortName, DEFAULT_PROFILE.shortName),
    headline: asString(value.headline, DEFAULT_PROFILE.headline),
    company: asString(value.company, DEFAULT_PROFILE.company),
    location: asString(value.location, DEFAULT_PROFILE.location),
    timezone: asString(value.timezone, DEFAULT_PROFILE.timezone),
    email: asString(value.email, DEFAULT_PROFILE.email),
    availability: asString(value.availability, DEFAULT_PROFILE.availability),
    bioShort: asString(value.bioShort, DEFAULT_PROFILE.bioShort),
    tagline: asString(value.tagline, DEFAULT_PROFILE.tagline),
    socials: asSocials(value.socials),
    highlights: asStringList(value.highlights),
    stats: stats.length > 0 ? stats : undefined,
    metrics: asStats(value.metrics),
    experience: asExperience(value.experience),
    toolkit: asToolkit(value.toolkit),
  }
}

export const getProfile = cache(async (): Promise<Profile> => {
  const filePath = path.join(process.cwd(), 'content', 'profile.json')

  try {
    const source = await readFile(filePath, 'utf8')
    return normalizeProfile(JSON.parse(source))
  } catch (error) {
    console.warn('[profile] Unable to read content/profile.json. Falling back to defaults.', error)
    return DEFAULT_PROFILE
  }
})
