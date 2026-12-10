import { ImageResponse } from 'next/og'

import { getProfile } from '@/lib/profile'
import { siteConfig } from '@/lib/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Muhamad Akbar Afriansyah'

export default async function OpengraphImage() {
  const profile = await getProfile()

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: 96,
          background: '#fafaf9',
          color: '#18181b',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ display: 'flex', fontSize: 34, color: '#71717a' }}>
            {`${profile.headline} / ${profile.company}`}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#71717a', borderTop: '2px solid #e4e4e7', paddingTop: 28 }}>
          {new URL(siteConfig.url).host}
        </div>
      </div>
    ),
    size
  )
}
