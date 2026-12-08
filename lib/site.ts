export const siteConfig = {
  author: 'Muhamad Akbar Afriansyah',
  title: 'Akbar Afriansyah — Warehouse operations, SAP & automation',
  description:
    'Muhamad Akbar Afriansyah keeps inventory honest across SAP and the warehouse floor, and builds the tools that make it less manual. Projects, writing, and notes from Jakarta.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://akbarafriansyah.my.id').replace(/\/$/, ''),
  domain: 'akbarafriansyah.my.id',
  twitter: '@abam_afriansyah',
}

export type NavItem = {
  href: string
  label: string
  code: string
}

/** Primary navigation. `code` is the short manifest-style index shown next to each link. */
export const navItems: NavItem[] = [
  { href: '/projects', label: 'Projects', code: '01' },
  { href: '/essays', label: 'Writing', code: '02' },
  { href: '/about', label: 'About', code: '03' },
  { href: '/now', label: 'Now', code: '04' },
  { href: '/contact', label: 'Contact', code: '05' },
]

export function getAbsoluteUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.url}${normalizedPath}`
}

export function formatDate(value?: string, month: 'short' | 'long' = 'short') {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return new Intl.DateTimeFormat('en-GB', { month, year: 'numeric', day: 'numeric', timeZone: 'UTC' }).format(date)
}
