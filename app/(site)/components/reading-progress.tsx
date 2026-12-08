'use client'

import { useEffect, useState } from 'react'

export function ReadingProgress({ targetSelector = 'body' }: { targetSelector?: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const target =
      targetSelector === 'body' ? document.documentElement : document.querySelector<HTMLElement>(targetSelector)
    if (!target) return

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect()
        const total = rect.height - window.innerHeight * 0.6
        const ratio = total <= 0 ? (rect.top < 0 ? 1 : 0) : -rect.top / total
        setProgress(Math.min(Math.max(ratio, 0), 1))
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [targetSelector])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="h-full origin-left bg-signal"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
