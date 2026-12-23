// Verifica del selettore lingua, rilevamento di sistema e formattazione it-IT nel renderer.
import { afterEach, describe, expect, it } from 'vitest'
import i18n, { pickLanguage, SUPPORTED } from './index'
import { fmtDate, fmtNumber, fmtPercent, percentSuffix, quoted, uiLocale, weekdayLetters } from '@renderer/lib/format'
import { gradeLang } from '@renderer/exercises/grading'

afterEach(async () => {
  await i18n.changeLanguage('es')
})

describe('rilevamento lingua e formattazione it-IT', () => {
  it('SUPPORTA it e risolve le lingue di sistema italiane mantenendo es ed en', () => {
    expect(SUPPORTED).toEqual(['es', 'en', 'it', 'zh-CN'])
    expect(pickLanguage('it', 'en-US')).toBe('it')
    expect(pickLanguage('system', 'it-IT')).toBe('it')
    expect(pickLanguage(undefined, 'it-CH')).toBe('it')
    expect(pickLanguage('system', 'es-MX')).toBe('es')
    expect(pickLanguage('system', 'fr-FR')).toBe('en')
    expect(gradeLang('it-IT')).toBe('it')
    expect(gradeLang('en-US')).toBe('en')
    expect(gradeLang('es-ES')).toBe('es')
  })

  it('formatta date, numeri, percentuali e virgolette italiane in it-IT', async () => {
    await i18n.changeLanguage('it')
    expect(uiLocale()).toBe('it-IT')
    expect(quoted('ciao')).toBe('«ciao»')
    expect(percentSuffix()).toBe('%')

    expect(fmtNumber(12.5, 1)).toBe('12,5')
    expect(fmtPercent(0.75)).toContain('75')
    expect(fmtDate(new Date(2026, 9, 14, 12, 0)).toLowerCase()).toContain('ottobre')
    expect(weekdayLetters()).toHaveLength(7)

    await i18n.changeLanguage('en')
    expect(uiLocale()).toBe('en-US')
    expect(quoted('hello')).toBe('“hello”')
    expect(fmtNumber(12.5, 1)).toBe('12.5')
  })
})
