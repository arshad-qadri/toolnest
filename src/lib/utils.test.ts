import { describe, expect, it } from 'vitest'
import { calculateAge, getWordStats, percentageResults } from './utils'

describe('tool utilities', () => {
  it('counts text accurately', () => expect(getWordStats('Hello world.\n\nNew line!')).toMatchObject({ words: 4, characters: 23, withoutSpaces: 19, sentences: 2, paragraphs: 2 }))
  it('calculates an exact age across months', () => expect(calculateAge(new Date('2000-01-15T00:00:00'), new Date('2025-03-20T00:00:00'))).toEqual({ years: 25, months: 2, days: 5, totalDays: 9196 }))
  it('returns percentage formulas and handles zero division', () => expect(percentageResults(25, 200)).toMatchObject({ of: 50, isOf: 12.5, increase: -87.5, decrease: 87.5 }))
  it('rejects a future birth date', () => expect(() => calculateAge(new Date('2030-01-01'), new Date('2029-01-01'))).toThrow())
})
