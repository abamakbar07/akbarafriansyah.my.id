'use client'

import type { CSSProperties } from 'react'

export type BurstPiece = {
  id: number
  left: number
  delay: number
  duration: number
  drift: number
  spin: number
  size: number
  color?: string
  emoji?: string
}

const CONFETTI_COLORS = ['rgb(var(--accent))', 'rgb(var(--ink))', '#ffb020', '#2f6bff', '#18a058']

/** Random pieces for a confetti or emoji shower. Only called from event handlers, never during render. */
export function makePieces(count: number, emojis?: string[]): BurstPiece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2.2 + Math.random() * 1.6,
    drift: (Math.random() - 0.5) * 30,
    spin: (Math.random() - 0.5) * 1080,
    size: emojis ? 22 + Math.random() * 18 : 6 + Math.random() * 6,
    color: emojis ? undefined : CONFETTI_COLORS[id % CONFETTI_COLORS.length],
    emoji: emojis ? emojis[id % emojis.length] : undefined,
  }))
}

/** A one-off shower of confetti or emoji falling across the viewport. */
export function Burst({ pieces }: { pieces: BurstPiece[] }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="burst-piece"
          style={
            {
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              '--drift': `${piece.drift}vw`,
              '--spin': `${piece.spin}deg`,
              fontSize: piece.emoji ? `${piece.size}px` : undefined,
              width: piece.emoji ? undefined : `${piece.size}px`,
              height: piece.emoji ? undefined : `${piece.size * 0.45}px`,
              background: piece.color,
            } as CSSProperties
          }
        >
          {piece.emoji}
        </span>
      ))}
    </div>
  )
}
