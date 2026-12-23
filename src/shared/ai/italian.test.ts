// Verifica del supporto completo alla lingua italiana nei moduli condivisi, nel motore e nei servizi principali.
import { afterEach, describe, expect, it } from 'vitest'
import { AppLanguage } from '@engine/base/language'
import { applyEngineLanguage, engineLanguage } from '@engine/language'
import { calendarLanguage, readableRecurrence, recurrenceSummary, weeklyRule } from '@engine/calendar/rrule'
import { gradeAnswer } from '@engine/grading/grader'
import { L as gradeL, listText as gradeListText } from '@engine/grading/messages'
import { Input } from '@engine/grading/types'
import { freshMastery, MasteryModel } from '@engine/learn/mastery'
import { ReadinessEstimator, readinessLabelText } from '@engine/learn/readiness'
import { dailyPlan, planSkill, StudyPlanner } from '@engine/learn/studyPlanner'
import {
  fakeAnswer, fakeCodeAnswer, fakeCourseTitle, fakeCourseWrapUp, fakeEvent, fakeEventWrapUp,
  fakeFlashcardsArgs, fakeHint, fakeIntent, fakeIntro, fakeQuizArgs
} from '@main/services/assistant/fakeScripts'
import { docLang, listText as docListText, longDate, pointsText, printWords } from '@main/services/documents/words'
import { L as ingestL, setIngestLanguage } from '@main/services/ingest/messages'
import { fakeSkillTitles, fakeSubject, fakeTeamScript, solveFake } from '@main/services/pipeline/fakeTeam'
import { applyUILanguage } from '@main/services/settings/uiLanguage'
import { SimulationPresets } from '@shared/schema/simulationPresets'
import { setAILocale, tr } from './i18n'
import { IT_TR } from './it-catalog'

afterEach(() => {
  applyEngineLanguage('es', 'es-ES')
  applyUILanguage('es', 'es-ES')
  setIngestLanguage('es')
  setAILocale('es')
})

describe('localizzazione italiana trasversale', () => {
  it('lingua del motore, liste e catalogo tr()/IT_TR senza virgolette inglesi', () => {
    expect(engineLanguage('it-IT')).toBe('it')
    expect(engineLanguage('it_CH')).toBe('it')
    expect(applyEngineLanguage('it-IT')).toBe('it')
    applyUILanguage('it', 'it-IT')
    expect(AppLanguage.list(['Matematica', 'Fisica', 'Chimica'])).toBe('Matematica, Fisica e Chimica')

    expect(tr('Hola', 'Hello', 'Ciao')).toBe('Ciao')
    expect(tr('(Sin título)', '(Untitled)')).toBe('(Senza titolo)')
    expect(tr('Hola', 'Hello', '你好')).toBe('Hello')
    expect(tr('Hola', 'Hello', '你好', 'Ciao')).toBe('Ciao')
    setAILocale('zh-CN')
    expect(tr('Hola', 'Hello', '你好')).toBe('你好')
    expect(tr('Hola', 'Hello', 'Ciao')).toBe('Hello')
    expect(tr('Hola', 'Hello', '你好', 'Ciao')).toBe('你好')
    setAILocale('es')
    expect(tr('Hola', 'Hello', '你好', 'Ciao')).toBe('Hola')
    setAILocale('en')
    expect(tr('Hola', 'Hello', '你好', 'Ciao')).toBe('Hello')
    setAILocale('it')
    expect(Object.keys(IT_TR).length).toBeGreaterThan(800)
    for (const [k, v] of Object.entries(IT_TR)) {
      expect(v, k).not.toMatch(/[“”"]/)
    }
  })

  it('calendario RRULE e documenti in italiano', () => {
    expect(calendarLanguage('it-IT')).toBe('it')
    const rule = weeklyRule([2, 4], { interval: 2 })
    expect(readableRecurrence(rule, { language: 'it' })).toContain('Ogni 2 settimane')
    expect(recurrenceSummary(rule, { language: 'it' })).not.toBe('')

    expect(docLang('it-IT')).toBe('it')
    expect(printWords('it')).toMatchObject({ name: 'Nome', date: 'Data', exam: 'Esame' })
    expect(printWords('es')).toMatchObject({ name: 'Nombre', date: 'Fecha', exam: 'Examen' })
    expect(pointsText(1, 'it')).toBe('1 punto')
    expect(pointsText(3, 'it')).toBe('3 punti')
    expect(docListText(['Analisi', 'Fisica'], 'it')).toBe('Analisi e Fisica')
    expect(longDate('2026-10-14T10:00:00Z', 'it').toLowerCase()).toContain('ottobre')
  })

  it('preset di simulazione e messaggi di ingest in italiano', () => {
    setAILocale('it')
    expect(SimulationPresets.canonical('moto parabolico')).toBe('projectile')
    const pend = SimulationPresets.make('pendolo')
    expect(pend).toBeDefined()
    expect(pend?.title).toBe('Pendolo semplice')

    setIngestLanguage('it-IT')
    expect(ingestL('Abriendo el PDF…')).toBe('Apertura del PDF…')
    expect(ingestL('%lld páginas escaneadas se leyeron con poca confianza: revisa su texto.', 1)).toContain('1 pagina scansionata')
    expect(ingestL('%lld páginas escaneadas se leyeron con poca confianza: revisa su texto.', 3)).toContain('3 pagine scansionate')
  })

  it('valutazione risposte (grading) e pianificazione dello studio (learn) in italiano', () => {
    expect(gradeL('it', 'Bien', 'Good', 'Bene')).toBe('Bene')
    expect(gradeListText(['a', 'b', 'c'], 'it')).toBe('a, b e c')
    const emptyRes = gradeAnswer({ kind: 'short', accepted: ['42'], keywords: [], exact: true, typoTolerance: false, aiGrade: false }, Input.none(), [], 'it')
    expect(emptyRes.status).toBe('invalid')
    expect(emptyRes.feedback[0]?.markdown).toBe('Scrivi o scegli prima una risposta.')
    const res = gradeAnswer(
      { kind: 'choice', multi: false, shuffle: false, options: [{ id: 'a', md: 'Due', correct: true }, { id: 'b', md: 'Tre', correct: false }] },
      Input.choice(['b']),
      [],
      'it'
    )
    expect(res.status).toBe('incorrect')
    expect(res.feedback[0]?.markdown).toBe('«Tre» non è corretta.')

    const empty = ReadinessEstimator.estimate([], new MasteryModel(), new Date('2026-10-07T09:00:00Z'), { lang: 'it' })
    expect(empty.label).toBe('Ancora nessun dato')
    expect(readinessLabelText('ready', { lang: 'it' })).toBe('Pronto')

    expect(StudyPlanner.pointsText(7.5, true)).toBe('7,5')
    expect(StudyPlanner.pointsText(12.3, true)).toBe('12')
    const now = new Date('2026-10-07T09:00:00Z')
    const plan = dailyPlan(
      {
        now,
        examDate: new Date('2026-10-12T08:00:00Z'),
        minutesAvailable: 45,
        skills: [planSkill({ id: 's1', title: 'Limiti', weight: 100, mastery: freshMastery() })],
        dueCards: 3,
        dueMistakes: 1,
        hasDiagnostic: true,
        mockExamsDone: 0
      },
      { lang: 'it', timeZone: 'Europe/Rome' }
    )
    expect(plan.length).toBeGreaterThan(0)
    expect(plan.some((p) => /Ripass|Schede|Errori|Limiti|Studia/i.test(p.reason))).toBe(true)
  })

  it('IA simulata (fakeScripts) e team simulato (fakeTeam) rispondono in italiano', () => {
    applyUILanguage('it', 'it-IT')
    expect(fakeIntent('Ho un esame di inglese lunedì alle 10')).toBe('event')
    expect(fakeIntent('Fammi un quiz sui valori esatti')).toBe('quiz')
    expect(fakeIntent('Preparami un corso di chimica organica')).toBe('course')
    expect(fakeIntent('Creame delle schede sul seno')).toBe('flashcards')
    expect(fakeIntent('Spiegami il mio errore')).toBe('mistake')
    expect(fakeIntent('Mostrami un codice Python')).toBe('code')

    const ev = fakeEvent('Ho un esame di matematica giovedì alle 10', new Date('2026-10-12T08:00:00'))
    expect(ev).toMatchObject({ title: 'Esame di matematica', subject: 'Matematica', kind: 'exam' })
    expect(fakeCourseTitle('Preparami un corso di analisi matematica')).toBe('Analisi matematica')

    const quiz = JSON.parse(fakeQuizArgs(true)) as { title: string; exercises: Array<{ prompt: string }> }
    expect(quiz.title).toBe('Valori esatti · 3 domande')
    expect(quiz.exercises[0].prompt).toMatch(/valore esatto/i)
    expect(fakeFlashcardsArgs(true)).not.toMatch(/[¿¡]/)
    expect(fakeIntro('quiz')).not.toMatch(/[¿¡]/)
    expect(fakeAnswer('Ciao', 0)).not.toMatch(/[¿¡]/)
    expect(fakeCodeAnswer()).not.toMatch(/[¿¡]/)
    expect(fakeHint(['Suggerimento di prova'])).toContain('Suggerimento di prova')
    expect(fakeEventWrapUp({ added: true, title: 'Esame di matematica', course: 'created' })).toContain('calendario')
    expect(fakeCourseWrapUp('Analisi', 'created')).toContain('Analisi')

    const titles = fakeSkillTitles({ title: 'Reti neurali', topics: 'Backprop, Ottimizzazione', language: 'it' })
    expect(titles.length).toBeGreaterThan(0)
    expect(fakeSubject({ title: 'AWS Cloud Practitioner', topics: '', language: 'it' })).toBe('Informatica')
    expect(fakeSubject({ title: 'Corso libero', topics: '', language: 'it' })).toBe('')
    expect(solveFake({ kind: 'choice', prompt: 'Quanto fa 2 + 3?', options: [{ id: 'a', text: '5' }, { id: 'b', text: '4' }] })).toBe('a')
    expect(solveFake({ kind: 'short', prompt: 'Quale operazione serve per unire due quantità?' })).toBe('addizione')

    const script = fakeTeamScript({ title: 'Trigonometria', language: 'it', topics: 'Angoli', kind: 'full' } as never)
    expect(script).toBeTypeOf('function')
  })
})
