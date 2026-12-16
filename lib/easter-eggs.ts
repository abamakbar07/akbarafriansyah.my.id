/**
 * Hidden words that visitors can spell with the letters of the name, by
 * clicking letters or typing. Every letter of a word must appear in the name.
 */
export type EggId = 'hai' | 'dark' | 'day' | 'akbar' | 'rfid' | 'bash' | 'makan'

export type Egg = {
  id: EggId
  word: string
  /** Shown for words not found yet. */
  hint: string
}

export const EGGS: Egg[] = [
  { id: 'hai', word: 'HAI', hint: 'Say hello, Indonesian style' },
  { id: 'dark', word: 'DARK', hint: 'Lights off' },
  { id: 'day', word: 'DAY', hint: 'Lights on' },
  { id: 'akbar', word: 'AKBAR', hint: 'Who am I?' },
  { id: 'rfid', word: 'RFID', hint: 'Every pallet in my warehouse has one' },
  { id: 'bash', word: 'BASH', hint: 'Every developer’s favourite shell' },
  { id: 'makan', word: 'MAKAN', hint: 'Lapar? (Indonesian for “eat”)' },
]

export const FOUND_STORAGE_KEY = 'akbar.eggs.found'

/** The egg whose word the typed sequence ends with, if any. */
export function matchEgg(sequence: string): Egg | undefined {
  return EGGS.find((egg) => sequence.endsWith(egg.word))
}
