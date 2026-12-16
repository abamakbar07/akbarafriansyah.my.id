'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'

type TerminalLink = { label: string; href: string; display: string }

type TerminalProps = {
  name: string
  headline: string
  links: TerminalLink[]
  onClose: () => void
}

type Line = { id: number; kind: 'in' | 'out' | 'err'; text: string }

const PROMPT = 'akbar@warehouse:~$'

const SKILLS = 'sap-mm  wms  stock-take  python  vba  nextjs  react  supabase'

/** A tiny fake shell, opened by spelling BASH. */
export function Terminal({ name, headline, links, onClose }: TerminalProps) {
  const email = links.find((link) => link.href.startsWith('mailto:'))
  const [lines, setLines] = useState<Line[]>(() => [
    { id: 0, kind: 'out', text: 'akbar-os 1.0 (warehouse edition)' },
    { id: 1, kind: 'out', text: "Type 'help' to see what you can do here." },
  ])
  const [value, setValue] = useState('')
  const history = useRef<string[]>([])
  const historyIndex = useRef(-1)
  const nextId = useRef(2)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const previous = document.activeElement as HTMLElement | null
    return () => previous?.focus?.()
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines])

  const print = (kind: Line['kind'], text: string) =>
    setLines((current) => [...current, { id: nextId.current++, kind, text }])

  const run = (raw: string) => {
    const command = raw.trim()
    print('in', command)
    if (!command) return

    const [cmd, ...args] = command.split(/\s+/)
    const arg = args.join(' ')

    switch (cmd.toLowerCase()) {
      case 'help':
        print(
          'out',
          [
            'whoami            who is this guy?',
            'ls [dir]          list files',
            'cat contact.txt   how to reach me',
            'sudo hire akbar   you know you want to',
            'date              current time in Jakarta',
            'clear             clear the screen',
            'exit              close the terminal',
          ].join('\n')
        )
        break
      case 'whoami':
        print('out', `${name}\n${headline}`)
        break
      case 'ls':
        if (!arg) print('out', 'skills/  contact.txt  secrets/')
        else if (arg.replace(/\/$/, '') === 'skills') print('out', SKILLS)
        else if (arg.replace(/\/$/, '') === 'secrets') print('err', 'ls: cannot open directory secrets/: Permission denied')
        else print('err', `ls: cannot access '${arg}': No such file or directory`)
        break
      case 'cd':
        print('err', arg.startsWith('secrets') ? 'cd: secrets/: Permission denied. Nice try 😉' : 'cd: you are already where you need to be')
        break
      case 'cat':
        if (arg === 'contact.txt') print('out', links.map((link) => `${link.label.padEnd(10)}${link.display}`).join('\n'))
        else if (arg.startsWith('secrets')) print('err', 'cat: secrets: Permission denied')
        else print('err', `cat: ${arg || '(nothing)'}: No such file or directory`)
        break
      case 'sudo':
        if (/^hire\s+akbar$/i.test(arg)) {
          print('out', '[sudo] password for recruiter: ********\n✔ Access granted. Opening your email client…')
          if (email) window.setTimeout(() => (window.location.href = `${email.href}?subject=${encodeURIComponent('Let’s work together')}`), 900)
        } else {
          print('err', 'recruiter is not in the sudoers file. This incident will be reported to the warehouse supervisor.')
        }
        break
      case 'date':
        print('out', new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Jakarta' }).format(new Date()) + ' WIB')
        break
      case 'echo':
        print('out', arg)
        break
      case 'clear':
        setLines([])
        break
      case 'exit':
        onClose()
        break
      case 'rm':
        print('err', 'rm: refusing to delete anything. Stock must balance.')
        break
      default:
        print('err', `bash: ${cmd}: command not found. Type 'help'.`)
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (value.trim()) history.current.unshift(value)
    historyIndex.current = -1
    run(value)
    setValue('')
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = Math.min(
        Math.max(historyIndex.current + (event.key === 'ArrowUp' ? 1 : -1), -1),
        history.current.length - 1
      )
      historyIndex.current = next
      setValue(next === -1 ? '' : history.current[next])
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        className="terminal-in w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0c] font-mono text-[13px] leading-relaxed text-[#e7e5e0] shadow-2xl"
        onClick={(event) => {
          event.stopPropagation()
          inputRef.current?.focus()
        }}
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <button type="button" aria-label="Close terminal" onClick={onClose} className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs text-white/50">akbar@warehouse: ~</span>
        </div>
        <div ref={scrollRef} className="h-72 overflow-y-auto px-4 py-3" aria-live="polite">
          {lines.map((line) => (
            <pre
              key={line.id}
              className={`whitespace-pre-wrap break-words font-mono ${line.kind === 'err' ? 'text-[#ff8a5c]' : ''}`}
            >
              {line.kind === 'in' ? (
                <>
                  <span className="text-[#ff7033]">{PROMPT}</span> {line.text}
                </>
              ) : (
                line.text
              )}
            </pre>
          ))}
          <form onSubmit={submit} className="flex gap-2">
            <label htmlFor="terminal-input" className="shrink-0 text-[#ff7033]">
              {PROMPT}
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-[#e7e5e0] caret-[#ff7033] outline-none focus-visible:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
