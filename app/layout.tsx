import '../styles/globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import { Inter } from 'next/font/google'

import { getProfile } from '@/lib/profile'
import { siteConfig } from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile()
  const title = `${profile.name} — ${profile.headline}`
  const description = `${profile.headline} at ${profile.company}, based in ${profile.location}.`

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    authors: [{ name: profile.name, url: siteConfig.url }],
    alternates: { canonical: '/' },
    openGraph: { type: 'profile', url: '/', siteName: profile.name, title, description },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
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
