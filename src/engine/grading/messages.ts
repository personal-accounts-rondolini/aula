// Frases propias del corrector y del motor de estudio, en español (base), inglés e italiano.
import type { GradeLang } from './types'

/** El texto en el idioma pedido (español por defecto). */
export function L(lang: GradeLang | undefined, es: string, en: string, it?: string): string {
  if (lang === 'en') return en
  if (lang === 'it') return it ?? en
  return es
}

/** Lista legible: «a, b y c» / «a, b and c» / «a, b e c». */
export function listText(items: readonly string[], lang: GradeLang | undefined): string {
  if (items.length <= 1) return items[0] ?? ''
  const last = items[items.length - 1]
  const conj = lang === 'en' ? 'and' : lang === 'it' ? 'e' : 'y'
  return `${items.slice(0, -1).join(', ')} ${conj} ${last}`
}
