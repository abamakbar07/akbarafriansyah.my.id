'use client'

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { EGGS, FOUND_STORAGE_KEY, matchEgg, type Egg, type EggId } from '@/lib/easter-eggs'
import { NAME_START_DELAY, NAME_STEP, nameDuration } from '@/lib/name'

import { Burst, makePieces, type BurstPiece } from './eggs/burst'
import { Terminal } from './eggs/terminal'

type NameGameProps = {
  name: string
  headline: string
  links: { label: string; href: string; display: string }[]
}

type Toast = { id: number; text: string }

const MAX_SEQUENCE = 12
const SEQUENCE_TIMEOUT = 3500

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function readFound(): EggId[] {
  try {
    const stored = JSON.parse(localStorage.getItem(FOUND_STORAGE_KEY) ?? '[]')
    return Array.isArray(stored) ? stored.filter((id) => EGGS.some((egg) => egg.id === id)) : []
  } catch {
    return []
  }
}

/**
 * The name, letter by letter. Letters hop when clicked (or typed), and spelling
 * one of the hidden words in lib/easter-eggs.ts triggers a surprise.
 */
export function NameGame({ name, headline, links }: NameGameProps) {
  // Flatten the name into letters, remembering where each word starts.
  const words = useMemo(() => name.split(' '), [name])
  const letters = useMemo(() => Array.from(name.replace(/\s/g, '')), [name])

  const [pops, setPops] = useState<Record<number, number>>({})
  const [wave, setWave] = useState(0)
  const [sequence, setSequence] = useState('')
  const [found, setFound] = useState<EggId[]>([])
  const [toast, setToast] = useState<Toast | null>(null)
  const [bursts, setBursts] = useState<{ id: number; pieces: BurstPiece[] }[]>([])
  const [scanning, setScanning] = useState(0)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)

  const sequenceRef = useRef('')
  const sequenceTimer = useRef<number>()
  const toastTimer = useRef<number>()
  const nextId = useRef(1)
  const cursor = useRef<Record<string, number>>({})
  const panelRef = useRef<HTMLDivElement>(null)

  // Close the hints panel when clicking anywhere else.
  useEffect(() => {
    if (!panelOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setPanelOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [panelOpen])

  useEffect(() => {
    setFound(readFound())
    console.log(
      '%c👋 Hai, curious developer.%c\nThere are 7 words hidden in my name. Click the letters or just type. Hint: try BASH.',
      'font-weight:bold;font-size:14px',
      'font-size:12px'
    )
  }, [])

  const showToast = useCallback((text: string, duration = 3800) => {
    window.clearTimeout(toastTimer.current)
    setToast({ id: nextId.current++, text })
    toastTimer.current = window.setTimeout(() => setToast(null), duration)
  }, [])

  const burst = useCallback((count: number, emojis?: string[]) => {
    if (prefersReducedMotion()) return
    const id = nextId.current++
    setBursts((current) => [...current, { id, pieces: makePieces(count, emojis) }])
    window.setTimeout(() => setBursts((current) => current.filter((item) => item.id !== id)), 4600)
  }, [])

  const waveName = useCallback(() => {
    if (prefersReducedMotion()) return
    setPops({})
    setWave((value) => value + 1)
  }, [])

  const setTheme = useCallback((theme: 'dark' | 'light') => {
    const root = document.documentElement
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const current = root.dataset.theme ?? (systemDark ? 'dark' : 'light')
    root.dataset.theme = theme
    return current !== theme
  }, [])

  const trigger = useCallback(
    (egg: Egg) => {
      const already = found.includes(egg.id)
      const nextFound = already ? found : [...found, egg.id]
      if (!already) {
        setFound(nextFound)
        try {
          localStorage.setItem(FOUND_STORAGE_KEY, JSON.stringify(nextFound))
        } catch {
          // Progress just won't be remembered.
        }
      }
      const progress = already ? '' : ` · ${nextFound.length}/${EGGS.length} found`

      switch (egg.id) {
        case 'hai': {
          burst(18, ['👋'])
          showToast(`Hai juga! 👋 My inbox is always open.${progress}`)
          const mail = document.querySelector<HTMLElement>('a[href^="mailto:"]')
          if (mail) {
            mail.classList.remove('egg-glow')
            void mail.offsetWidth
            mail.classList.add('egg-glow')
            window.setTimeout(() => mail.classList.remove('egg-glow'), 3200)
          }
          break
        }
        case 'dark':
          showToast(setTheme('dark') ? `Lights off 🌙 Spell DAY to turn them back on.${progress}` : `It’s already dark in here 🌙${progress}`)
          break
        case 'day':
          showToast(setTheme('light') ? `Selamat pagi! ☀️${progress}` : `Already bright as day ☀️ Try DARK.${progress}`)
          break
        case 'akbar':
          waveName()
          burst(90)
          showToast(`That’s me! 🙌${progress}`)
          break
        case 'rfid':
          if (!prefersReducedMotion()) setScanning((value) => value + 1)
          window.setTimeout(
            () => showToast(`Beep! 1 × ${name} scanned. Status: in stock ✓${progress}`),
            prefersReducedMotion() ? 0 : 1100
          )
          break
        case 'bash':
          setTerminalOpen(true)
          if (!already) showToast(`Shell unlocked${progress}`)
          break
        case 'makan':
          burst(36, ['🍜', '🍛', '🍚', '🍢', '🥟', '🍗', '🧋'])
          showToast(`Yuk, makan dulu! 🍜${progress}`)
          break
      }

      if (!already && nextFound.length === EGGS.length) {
        window.setTimeout(() => {
          burst(140)
          waveName()
          showToast('🏆 All 7 found! You clearly pay attention to detail. Let’s talk.', 6000)
        }, 2200)
      }
    },
    [burst, found, name, setTheme, showToast, waveName]
  )

  const press = useCallback(
    (letter: string, index: number) => {
      setPops((current) => ({ ...current, [index]: (current[index] ?? 0) + 1 }))

      const next = (sequenceRef.current + letter.toUpperCase()).slice(-MAX_SEQUENCE)
      const egg = matchEgg(next)
      sequenceRef.current = egg ? '' : next
      setSequence(sequenceRef.current)

      window.clearTimeout(sequenceTimer.current)
      sequenceTimer.current = window.setTimeout(() => {
        sequenceRef.current = ''
        setSequence('')
      }, SEQUENCE_TIMEOUT)

      if (egg) trigger(egg)
    },
    [trigger]
  )

  // Typing works too: each typed letter hops the next matching letter in the name.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (terminalOpen || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      if (event.key === 'Escape') {
        setPanelOpen(false)
        return
      }
      if (!/^[a-z]$/i.test(event.key)) return

      const upper = event.key.toUpperCase()
      const positions = letters.flatMap((letter, index) => (letter.toUpperCase() === upper ? [index] : []))
      if (positions.length === 0) return
      const turn = cursor.current[upper] ?? 0
      cursor.current[upper] = turn + 1
      press(upper, positions[turn % positions.length])
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [letters, press, terminalOpen])

  useEffect(
    () => () => {
      window.clearTimeout(sequenceTimer.current)
      window.clearTimeout(toastTimer.current)
    },
    []
  )

  let index = 0
  const introDone = nameDuration(name)

  return (
    <>
      <h1
        aria-label={name}
        className="select-none text-[2.75rem] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]"
      >
        {words.map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
            <span aria-hidden className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter) => {
                const i = index
                index += 1
                const delay = NAME_START_DELAY + i * NAME_STEP
                const popped = pops[i] ?? 0
                return (
                  <span
                    key={i}
                    className="letter cursor-pointer [touch-action:manipulation]"
                    style={{ animationDelay: `${delay}ms` }}
                    onClick={() => press(letter, i)}
                  >
                    <span
                      key={`${popped}-${wave}`}
                      className={wave > 0 && popped === 0 ? 'wave' : popped > 0 ? 'pop' : ''}
                      style={wave > 0 ? { animationDelay: `${i * 40}ms` } : undefined}
                    >
                      {letter}
                    </span>
                  </span>
                )
              })}
              {wordIndex === words.length - 1 ? (
                <span className="letter text-accent" style={{ animationDelay: `${NAME_START_DELAY + index * NAME_STEP}ms` }}>
                  <span>.</span>
                </span>
              ) : null}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </h1>

      {/* Letters typed so far */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-20 z-40 flex justify-center">
        {sequence && !toast ? (
          <div className="flex gap-1 rounded-full border border-line bg-paper/90 px-3 py-1.5 font-mono text-sm shadow-lg backdrop-blur">
            {Array.from(sequence).map((letter, i) => (
              <span key={`${i}-${letter}`} className="seq-in grid h-6 w-6 place-items-center rounded-md bg-ink text-paper">
                {letter}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      {/* Toast */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[55] flex justify-center px-4">
        {toast ? (
          <p key={toast.id} className="toast-in max-w-md rounded-full bg-ink px-5 py-2.5 text-center text-sm font-medium text-paper shadow-xl">
            {toast.text}
          </p>
        ) : null}
      </div>

      {/* Progress pill + hints */}
      <div
        ref={panelRef}
        className="rise-in fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2"
        style={{ animationDelay: `${introDone + 900}ms` }}
      >
        {panelOpen ? (
          <div
            id="egg-panel"
            className="toast-in w-72 rounded-2xl border border-line bg-paper p-4 text-sm shadow-2xl"
          >
            <p className="font-semibold">Hidden in my name</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Click the letters of my name (or just type) to spell these words.
            </p>
            <ul className="mt-3 space-y-2">
              {EGGS.map((egg) => {
                const isFound = found.includes(egg.id)
                return (
                  <li key={egg.id} className="flex items-center justify-between gap-3">
                    <span className="text-xs text-muted">{egg.hint}</span>
                    <span
                      className={`shrink-0 whitespace-pre font-mono text-xs ${isFound ? 'tracking-[0.2em] ' : ''}${isFound ? 'font-semibold text-accent' : 'text-muted/70'}`}
                    >
                      {isFound ? egg.word : Array.from(egg.word, () => '_').join(' ')}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-expanded={panelOpen}
          aria-controls="egg-panel"
          className="flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-2 text-xs font-medium text-muted shadow-sm backdrop-blur transition-colors hover:border-ink hover:text-ink"
        >
          <span aria-hidden className={found.length > 0 ? 'text-accent' : ''}>
            ✦
          </span>
          {found.length}/{EGGS.length} hidden words
        </button>
      </div>

      {/* Effects */}
      {bursts.map((item) => (
        <Burst key={item.id} pieces={item.pieces} />
      ))}
      {scanning > 0 ? <div key={scanning} aria-hidden className="scan-beam" /> : null}
      {terminalOpen ? <Terminal name={name} headline={headline} links={links} onClose={() => setTerminalOpen(false)} /> : null}
    </>
  )
}
