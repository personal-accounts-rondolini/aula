// Equipo simulado (`AULA_FAKE_AI=1` y pruebas): cada agente «actúa» llamando a las herramientas REALES con contenido
// preparado (aritmética sencilla), así se recorre de verdad todo el camino —validación, enlaces de «Pruébalo», verificación
// independiente, glosario, simulacro y registro— sin red ni claves. Port de `FakeAgents`/`Fixture` de las pruebas Swift.
import { IDs } from '@engine/base/ids'
import { DEPTHS, type GenerationRequest } from '@engine/pipeline'
import type { AgentScript, AgentTask } from './agents'

type Call = (name: string, args: unknown) => Promise<unknown>
type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)

/** «SKILL_ID: suma» en el prompt (lo ponen los prompts de autor, solucionador y árbitro). */
export function skillIDIn(prompt: string): string | undefined {
  const m = /SKILL_ID: ([a-z0-9-]+)/.exec(prompt)
  return m?.[1]
}

const has = (task: AgentTask, name: string): boolean => task.tools.some((t) => t.name === name)

type FakeLang = 'es' | 'en' | 'it'
const fakeLang = (lang: string): FakeLang => (lang.startsWith('en') ? 'en' : lang.startsWith('it') ? 'it' : 'es')
const pickL = <T,>(l: FakeLang, es: T, en: T, it: T): T => (l === 'en' ? en : l === 'it' ? it : es)

/** Los temas del temario («Suma, resta y fracciones» → tres habilidades); como mucho cuatro. */
export function fakeSkillTitles(request: Pick<GenerationRequest, 'topics' | 'title' | 'language'>): string[] {
  const l = fakeLang(request.language)
  const parts = request.topics.split(/[\n,;·•]|\s+(?:y|and|e)\s+/u).map((s) => s.replace(/^[-*\d.)\s]+/, '').trim()).filter((s) => s.length > 1)
  const unique = [...new Set(parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)))].slice(0, 4)
  if (unique.length >= 2) return unique
  if (unique.length === 1) return [unique[0], pickL(l, `${unique[0]}: práctica`, `${unique[0]}: practice`, `${unique[0]}: pratica`)]
  return pickL(l, ['Fundamentos', 'Práctica'], ['Foundations', 'Practice'], ['Fondamenti', 'Pratica'])
}

/** Ids de las habilidades del plan simulado (en orden). */
function planIDs(request: GenerationRequest): string[] {
  const used: string[] = []
  fakeSkillTitles(request).forEach((t, i) => {
    let id = IDs.slug(t, 32)
    if (used.includes(id)) id = `${id}-${i + 1}`
    used.push(id)
  })
  return used
}

/** La asignatura que pondría el planificador si no la dieron (por el título y los temas; vacía si no se sabe). */
export function fakeSubject(request: Pick<GenerationRequest, 'title' | 'topics' | 'language'>): string {
  const l = fakeLang(request.language)
  const text = `${request.title} ${request.topics}`.normalize('NFKD').replace(/\p{M}+/gu, '').toLowerCase()
  const table: Array<[RegExp, string, string, string]> = [
    [/\b(math\w*|matem\w*|trig\w*|algebra|calculus|calculo|geometr\w*|statistic\w*|estadistica)\b/, 'Mathematics', 'Matemáticas', 'Matematica'],
    [/\b(chem\w*|quimica|chimica)\b/, 'Chemistry', 'Química', 'Chimica'],
    [/\b(physics|fisica)\b/, 'Physics', 'Física', 'Fisica'],
    [/\b(bio\w*|anatom\w*|cell|celula|cellula)\b/, 'Biology', 'Biología', 'Biologia'],
    [/\b(aws|cloud|nube|programming|programacion|programmazione|python|javascript|code|software|computing|informatica)\b/, 'Computing', 'Informática', 'Informatica'],
    [/\b(english|ingles|inglese|spanish|espanol|spagnolo|french|frances|francese|german|aleman|tedesco|italian|italiano|language|idioma|lingua)\b/, 'Languages', 'Idiomas', 'Lingue'],
    [/\b(history|historia|storia)\b/, 'History', 'Historia', 'Storia']
  ]
  const hit = table.find(([re]) => re.test(text))
  return hit ? pickL(l, hit[2], hit[1], hit[3]) : ''
}

function plan(request: GenerationRequest): Obj {
  const titles = fakeSkillTitles(request)
  const ids = planIDs(request)
  const skills = titles.map((t, i) => {
    const s: Obj = { id: ids[i], title: t, objectives: [t], weight: 1, minutes: 15 }
    if (i > 0) s.prerequisites = [ids[0]]
    return s
  })
  const l = fakeLang(request.language)
  const p: Obj = {
    title: request.title, subject: request.subject || fakeSubject(request), language: request.language,
    guidance: pickL(l, 'Pasos cortos y claros.', 'Short, clear steps.', 'Passaggi brevi e chiari.'),
    units: [{ id: 'u1', title: request.title || pickL(l, 'Unidad 1', 'Unit 1', 'Unità 1'), skills }]
  }
  if (request.examDate) p.exam = { title: request.goal || pickL(l, 'Examen', 'Exam', 'Esame'), date: request.examDate.slice(0, 10), duration_minutes: 60, total_points: 100 }
  return p
}

function lesson(title: string, l: FakeLang, minBlocks: number): Obj {
  const extra = Array.from({ length: Math.max(0, minBlocks - 13) }, (_, i) =>
    pickL(l, `Idea ${i + 3}: comprueba cada paso antes de seguir.`, `Idea ${i + 3}: check each step before moving on.`, `Idea ${i + 3}: controlla ogni passaggio prima di proseguire.`)
  )
  // Como pide la guía: primero se explica y se enseña con figuras, luego el ejemplo resuelto y solo después se pregunta.
  return {
    blocks: [
      `# ${title}`,
      pickL(
        l,
        `En esta lección aprenderás **${title}** paso a paso. Sumar es juntar dos cantidades en una sola. Imagina dos montones de fichas: los juntas, las cuentas todas y ese total es la suma. En la recta numérica es un paseo: empiezas en el primer número y das hacia la derecha tantos pasos como diga el segundo. Donde llegues, esa es la respuesta.`,
        `In this lesson you will learn **${title}** step by step. Adding means joining two amounts into one. Picture two piles of counters: push them together and count them all, and that total is the sum. On a number line it is a walk: you start at the first number and take as many steps to the right as the second number says. Wherever you land is the answer.`,
        `In questa lezione imparerai **${title}** passo dopo passo. Sommare significa unire due quantità in una sola. Immagina due mucchietti di gettoni: li unisci, li conti tutti e quel totale è la somma. Sulla retta numerica è una passeggiata: parti dal primo numero e fai verso destra tanti passi quanti ne indica il secondo. Dove arrivi, quella è la risposta.`
      ),
      { type: 'numberline', min: 0, max: 8, points: [{ value: '2', label: '2' }, { value: '5', label: '5', color: 'blue' }], caption: pickL(l, 'Desde 2, tres pasos a la derecha: llegas a 5.', 'From 2, three steps to the right: you land on 5.', 'Da 2, tre passi verso destra: arrivi a 5.') },
      { type: 'callout', kind: 'definition', title: pickL(l, 'Suma', 'Addition', 'Addizione'), md: pickL(l, 'Combinar cantidades.', 'Combining quantities.', 'Unire quantità.') },
      { type: 'math', tex: 'a+b=c', label: pickL(l, 'Suma', 'Addition', 'Addizione') },
      {
        type: 'example',
        problem: pickL(l, 'Calcula $2+3$.', 'Work out $2+3$.', 'Calcola $2+3$.'),
        steps: [
          { md: pickL(l, 'Empieza en 2', 'Start at 2', 'Parti da 2'), note: pickL(l, 'El primer sumando', 'The first addend', 'Il primo addendo') },
          { md: pickL(l, 'Cuenta 3 más: 3, 4, 5', 'Count on 3: 3, 4, 5', 'Conta 3 in più: 3, 4, 5'), note: pickL(l, 'Contar', 'Count on', 'Contare') }
        ],
        answer: '$5$'
      },
      {
        type: 'predict',
        question: pickL(l, '¿Cuánto es 2+2?', 'What is 2+2?', 'Quanto fa 2+2?'),
        options: [
          { md: '4', correct: true, why: pickL(l, 'Suma básica', 'Basic addition', 'Addizione di base') },
          { md: '5', correct: false, why: pickL(l, 'Error de conteo', 'Counting slip', 'Errore di conteggio') }
        ],
        explanation: pickL(l, 'Es 4.', 'It is 4.', 'Fa 4.')
      },
      pickL(l, 'Otra idea: el orden no cambia la suma.', 'Another idea: the order does not change the sum.', 'Un’altra idea: l’ordine degli addendi non cambia la somma.'),
      { type: 'chart', kind: 'bar', title: pickL(l, 'La misma suma en cualquier orden', 'The same sum in either order', 'La stessa somma in qualsiasi ordine'), series: [{ name: pickL(l, 'Suma', 'Sum', 'Somma'), points: [{ label: '2+3', y: 5 }, { label: '3+2', y: 5 }, { label: '4+1', y: 5 }] }] },
      ...extra,
      { type: 'plot', title: pickL(l, 'Sumar 3 a cualquier número', 'Adding 3 to any number', 'Sommare 3 a qualsiasi numero'), xMin: 0, xMax: 6, yMin: 0, yMax: 10, curves: [{ expr: 'x+3', label: 'y = x + 3' }], points: [{ x: '2', y: '5', label: '$(2, 5)$' }] },
      { type: 'callout', kind: 'mistake', md: pickL(l, 'No olvides llevar.', "Don't forget to carry.", 'Non dimenticare il riporto.') },
      { type: 'recap', points: pickL(l, ['Sumar combina', 'Practica'], ['Adding combines', 'Practise'], ['Sommare unisce', 'Esercitati']) }
    ]
  }
}

function exercises(skill: string, count: number, from: number, l: FakeLang): Obj {
  const items: Obj[] = []
  for (let k = from; k < from + count; k++) {
    // ids fijos: repetir la tarea (un repaso) sustituye en vez de duplicar
    const id = `${skill}-e${k - from + 1}`
    switch (k % 3) {
      case 0:
        items.push({ id, question: pickL(l, `¿Cuál es el resultado de ${k}+${k}?`, `What is ${k}+${k}?`, `Qual è il risultato di ${k}+${k}?`), options: [String(k), String(2 * k), String(3 * k)], answer: 'B', level: 2,
          hints: [pickL(l, 'Suma el número consigo mismo', 'Add the number to itself', 'Somma il numero con se stesso')], solution: `${k}+${k}=${2 * k}.`, wrongs: [] })
        break
      case 1:
        items.push({ id, prompt: pickL(l, `Calcula $${k}+10$.`, `Work out $${k}+10$.`, `Calcola $${k}+10$.`), answer: { kind: 'numeric', value: String(k + 10) }, level: 1, hints: [pickL(l, 'Suma', 'Add', 'Somma')],
          solution: `${k}+10=${k + 10}.`, wrongs: [{ input: String(k), why: pickL(l, 'Olvidó sumar 10', 'Forgot to add 10', 'Hai dimenticato di sommare 10') }] })
        break
      default:
        items.push({ id, prompt: pickL(l, `¿Cómo se llama la operación de combinar cantidades (ej. ${k})?`, `What is the operation of combining quantities called (e.g. ${k})?`, `Come si chiama l’operazione di unire due quantità (es. ${k})?`),
          answer: { kind: 'short', accepted: pickL(l, ['suma', 'adición'], ['addition', 'sum'], ['addizione', 'somma']) }, level: 3, hints: [pickL(l, 'Empieza con s', 'It starts with a', 'Inizia con a')], solution: pickL(l, 'Es la suma.', 'It is addition.', 'È l’addizione.') })
    }
  }
  return { exercises: items }
}

function cards(skill: string, count: number, from: number, l: FakeLang): Obj {
  const base = pickL(
    l,
    [{ front: '¿Qué es sumar?', back: 'Combinar' }, { front: '¿Conmutativa?', back: '$a+b=b+a$' }, { front: '¿Neutro?', back: '0' }, { front: '¿Asociativa?', back: '$(a+b)+c=a+(b+c)$' }],
    [{ front: 'What is adding?', back: 'Combining' }, { front: 'Commutative?', back: '$a+b=b+a$' }, { front: 'Identity?', back: '0' }, { front: 'Associative?', back: '$(a+b)+c=a+(b+c)$' }],
    [{ front: 'Cos’è l’addizione?', back: 'Unire' }, { front: 'Commutativa?', back: '$a+b=b+a$' }, { front: 'Elemento neutro?', back: '0' }, { front: 'Associativa?', back: '$(a+b)+c=a+(b+c)$' }]
  )
  const list = Array.from({ length: Math.max(count, base.length) }, (_, i) => {
    const c = i < base.length ? base[i] : { front: pickL(l, `¿Cuánto es ${from + i}+${from + i}?`, `What is ${from + i}+${from + i}?`, `Quanto fa ${from + i}+${from + i}?`), back: String(2 * (from + i)) }
    return { id: `${skill}-c${i + 1}`, ...c }
  })
  return { cards: list }
}

function mistakes(l: FakeLang): Obj {
  return { mistakes: [{ title: pickL(l, 'Olvidar llevarse', 'Forgetting to carry', 'Dimenticare il riporto'), wrong: '$18+5=13$', right: '$18+5=23$', why: pickL(l, 'Se pierden las decenas.', 'The tens are lost.', 'Si perdono le decine.') }] }
}

const glossary = (l: FakeLang): Obj => ({
  entries: pickL(
    l,
    [{ term: 'Suma', definition: 'Operación que combina cantidades.' }, { term: 'Resta', definition: 'Operación inversa de la suma.' }],
    [{ term: 'Addition', definition: 'Operation that combines quantities.' }, { term: 'Subtraction', definition: 'Inverse operation of addition.' }],
    [{ term: 'Addizione', definition: 'Operazione che unisce quantità.' }, { term: 'Sottrazione', definition: 'Operazione inversa dell’addizione.' }]
  )
})

const formulas = (l: FakeLang): Obj => ({
  groups: [{ title: pickL(l, 'Básicas', 'Basics', 'Di base'), items: [{ name: pickL(l, 'Conmutativa', 'Commutative', 'Commutativa'), tex: 'a+b=b+a' }] }]
})

async function blueprint(call: Call, l: FakeLang): Promise<void> {
  const course = await call('get_course', {})
  const ids = isObj(course) && Array.isArray(course.skills) ? course.skills.filter(isObj).map((s) => String(s.id)) : []
  if (!ids.length) return
  const sections = ids.map((id) => ({ title: id, skill_ids: [id], count: 2, points_each: 10 }))
  await call('set_exam_blueprint', { duration_minutes: 60, total_points: sections.length * 20, sections, pass_percent: 50 })
  void l
}

/** Un autor según las herramientas que recibió: la lección, la práctica o la habilidad entera (repaso). */
async function author(task: AgentTask, call: Call, l: FakeLang, request: GenerationRequest): Promise<string> {
  const id = skillIDIn(task.prompt) ?? ''
  const d = DEPTHS[request.depth]
  // cada habilidad con sus propios números (sin enunciados repetidos entre habilidades)
  const from = 1 + Math.max(0, planIDs(request).indexOf(id)) * 20
  const titleOf = async (): Promise<string> => {
    const s = await call('get_skill', { skill_id: id })
    return isObj(s) && typeof s.title === 'string' ? s.title : id
  }
  const lessonTools = has(task, 'write_lesson')
  const practiceTools = has(task, 'add_exercises')
  if (lessonTools) {
    await call('write_lesson', { skill_id: id, ...lesson(await titleOf(), l, d.minLessonBlocks) })
    await call('add_cards', { skill_id: id, ...cards(id, Math.max(5, d.minCards), from, l) })
    await call('set_common_mistakes', { skill_id: id, ...mistakes(l) })
  }
  if (practiceTools) await call('add_exercises', { skill_id: id, ...exercises(id, Math.max(8, d.minExercises), from, l) })
  await call('validate_skill', { skill_id: id, scope: lessonTools && practiceTools ? 'all' : lessonTools ? 'lesson' : 'practice' })
  await call('finish', { summary: pickL(l, `Tema ${id} escrito.`, `Topic ${id} written.`, `Argomento ${id} completato.`) })
  return pickL(l, 'Listo.', 'Done.', 'Fatto.')
}

/** Resuelve de verdad lo que puede (sumas sencillas) a partir del enunciado, sin ver las claves. */
export function solveFake(ex: Obj): string {
  const prompt = typeof ex.prompt === 'string' ? ex.prompt : ''
  const m = /(\d+)\s*\+\s*(\d+)/.exec(prompt)
  const sum = m ? String(Number(m[1]) + Number(m[2])) : ''
  if (ex.kind === 'choice' && Array.isArray(ex.options)) {
    const hit = ex.options.filter(isObj).find((o) => String(o.text).replace(/\$/g, '').trim() === sum)
    return hit ? String(hit.id) : String(isObj(ex.options[0]) ? ex.options[0].id : 'a')
  }
  if (ex.kind === 'short') return /combining/i.test(prompt) ? 'addition' : /unire/i.test(prompt) ? 'addizione' : /combinar/i.test(prompt) ? 'suma' : '?'
  if (ex.kind === 'truefalse') return 'true'
  return sum || '0'
}

async function solver(task: AgentTask, call: Call, l: FakeLang): Promise<string> {
  const id = skillIDIn(task.prompt)
  const list = await call('list_exercises_to_solve', id ? { skill_id: id } : {})
  const items = isObj(list) && Array.isArray(list.exercises) ? list.exercises.filter(isObj) : []
  for (const ex of items) await call('submit_solution', { skill_id: id, exercise_id: ex.id, answer: solveFake(ex), work: pickL(l, 'calculado', 'worked out', 'calcolato') })
  return pickL(l, 'Resuelto.', 'Solved.', 'Risolto.')
}

async function adjudicator(task: AgentTask, call: Call, l: FakeLang): Promise<string> {
  const id = skillIDIn(task.prompt)
  const d = await call('list_disagreements', id ? { skill_id: id } : {})
  const items = isObj(d) && Array.isArray(d.disagreements) ? d.disagreements.filter(isObj) : []
  for (const item of items) {
    const exID = isObj(item.exercise) ? item.exercise.id : item.exercise_id
    await call('resolve_disagreement', { skill_id: id, exercise_id: exID, verdict: 'solver_wrong', note: pickL(l, 'La clave es correcta.', 'The key is correct.', 'La soluzione è corretta.') })
  }
  return pickL(l, 'Arbitraje hecho.', 'Disagreements settled.', 'Discrepanze risolte.')
}

async function reader(task: AgentTask, call: Call, l: FakeLang): Promise<string> {
  const list = await call('list_sources', {})
  const sources = isObj(list) && Array.isArray(list.sources) ? list.sources.filter(isObj) : []
  for (const s of sources) {
    const sid = String(s.id)
    if (!task.prompt.includes('`' + sid + '`')) continue
    await call('save_source_digest', { source_id: sid, kind: 'notes', summary: pickL(l, `Material «${String(s.title ?? sid)}».`, `Material “${String(s.title ?? sid)}”.`, `Materiale «${String(s.title ?? sid)}».`), topics: [String(s.title ?? sid)], formulas: [] })
  }
  return pickL(l, 'Materiales leídos.', 'Materials read.', 'Materiali letti.')
}

async function extender(task: AgentTask, call: Call, l: FakeLang): Promise<string> {
  let id = skillIDIn(task.prompt) ?? /concerns the skill `([^`]+)`/.exec(task.prompt)?.[1]
  if (!id) {
    const course = await call('get_course', {})
    const first = isObj(course) && Array.isArray(course.skills) ? course.skills.find(isObj) : undefined
    id = first ? String(first.id) : undefined
  }
  if (!id) return pickL(l, 'Nada que cambiar.', 'Nothing to change.', 'Nulla da modificare.')
  const s = await call('get_skill', { skill_id: id })
  const existing = isObj(s) && Array.isArray(s.exercises) ? s.exercises.length : 0
  const more = exercises(id, 3, 200 + existing, l)
  // ids nuevos (los asigna la app) para no sustituir los que ya hay
  await call('add_exercises', { skill_id: id, exercises: (more.exercises as Obj[]).map(({ id: _drop, ...rest }) => rest) })
  if (/tarjeta|card|flash|scheda/i.test(task.prompt)) await call('add_cards', { skill_id: id, cards: [{ front: pickL(l, '¿Cuánto es 100+100?', 'What is 100+100?', 'Quanto fa 100+100?'), back: '200' }] })
  await call('validate_skill', { skill_id: id })
  await call('finish', { summary: pickL(l, 'Añadí 3 ejercicios.', 'Added 3 exercises.', 'Aggiunti 3 esercizi.') })
  return pickL(l, 'Añadí 3 ejercicios.', 'Added 3 exercises.', 'Aggiunti 3 esercizi.')
}

/** El guion del equipo simulado para una ejecución. `delayMs` hace que los agentes se solapen (el monitor se ve trabajar). */
export function fakeTeamScript(request: GenerationRequest, opts: { delayMs?: number } = {}): AgentScript {
  const l = fakeLang(request.language)
  const pause = (): Promise<void> => (opts.delayMs ? new Promise((r) => setTimeout(r, opts.delayMs)) : Promise.resolve())
  return async (task, call) => {
    await pause()
    switch (task.role) {
      case 'planner':
        if (has(task, 'note_progress')) await call('note_progress', { message: pickL(l, 'Diseñando el curso', 'Designing the course', 'Progettazione del corso') })
        await call('set_course_plan', plan(request))
        return pickL(l, 'Plan listo.', 'Plan ready.', 'Piano pronto.')
      case 'reader': return reader(task, call, l)
      case 'gatherer': return pickL(l, 'No encontré nada.', 'Nothing found.', 'Nessun risultato trovato.')
      case 'author': {
        const r = await author(task, call, l, request)
        await pause()
        return r
      }
      case 'crossCutting':
        if (task.prompt.includes('# Task: GLOSSARY (team mode')) { await call('set_glossary', glossary(l)); return pickL(l, 'Glosario listo.', 'Glossary ready.', 'Glossario pronto.') }
        if (task.prompt.includes('FORMULA SHEET and MOCK-EXAM BLUEPRINT (team mode')) { await call('set_formula_sheet', formulas(l)); await blueprint(call, l); return pickL(l, 'Fórmulas y simulacro listos.', 'Formula sheet and mock exam ready.', 'Formulario e simulazione pronti.') }
        await call('set_glossary', glossary(l)); await call('set_formula_sheet', formulas(l)); await blueprint(call, l)
        return pickL(l, 'Listo.', 'Done.', 'Fatto.')
      case 'verifier': return solver(task, call, l)
      case 'adjudicator': return adjudicator(task, call, l)
      case 'extender': return extender(task, call, l)
      default: return ''
    }
  }
}
