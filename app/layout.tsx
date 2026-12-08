import '../styles/globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google'

import { getProfile } from '@/lib/profile'
import { siteConfig } from '@/lib/site'

import { CommandPaletteProvider } from './components/command-palette'
import { SiteFooter } from './components/site-footer'
import { SiteHeader } from './components/site-header'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const body = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

/**
 * Runs before paint so the stored (or system) theme is applied without a flash.
 * "day" = light, "night" = dark.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('shift');if(t!=='day'&&t!=='night'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='day'}})()`

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f1ec' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0e0d' },
  ],
}

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile()

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.title,
      template: `%s — ${profile.shortName} Afriansyah`,
    },
    description: siteConfig.description,
    keywords: [
      'Akbar Afriansyah',
      'Muhamad Akbar Afriansyah',
      'warehouse operations',
      'SAP MM',
      'WMS',
      'stock take',
      'inventory',
      'Python automation',
      'Next.js',
      'Jakarta',
    ],
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteConfig.url,
      siteName: profile.name,
      title: siteConfig.title,
      description: siteConfig.description,
      images: [{ url: '/api/og', width: 1200, height: 630, alt: siteConfig.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description: siteConfig.description,
      creator: siteConfig.twitter,
      images: ['/api/og'],
    },
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const profile = await getProfile()

  return (
    <html
      lang="en"
      data-theme="day"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <CommandPaletteProvider email={profile.email}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
          >
            Skip to content
          </a>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter profile={profile} />
          </div>
        </CommandPaletteProvider>
        <Script id="plausible-loader" strategy="lazyOnload">
          {`
            if (typeof navigator === 'undefined' || navigator.doNotTrack !== '1') {
              const script = document.createElement('script');
              script.src = 'https://plausible.io/js/script.js';
              script.defer = true;
              script.setAttribute('data-domain', '${siteConfig.domain}');
              script.setAttribute('data-api', 'https://plausible.io/api/event');
              document.head.appendChild(script);
            }
          `}
        </Script>
      </body>
    </html>
  )
}
