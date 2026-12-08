'use client'

import { useCallback, useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export type Shift = 'day' | 'night'

export function readShift(): Shift {
  if (typeof document === 'undefined') return 'day'
  return document.documentElement.dataset.theme === 'night' ? 'night' : 'day'
}

export function applyShift(shift: Shift) {
  document.documentElement.dataset.theme = shift
  try {
    localStorage.setItem('shift', shift)
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  window.dispatchEvent(new CustomEvent('shiftchange', { detail: shift }))
}

export function useShift(): [Shift | null, () => void] {
  const [shift, setShift] = useState<Shift | null>(null)

  useEffect(() => {
    setShift(readShift())
    const onChange = () => setShift(readShift())
    window.addEventListener('shiftchange', onChange)
    return () => window.removeEventListener('shiftchange', onChange)
  }, [])

  const toggle = useCallback(() => {
    applyShift(readShift() === 'night' ? 'day' : 'night')
  }, [])

  return [shift, toggle]
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [shift, toggle] = useShift()
  const next = shift === 'night' ? 'day' : 'night'

  return (
    <button
      type="button"
      onClick={toggle}
      className={`group inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted transition-colors hover:border-ink hover:text-ink ${className}`.trim()}
      aria-label={`Switch to ${next} shift (${next === 'night' ? 'dark' : 'light'} theme)`}
      title={`Switch to ${next} shift`}
    >
      {shift === 'night' ? (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
      ) : (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
      )}
      <span className="hidden lg:inline" suppressHydrationWarning>
        {shift === 'night' ? 'Night shift' : 'Day shift'}
      </span>
    </button>
  )
}
