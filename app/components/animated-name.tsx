import { Fragment } from 'react'

type AnimatedNameProps = {
  name: string
  /** Delay before the first letter, in ms. */
  startDelay?: number
  /** Delay between letters, in ms. */
  step?: number
}

/**
 * Renders the name letter by letter. Each letter rises into place in sequence,
 * and hops when hovered. Screen readers get the plain name.
 */
export function AnimatedName({ name, startDelay = 150, step = 45 }: AnimatedNameProps) {
  let index = 0

  return (
    <h1
      aria-label={name}
      className="text-[2.75rem] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]"
    >
      {name.split(' ').map((word, wordIndex, words) => (
        <Fragment key={`${word}-${wordIndex}`}>
        <span aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((letter) => {
            const delay = startDelay + index * step
            index += 1
            return (
              <span key={index} className="letter" style={{ animationDelay: `${delay}ms` }}>
                <span>{letter}</span>
              </span>
            )
          })}
          {wordIndex === words.length - 1 ? (
            <span className="letter text-accent" style={{ animationDelay: `${startDelay + index * step}ms` }}>
              <span>.</span>
            </span>
          ) : null}
        </span>
        {wordIndex < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </h1>
  )
}

/** Total time until the last letter has started animating, for chaining later elements. */
export function nameDuration(name: string, startDelay = 150, step = 45) {
  return startDelay + name.replace(/\s/g, '').length * step
}
