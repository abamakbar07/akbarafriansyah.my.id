import Link from 'next/link'

import { Barcode } from './components/barcode'
import { Container } from './components/container'

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-20">
      <p className="label">
        <span className="text-signal-ink">404</span> / Stock discrepancy
      </p>
      <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-7xl">
        Material not found at this location.
      </h1>
      <p className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-muted">
        MB52 returned 0 rows for this bin. The page may have been moved, renamed, or never received.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/projects" className="btn-ghost">
          Browse projects
        </Link>
      </div>
      <Barcode value="404-not-found" className="mt-16 h-10 w-48 text-ink/70" />
    </Container>
  )
}
