import type { ReactNode } from 'react'

import { Container } from '@/app/components/container'

import { ReadingProgress } from './reading-progress'
import { ScrollSpy } from './scroll-spy'

interface LongformLayoutProps {
  articleId: string
  header: ReactNode
  children: ReactNode
  /** Extra content for the sticky side column (above the table of contents). */
  aside?: ReactNode
  withScrollSpy?: boolean
  footer?: ReactNode
}

export function LongformLayout({ articleId, header, children, aside, withScrollSpy = true, footer }: LongformLayoutProps) {
  const hasAside = Boolean(aside) || withScrollSpy

  return (
    <>
      <ReadingProgress targetSelector={`#${articleId}`} />
      <Container>
        {header}
        <div className={`grid gap-12 border-t border-ink pt-12 ${hasAside ? 'lg:grid-cols-12' : ''}`}>
          <article id={articleId} data-prose className={`prose-ledger ${hasAside ? 'lg:col-span-8' : ''}`}>
            {children}
          </article>
          {hasAside ? (
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-24">
                {aside}
                {withScrollSpy ? (
                  <div className="hidden lg:block">
                    <ScrollSpy containerSelector={`#${articleId}`} />
                  </div>
                ) : null}
              </div>
            </aside>
          ) : null}
        </div>
        {footer}
      </Container>
    </>
  )
}
