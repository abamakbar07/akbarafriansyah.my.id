'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { usePathname, useRouter } from 'next/navigation'
import { Command as CommandIcon, CornerDownLeft, Search } from 'lucide-react'

import { Command } from '@/vendor/cmdk'
import { navItems } from '@/lib/site'
import { slugify } from '@/lib/slugify'

import { applyShift, readShift } from './theme-toggle'

type CommandPaletteContextValue = {
  open: boolean
  openPalette: () => void
  closePalette: () => void
}

type PaletteAction = {
  id: string
  label: string
  hint?: string
  keywords?: string[]
  run: () => void
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(null)

function isEditableElement(target: EventTarget | null): target is HTMLElement {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return target.isContentEditable || tag === 'input' || tag === 'textarea' || tag === 'select'
}

function getDocumentHeadings() {
  return Array.from(document.querySelectorAll<HTMLElement>('article[data-prose] h2, article[data-prose] h3')).map(
    (element) => {
      if (!element.id) element.id = slugify(element.textContent ?? 'section')
      return { element, offset: element.getBoundingClientRect().top + window.scrollY, title: element.textContent ?? '' }
    }
  )
}

export function CommandPaletteProvider({ children, email }: { children: ReactNode; email: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])

  const announce = useCallback((message: string) => {
    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement(message))
  }, [])

  const openPalette = useCallback(() => setOpen(true), [])
  const closePalette = useCallback(() => setOpen(false), [])

  // Lock page scroll while the palette is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const scrollToHeading = useCallback(
    (direction: 1 | -1) => {
      const headings = getDocumentHeadings()
      if (headings.length === 0) return
      const current = window.scrollY + 100
      const target =
        direction === 1
          ? headings.find((heading) => heading.offset > current + 4)
          : [...headings].reverse().find((heading) => heading.offset < current - 4)
      if (!target) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      announce(`Moved to section ${target.title}`)
    },
    [announce]
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      const key = event.key.toLowerCase()

      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
        return
      }
      if (open) {
        if (key === 'escape') {
          event.preventDefault()
          closePalette()
        }
        return
      }
      if (isEditableElement(event.target) || event.metaKey || event.ctrlKey || event.altKey) return
      if (key === 'j') scrollToHeading(1)
      else if (key === 'k') scrollToHeading(-1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, closePalette, scrollToHeading])

  const pages = useMemo<PaletteAction[]>(
    () => [
      { id: 'home', label: 'Home', hint: '00', keywords: ['start', 'index'], run: () => router.push('/') },
      ...navItems.map((item) => ({
        id: item.href,
        label: item.label,
        hint: item.code,
        keywords: [item.href.slice(1)],
        run: () => router.push(item.href),
      })),
      { id: '/quotes', label: 'Quotes', hint: '06', keywords: ['inspiration'], run: () => router.push('/quotes') },
    ],
    [router]
  )

  const actions = useMemo<PaletteAction[]>(
    () => [
      {
        id: 'theme',
        label: 'Switch day / night shift',
        keywords: ['theme', 'dark', 'light', 'mode'],
        run: () => {
          const next = readShift() === 'night' ? 'day' : 'night'
          applyShift(next)
          announce(`${next === 'night' ? 'Night' : 'Day'} shift on`)
        },
      },
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: email,
        keywords: ['mail', 'contact'],
        run: () => {
          navigator.clipboard?.writeText(email).then(
            () => announce('Email copied to clipboard'),
            () => announce('Could not copy email')
          )
        },
      },
      {
        id: 'github',
        label: 'Open GitHub',
        hint: '↗',
        keywords: ['code', 'repo'],
        run: () => window.open('https://github.com/abamakbar07', '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        hint: '↗',
        keywords: ['cv', 'resume', 'career'],
        run: () => window.open('https://www.linkedin.com/in/akbarafriansyah', '_blank', 'noopener'),
      },
    ],
    [announce, email]
  )

  const select = useCallback((action: PaletteAction) => {
    setOpen(false)
    action.run()
  }, [])

  const value = useMemo(() => ({ open, openPalette, closePalette }), [open, openPalette, closePalette])

  const itemClass =
    'flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm text-ink data-[active]:bg-ink data-[active]:text-paper'

  const palette = open ? (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={closePalette}
    >
      <div className="w-full max-w-lg animate-rise" style={{ animationDuration: '0.25s' }} onClick={(e) => e.stopPropagation()}>
        <Command.Dialog
          open
          onOpenChange={(next) => (next ? openPalette() : closePalette())}
          label="Site menu"
          className="overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
            <Command.Input
              autoFocus
              placeholder="Where to?"
              className="h-14 w-full bg-transparent text-[0.95rem] text-ink placeholder:text-muted focus:outline-none focus-visible:outline-none"
            />
            <kbd className="label rounded border border-line px-1.5 py-0.5">esc</kbd>
          </div>
          <Command.List className="max-h-[min(420px,60vh)] overflow-y-auto p-2">
            <Command.Empty className="px-4 py-10 text-center font-mono text-xs text-muted">
              No matching location. Try another bin.
            </Command.Empty>
            <Command.Group heading="Pages" headingClassName="label px-3 pb-1.5 pt-2">
              {pages.map((page) => (
                <Command.Item
                  key={page.id}
                  value={page.label}
                  keywords={page.keywords}
                  onSelect={() => select(page)}
                  className={itemClass}
                >
                  <span>{page.label}</span>
                  <span className="font-mono text-[0.6875rem] opacity-60">
                    {page.id === pathname || (page.id === 'home' && pathname === '/') ? 'current' : page.hint}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Actions" headingClassName="label px-3 pb-1.5 pt-4">
              {actions.map((action) => (
                <Command.Item
                  key={action.id}
                  value={action.label}
                  keywords={action.keywords}
                  onSelect={() => select(action)}
                  className={itemClass}
                >
                  <span>{action.label}</span>
                  {action.hint ? (
                    <span className="truncate font-mono text-[0.6875rem] opacity-60">{action.hint}</span>
                  ) : null}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CornerDownLeft className="h-3 w-3" aria-hidden /> select
            </span>
            <span>J / K jump between sections</span>
          </div>
        </Command.Dialog>
      </div>
    </div>
  ) : null

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      {mounted &&
        createPortal(
          <>
            {palette}
            <span aria-live="polite" role="status" className="sr-only">
              {announcement}
            </span>
          </>,
          document.body
        )}
    </CommandPaletteContext.Provider>
  )
}

export function useCommandPalette(): CommandPaletteContextValue {
  const context = useContext(CommandPaletteContext)
  if (!context) throw new Error('useCommandPalette must be used within CommandPaletteProvider')
  return context
}

export function CommandMenuTrigger({ className = '' }: { className?: string }) {
  const { openPalette } = useCommandPalette()
  return (
    <button
      type="button"
      onClick={openPalette}
      className={`inline-flex h-9 items-center gap-2 rounded-full bg-ink px-3.5 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-black ${className}`.trim()}
      aria-label="Open site menu"
      aria-keyshortcuts="Meta+K Control+K"
    >
      <span className="md:hidden">Menu</span>
      <span className="hidden items-center gap-1 font-mono text-[0.6875rem] md:inline-flex">
        <CommandIcon className="h-3 w-3" aria-hidden />K
      </span>
    </button>
  )
}
