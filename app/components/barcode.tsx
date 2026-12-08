/**
 * Decorative, deterministic barcode generated from a string.
 * It is not a scannable symbology — just a manifest-style flourish.
 */
type BarcodeProps = {
  value: string
  className?: string
  height?: number
}

function hash(input: string) {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function Barcode({ value, className = '', height = 40 }: BarcodeProps) {
  let seed = hash(value)
  const bars: { x: number; w: number }[] = []
  let x = 0
  // Guard bars, a body of pseudo-random widths, then closing guard bars.
  const widths = [1, 1, 1]
  for (let i = 0; i < 46; i += 1) {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0
    widths.push((seed % 3) + 1)
  }
  widths.push(1, 1, 1)
  widths.forEach((w, index) => {
    if (index % 2 === 0) bars.push({ x, w })
    x += w
  })

  return (
    <svg
      viewBox={`0 0 ${x} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden
      focusable="false"
    >
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y={0} width={bar.w} height={height} fill="currentColor" />
      ))}
    </svg>
  )
}
