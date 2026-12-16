/** Name intro timing, shared by the server page and the client name component. */
export const NAME_START_DELAY = 150
export const NAME_STEP = 45

/** Time until the last letter of the name has started animating, for chaining later elements. */
export function nameDuration(name: string, startDelay = NAME_START_DELAY, step = NAME_STEP) {
  return startDelay + name.replace(/\s/g, '').length * step
}
