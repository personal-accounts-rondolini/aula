// Comprobaciones de los textos de la interfaz (es/en/zh-CN): mismas claves, mismas interpolaciones, plurales con `count`
// y tipografía del inglés (sin comillas españolas «»).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = join(__dirname, 'locales')
const LANGS = ['es', 'en', 'it', 'zh-CN'] as const
const PLURAL = /_(zero|one|two|few|many|other)$/

type Flat = Record<string, string>

function flatten(value: unknown, prefix = '', out: Flat = {}): Flat {
  if (typeof value === 'string') out[prefix] = value
  else if (Array.isArray(value)) value.forEach((v, i) => flatten(v, `${prefix}[${i}]`, out))
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out)
  }
  return out
}

function load(lang: string): Record<string, Flat> {
  const out: Record<string, Flat> = {}
  for (const file of readdirSync(join(ROOT, lang)).filter((f) => f.endsWith('.json'))) {
    out[file.replace(/\.json$/, '')] = flatten(JSON.parse(readFileSync(join(ROOT, lang, file), 'utf8')))
  }
  return out
}

const all = { es: load('es'), en: load('en'), it: load('it'), 'zh-CN': load('zh-CN') }
const vars = (s: string) => [...s.matchAll(/\{\{\s*([\w.]+)[^}]*\}\}/g)].map((m) => m[1]).sort()
const base = (k: string) => k.replace(PLURAL, '')
/** Es una forma de plural si existe su `_other` (así «calendar_too_many» no cuenta como plural). */
const isPlural = (k: string, keys: Flat) => PLURAL.test(k) && `${base(k)}_other` in keys
const baseIn = (keys: Flat) => (k: string) => (isPlural(k, keys) ? base(k) : k)

describe('textos de la interfaz', () => {
  it('el catálogo chino conserva los espacios, claves, etiquetas y variables con plurales CLDR', () => {
    const zh = all['zh-CN']
    expect(Object.keys(zh).sort()).toEqual(Object.keys(all.en).sort())
    const problems: string[] = []
    for (const [ns, entries] of Object.entries(all.en)) {
      const expected = Object.keys(entries).filter(k => !k.endsWith('_one') || !isPlural(k, entries))
      expect(Object.keys(zh[ns]).sort(), ns).toEqual(expected.sort())
      const tokens = (s: string) => [...vars(s), ...(s.match(/<\/?[a-z]+>/g) ?? [])].sort().join('|')
      for (const k of expected) {
        const value = zh[ns][k]
        if (!value.trim() || tokens(entries[k]) !== tokens(value)) problems.push(ns + ':' + k)
      }
    }
    expect(problems).toEqual([])
  })

  it('es, en e it tienen los mismos espacios de nombres', () => {
    expect(Object.keys(all.en).sort()).toEqual(Object.keys(all.es).sort())
    expect(Object.keys(all.it).sort()).toEqual(Object.keys(all.es).sort())
  })

  it('es, en e it tienen las mismas claves (los plurales pueden tener formas distintas)', () => {
    const problems: string[] = []
    for (const lang of ['en', 'it'] as const) {
      for (const ns of Object.keys(all.es)) {
        const es = new Set(Object.keys(all.es[ns]).map(baseIn(all.es[ns])))
        const other = new Set(Object.keys(all[lang][ns] ?? {}).map(baseIn(all[lang][ns] ?? {})))
        for (const k of es) if (!other.has(k)) problems.push(`falta en ${lang}: ${ns}:${k}`)
        for (const k of other) if (!es.has(k)) problems.push(`sobra en ${lang}: ${ns}:${k}`)
      }
    }
    expect(problems).toEqual([])
  })

  it('las etiquetas accesibles traducidas existen en es, en, it y zh-CN', () => {
    const required = ['documents:reader.goToPage', 'tools:periodic.bohrLabel']
    const missing: string[] = []
    for (const id of required) {
      const [ns, key] = id.split(':')
      for (const lang of LANGS) if (!(key in (all[lang][ns] ?? {}))) missing.push(`${lang} ${id}`)
    }
    expect(missing).toEqual([])
  })

  it('los componentes usan esas etiquetas traducidas en vez de texto fijo en inglés', () => {
    const src = (rel: string) => readFileSync(join(__dirname, rel), 'utf8')
    const reader = src('../screens/documents/reader/Reader.tsx')
    const periodic = src('../tools/periodic/index.tsx')
    const problems: string[] = []
    if (!reader.includes("t('reader.goToPage')")) problems.push('Reader.tsx no usa t(\'reader.goToPage\')')
    if (/aria-label="page"/.test(reader)) problems.push('Reader.tsx tiene aria-label="page" fijo')
    if (!periodic.includes("t('periodic.bohrLabel'")) problems.push('periodic/index.tsx no usa t(\'periodic.bohrLabel\')')
    if (/aria-label=\{`Bohr /.test(periodic)) problems.push('periodic/index.tsx tiene la etiqueta Bohr fija en inglés')
    expect(problems).toEqual([])
  })

  it('las interpolaciones {{…}} coinciden entre es, en e it', () => {
    const problems: string[] = []
    for (const lang of ['en', 'it'] as const) {
      for (const ns of Object.keys(all.es)) {
        for (const [k, es] of Object.entries(all.es[ns])) {
          const other = all[lang][ns]?.[k] ?? all[lang][ns]?.[`${base(k)}_other`]
          if (other === undefined) continue
          const a = [...new Set(vars(es))].filter((v) => v !== 'count')
          const b = [...new Set(vars(other))].filter((v) => v !== 'count')
          if (JSON.stringify(a) !== JSON.stringify(b)) problems.push(`${ns}:${k} es=${a} ${lang}=${b}`)
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('todo texto con {{count}} tiene formas de plural _one y _other', () => {
    const problems: string[] = []
    for (const lang of LANGS) {
      for (const [ns, keys] of Object.entries(all[lang])) {
        for (const [k, v] of Object.entries(keys)) {
          if (!isPlural(k, keys) && /\{\{\s*count\b/.test(v)) problems.push(`${lang} ${ns}:${k} usa {{count}} sin plural`)
          if (isPlural(k, keys)) {
            const b = base(k)
            if ((lang !== 'zh-CN' && !(`${b}_one` in keys)) || !(`${b}_other` in keys)) problems.push(`${lang} ${ns}:${b} sin _one/_other`)
          }
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('los plurales en singular no dicen «1 modelos» (el _one no lleva palabras en plural tras {{count}})', () => {
    const problems: string[] = []
    for (const [ns, keys] of Object.entries(all.es)) {
      for (const [k, v] of Object.entries(keys)) {
        if (k.endsWith('_one') && /\{\{count\}\}\s+\p{L}+s(?!\p{L})/u.test(v) && !/\{\{count\}\}\s+(más|mes|vez|lunes|martes|miércoles|jueves|viernes|análisis|tesis|crisis|virus|tokens?)(?!\p{L})/u.test(v)) {
          problems.push(`es ${ns}:${k} = ${v}`)
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('los textos en inglés no llevan comillas españolas «» ni rayas pegadas a la española', () => {
    const problems: string[] = []
    for (const [ns, keys] of Object.entries(all.en)) {
      for (const [k, v] of Object.entries(keys)) {
        if (/[«»]/.test(v)) problems.push(`en ${ns}:${k} = ${v}`)
        if (/\s—\S[^—]*\S—\s/.test(v)) problems.push(`en ${ns}:${k} (raya) = ${v}`)
      }
    }
    expect(problems).toEqual([])
  })

  it('los textos en español e italiano no llevan comillas inglesas “” ni rectas', () => {
    const problems: string[] = []
    for (const lang of ['es', 'it'] as const) {
      for (const [ns, keys] of Object.entries(all[lang])) {
        for (const [k, v] of Object.entries(keys)) if (/[“”"]/.test(v)) problems.push(`${lang} ${ns}:${k} = ${v}`)
      }
    }
    expect(problems).toEqual([])
  })
})
