import React from 'react'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

import { siteConfig } from '@/lib/site'

export const runtime = 'edge'

const size = { width: 1200, height: 630 }

const PAPER = '#f3f1ec'
const INK = '#141413'
const MUTED = '#5c5a54'
const SIGNAL = '#ff4f00'

const h = React.createElement

function barcode(seedText: string) {
  let seed = 0
  for (let i = 0; i < seedText.length; i += 1) seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0
  const bars: React.ReactElement[] = []
  for (let i = 0; i < 38; i += 1) {
    seed = (seed * 1103515245 + 12345) >>> 0
    const width = (seed % 3) + 2
    bars.push(h('div', { key: i, style: { width, height: 56, background: INK, marginRight: (seed >> 4) % 3 + 2 } }))
  }
  return h('div', { style: { display: 'flex', alignItems: 'flex-end' } }, bars)
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title') ?? 'Warehouse ops by day. Code by night.').slice(0, 120)
  const label = (searchParams.get('type') ?? 'Portfolio').slice(0, 32)
  const host = new URL(siteConfig.url).host

  const card = h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        background: PAPER,
        color: INK,
        padding: 64,
        fontFamily: 'sans-serif',
      },
    },
    h(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24 } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: 16 } },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 48,
              height: 48,
              borderRadius: 8,
              background: INK,
              color: PAPER,
              fontSize: 20,
              fontWeight: 700,
            },
          },
          'AA'
        ),
        h('span', { style: { fontWeight: 600 } }, 'Akbar Afriansyah')
      ),
      h(
        'span',
        {
          style: {
            display: 'flex',
            padding: '8px 18px',
            borderRadius: 999,
            border: `2px solid ${INK}`,
            textTransform: 'uppercase',
            letterSpacing: 4,
            fontSize: 18,
          },
        },
        label
      )
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          fontSize: title.length > 60 ? 64 : 84,
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: -3,
          maxWidth: 1000,
        },
      },
      title
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderTop: `2px solid ${INK}`,
          paddingTop: 24,
        },
      },
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 22, color: MUTED } },
        h('span', { style: { color: SIGNAL, fontWeight: 700 } }, 'SAP · Warehouse · Automation'),
        h('span', null, host)
      ),
      barcode(title)
    )
  )

  return new ImageResponse(card, size)
}
