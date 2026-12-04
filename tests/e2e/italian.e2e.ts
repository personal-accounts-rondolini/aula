// Verifica E2E completa della lingua italiana (it-IT): cambio dal selettore lingua con persistenza al riavvio, assenza
// di spagnolo in tutte le schermate demo, flusso chat con IA simulada e creazione corso/quiz/calendario in italiano.
import { test, expect, type Page } from 'playwright/test'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { go, homeWithDemoCourse, launch, readJSON } from './helpers'

/** Parole spagnole inequivocabili che non devono mai apparire quando la UI è in italiano. */
const SPANISH = /(?<!\p{L})(ajustes|asignación|añadir|aquí|ayuda|búsqueda|carpeta|configuración|crear|cuestionario|cuándo|después|dónde|ejercicios?|empezar|enlace|entonces|errores|está|estudiar|examen|exámenes|fichas|fórmulas|glosario|guardar|habilidad|hacer|hecho|herramientas?|hoy|idioma|inglés|lección|lecciones|listo|mañana|matemáticas|materiales|novedades|pasos|preguntas?|práctica|prueba|qué|química|repaso|respuesta|semana|simulada|simulacro|también|tarjetas?|todavía|título|ya)(?!\p{L})|[¿¡]/iu
/** Nomi propri della lingua ammessi nei selettori. */
const ALLOWED = /^(Español|English|Italiano)$/

async function visibleText(page: Page): Promise<string[]> {
  const lines = await page.evaluate(`(() => {
    const out = document.body.innerText.split('\\n')
    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach((e) => {
      for (const a of ['placeholder', 'title', 'aria-label']) { const v = e.getAttribute(a); if (v) out.push(v) }
    })
    return out
  })()`) as string[]
  return lines.map((l) => l.trim()).filter(Boolean)
}

async function spanishOn(page: Page, screen: string): Promise<string[]> {
  return (await visibleText(page)).filter((l) => !ALLOWED.test(l) && SPANISH.test(l)).map((l) => `${screen}: ${l.slice(0, 140)}`)
}

const C = 'exam-2-math112'
const SCREENS: Array<[string, Record<string, unknown>]> = [
  ['home', { name: 'home' }],
  ['course', { name: 'course', id: C }],
  ['course-learn', { name: 'course', id: C, tab: 'learn' }],
  ['course-review', { name: 'course', id: C, tab: 'review' }],
  ['course-exam', { name: 'course', id: C, tab: 'exam' }],
  ['course-practice', { name: 'course', id: C, tab: 'practice' }],
  ['course-reference', { name: 'course', id: C, tab: 'reference' }],
  ['course-materials', { name: 'course', id: C, tab: 'materials' }],
  ['course-mistakes', { name: 'course', id: C, tab: 'mistakes' }],
  ['study-learn', { name: 'study', id: C, mode: 'learn', skill: 'reference-angles' }],
  ['study-practice', { name: 'study', id: C, mode: 'practice' }],
  ['study-cards', { name: 'study', id: C, mode: 'cards' }],
  ['study-exam', { name: 'study', id: C, mode: 'exam' }],
  ['calendar', { name: 'calendar' }],
  ['calendar-week', { name: 'calendar', view: 'week' }],
  ['chat', { name: 'chat' }],
  ['create', { name: 'create' }],
  ['tools', { name: 'tools' }],
  ['tool-chemistry', { name: 'tools', tool: 'chemistry' }],
  ['tool-molecules', { name: 'tools', tool: 'molecules' }],
  ['tool-physics', { name: 'tools', tool: 'physics' }],
  ['tool-formulas', { name: 'tools', tool: 'formulas' }],
  ['stats', { name: 'stats' }],
  ['documents', { name: 'documents' }],
  ['inbox', { name: 'inbox' }],
  ['settings', { name: 'settings' }],
  ['settings-platforms', { name: 'settings', section: 'platforms' }]
]

function italianHome(language: 'it' | 'es' = 'it'): string {
  const home = homeWithDemoCourse()
  writeFileSync(join(home, 'settings.json'), JSON.stringify({ version: 2, onboarded: true, general: { language, name: 'Maya' } }))
  return home
}

const DEMO = { AULA_DEMO: '1', AULA_SEED: 'demo', AULA_FAKE_AI_DELAY_MS: '5', AULA_FAKE_TEAM_DELAY_MS: '20' }

test('con impostazione "system" su sistema it-IT, Aula riconosce automaticamente la lingua italiana', async () => {
  test.setTimeout(120_000)
  const home = homeWithDemoCourse()
  const { app, page } = await launch({
    home,
    env: { ...DEMO, LANG: 'it_IT.UTF-8', LC_ALL: 'it_IT.UTF-8', LANGUAGE: 'it_IT' }
  })
  await go(page, { name: 'settings' })
  await expect(page.getByText('Impostazioni').first()).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Lingua di Aula').first()).toBeVisible()
  await expect(page.getByRole('button', { name: /Lingua di Aula/i })).toContainText('Quella del sistema')
  await app.close()
})

test('selezionando Italiano nelle Impostazioni la lingua cambia subito e persiste al riavvio', async () => {
  test.setTimeout(180_000)
  const home = italianHome('es')
  const first = await launch({ home, env: DEMO })
  await go(first.page, { name: 'settings' })
  await expect(first.page.getByText('Ajustes').first()).toBeVisible()
  await first.page.getByRole('button', { name: /Idioma de Aula/i }).click()
  await first.page.getByRole('option', { name: 'Italiano' }).click()
  await expect(first.page.getByText('Impostazioni').first()).toBeVisible({ timeout: 15_000 })
  await expect(first.page.getByText('Lingua di Aula').first()).toBeVisible()
  await first.page.waitForTimeout(400)
  await first.app.close()

  const saved = readJSON<{ general?: { language?: string } }>(join(home, 'settings.json'))
  expect(saved.general?.language).toBe('it')

  const second = await launch({ home, env: DEMO })
  await go(second.page, { name: 'settings' })
  await expect(second.page.getByText('Impostazioni').first()).toBeVisible({ timeout: 15_000 })
  await expect(second.page.getByText('Lingua di Aula').first()).toBeVisible()
  await second.app.close()
})

test('con la UI in italiano, nessuna schermata demo mostra testi in spagnolo', async () => {
  test.setTimeout(240_000)
  const { app, page } = await launch({ home: italianHome('it'), env: DEMO })
  const found: string[] = []
  for (const [name, route] of SCREENS) {
    await go(page, route)
    await page.waitForTimeout(700)
    found.push(...(await spanishOn(page, name)))
  }
  expect(found).toEqual([])
  await app.close()
})

test('la IA simulata registra l’esame con il tuo OK, offre il corso e genera un quiz in italiano', async () => {
  test.setTimeout(180_000)
  const { app, page } = await launch({ home: italianHome('it'), env: DEMO })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await go(page, { name: 'chat' })
  const box = page.getByRole('textbox', { name: 'Scrivi ad Aula…' })
  await box.fill('Ho un esame di inglese lunedì alle 10')
  await box.press('Enter')

  const add = page.getByRole('button', { name: 'Aggiungi', exact: true })
  await expect(add).toBeVisible({ timeout: 30_000 })
  await expect(page.getByText('Aggiungi al calendario')).toBeVisible()
  await expect(page.getByText('Esame di inglese').first()).toBeVisible()
  await expect(page.locator('[data-studyset="quiz"]')).toHaveCount(0)
  await add.click()
  await page.getByRole('button', { name: 'Sì, preparalo' }).click({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Crea il corso' }).click({ timeout: 30_000 })
  await expect(page.locator('[data-role="assistant"]').last()).toContainText('è nel tuo calendario e sto già preparando il corso', { timeout: 30_000 })

  await box.fill('Fammi un quiz sui valori esatti')
  await box.press('Enter')
  await expect(page.getByText('Valori esatti · 3 domande').first()).toBeVisible({ timeout: 30_000 })
  expect(await spanishOn(page, 'chat')).toEqual([])
  expect(errors).toEqual([])
  await app.close()
})

test('nuovo corso senza materiali: monitor del team e materia in italiano e senza «Matematica» di riempimento', async () => {
  test.setTimeout(180_000)
  const { app, page } = await launch({ home: italianHome('it'), env: DEMO })
  await go(page, { name: 'create', prefill: { title: 'AWS Cloud Practitioner' } })
  await page.getByRole('button', { name: /Crea corso/ }).first().click()
  await expect(page.getByText('Il tuo corso è pronto')).toBeVisible({ timeout: 90_000 })
  await page.waitForTimeout(800)
  expect(await spanishOn(page, 'run')).toEqual([])
  const body = await page.locator('body').innerText()
  expect(body).not.toContain('aula-fake')
  await page.getByRole('button', { name: 'Altre sezioni', exact: true }).first().click()
  await page.getByRole('menuitem', { name: 'Espandi la barra' }).click()
  const sidebarCourse = page.locator('nav, aside').getByText('AWS Cloud Practitioner').first()
  await expect(sidebarCourse).toBeVisible()
  expect(await page.locator('body').innerText()).not.toMatch(/AWS Cloud Practitioner\s*\n\s*Matematica/)
  await app.close()
})
