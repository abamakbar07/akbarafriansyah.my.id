type KineticBackgroundProps = {
  words: string[]
  rows?: number
}

const STYLES = ['kinetic-outline', 'kinetic-fill', 'kinetic-outline', 'kinetic-fill', 'kinetic-accent'] as const

/**
 * Decorative background: oversized words sliding past in rows that alternate
 * direction and speed, like a kinetic-typography video. Pure CSS; it stands
 * still for visitors who prefer reduced motion.
 */
export function KineticBackground({ words, rows = 12 }: KineticBackgroundProps) {
  if (words.length === 0) return null

  return (
    <div aria-hidden className="kinetic-stage pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="kinetic-tilt flex min-h-full flex-col justify-center">
        {Array.from({ length: rows }, (_, row) => {
          // Rotate the word list per row so neighbouring rows never line up.
          const offset = (row * 5) % words.length
          const rowWords = [...words.slice(offset), ...words.slice(0, offset)]
          const duration = 55 + (row % 4) * 18
          return (
            <div key={row} className="kinetic-row">
              <div
                className="kinetic-track"
                data-reverse={row % 2 === 1 ? '' : undefined}
                style={{ animationDuration: `${duration}s` }}
              >
                {[0, 1].map((copy) => (
                  <span key={copy} className="flex shrink-0">
                    {rowWords.map((word, index) => (
                      <span key={`${copy}-${word}`} className={`kinetic-word ${STYLES[(index + row) % STYLES.length]}`}>
                        {word}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
