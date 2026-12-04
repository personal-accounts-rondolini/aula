// Idioma de los textos que genera la capa de IA (errores, avisos, ayudas). Español por defecto, como la app Swift.
// El proceso principal lo fija con `setAILocale` según los ajustes (la interfaz traduce lo suyo con i18next).
import { IT_TR } from './it-catalog'

export type AILocale = 'es' | 'en' | 'it'

let current: AILocale = 'es'

/** Fija el idioma ('es', 'es-ES', 'it-IT', 'en-US'…): todo lo que no sea español o italiano es inglés. */
export function setAILocale(locale: string | null | undefined): void {
  const c = (locale ?? '').toLowerCase()
  current = c.startsWith('es') ? 'es' : c.startsWith('it') ? 'it' : 'en'
}

export function aiLocale(): AILocale {
  return current
}

/** El texto en el idioma actual. */
export function tr(es: string, en: string, it?: string): string {
  if (current === 'es') return es
  if (current === 'it') return it ?? IT_TR[es] ?? en
  return en
}

/** Texto en los idiomas de la app (ayudas de los presets, que se eligen al mostrarlos). */
export interface Bilingual {
  es: string
  en: string
  it?: string
}

export function pick(text: Bilingual | undefined): string {
  if (!text) return ''
  if (current === 'it') return text.it ?? IT_TR[text.es] ?? text.en
  return current === 'en' ? text.en : text.es
}
