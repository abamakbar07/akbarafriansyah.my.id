'use client'

import { useEffect, useState } from 'react'

type LocalTimeProps = {
  timeZone: string
  className?: string
}

function format(timeZone: string) {
  const now = new Date()
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', hour12: false }).format(now)
  )
  return { time, awake: hour >= 6 && hour < 23 }
}

/** Live clock for Akbar's timezone, with a hint at whether he's likely awake. */
export function LocalTime({ timeZone, className = '' }: LocalTimeProps) {
  const [state, setState] = useState<{ time: string; awake: boolean } | null>(null)

  useEffect(() => {
    const tick = () => setState(format(timeZone))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return (
    <span className={className}>
      <span className="tabular-nums">{state ? state.time : '--:--'}</span> WIB
      {state ? <span className="text-muted"> · {state.awake ? 'likely online' : 'probably asleep'}</span> : null}
    </span>
  )
}
