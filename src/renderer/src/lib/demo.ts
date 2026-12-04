// Modo demostración (solo desarrollo y capturas: la app se abre con ?demo=1 cuando AULA_DEMO=1).
// Si el proceso principal aún no ofrece un dato, la interfaz usa estos ejemplos para poder diseñarse y revisarse.
import type { Pack } from '@shared/schema/pack'
import i18n from '@renderer/i18n'

/** Un texto de los datos de ejemplo en el idioma de la interfaz (son contenido, no interfaz: van aquí y no en los JSON). */
export function demoText(es: string, en: string, it?: string): string {
  const lang = i18n.language ?? 'es'
  if (lang.startsWith('en')) return en
  if (lang.startsWith('it')) return it ?? en
  return es
}

// se lee una vez, al cargar: luego la dirección se reescribe al navegar (App.tsx deja solo la ruta) y, al pasar por Ajustes o
// Nuevo curso, «?demo=1» se perdía y la demostración cambiaba a medias (otro «Hoy», el curso marcado como ejemplo)
const DEMO = typeof location !== 'undefined' && new URLSearchParams(location.search).has('demo')

// las capturas y el vídeo del App Store (la app de depuración abre la demostración con «storeshots=1»): el aviso de la IA de
// la demostración se da por visto, porque el material de la tienda no puede nombrar a los proveedores
const STORE_SHOTS = DEMO && new URLSearchParams(location.search).has('storeshots')

/** ¿La demostración de las capturas del App Store? */
export function isStoreShots(): boolean {
  return STORE_SHOTS
}

export function isDemo(): boolean {
  return DEMO
}

/** La demostración en un dispositivo (`remote`: la página llega por la red, la sirve la app grabada o su grabación): el curso
 *  viene del servidor, pero lo que se estudia no se guarda allí (el progreso, el simulacro: en memoria, con el motor). */
export function isDeviceDemo(remote: boolean): boolean {
  return DEMO && remote
}

function synthetic(id: string, title: string, subject: string, icon: string, hue: number, units: [string, string[]][]): Pack {
  const now = new Date().toISOString()
  const skills = units.flatMap(([, s], ui) =>
    s.map((t, i) => ({
      id: `${id}-s${ui}-${i}`,
      unit: `u${ui + 1}`,
      title: t,
      summary: '',
      objectives: [],
      prerequisites: [],
      weight: 10,
      minutes: 20,
      order: ui * 10 + i,
      status: 'ready' as const,
      counts: { lessonBlocks: 8, exercises: 10, templates: 1, cards: 6, decks: 0 }
    }))
  )
  return {
    schema: 1, id, title, subject, language: demoText('es', 'en', 'it'), icon, hue, created: now, updated: now,
    units: units.map(([t], ui) => ({ id: `u${ui + 1}`, title: t, skillIDs: skills.filter((s) => s.unit === `u${ui + 1}`).map((s) => s.id) })),
    skills, glossary: [], formulaSheet: [], sources: [], generation: []
  } as unknown as Pack
}

let cache: Pack[] | null = null
let cacheLang = ''
export async function demoPacks(): Promise<Pack[]> {
  const lang = demoText('es', 'en', 'it')
  if (cache && cacheLang === lang) return cache
  cacheLang = lang
  const trig = (await import('../../../../resources/demo-course/Packs/exam-2-math112/pack.json')).default as unknown as Pack
  const d = (n: number) => {
    const x = new Date()
    x.setDate(x.getDate() + n)
    x.setHours(9, 0, 0, 0)
    return x.toISOString()
  }
  const L = demoText
  cache = [
    { ...trig, exam: { ...(trig.exam ?? { title: 'Exam' }), date: d(3) } },
    { ...synthetic('demo-quimica', L('Química general', 'General Chemistry', 'Chimica generale'), L('Química', 'Chemistry', 'Chimica'), 'chemistry', 0.38, [[L('Átomos y moles', 'Atoms and moles', 'Atomi e moli'), [L('Masa molar', 'Molar mass', 'Massa molare'), L('El mol y Avogadro', 'The mole and Avogadro', 'La mole e Avogadro')]], [L('Reacciones', 'Reactions', 'Reazioni'), [L('Balanceo de ecuaciones', 'Balancing equations', 'Bilanciamento delle equazioni'), L('Estequiometría', 'Stoichiometry', 'Stechiometria'), L('Reactivo limitante', 'Limiting reagent', 'Reagente limitante')]]]), exam: { title: L('Examen final', 'Final exam', 'Esame finale'), date: d(9) } },
    { ...synthetic('demo-ingles', L('Inglés B2', 'Spanish B1', 'Inglese B2'), L('Idiomas', 'Languages', 'Lingue'), L('english', 'spanish', 'english'), 0.93, lang === 'en' ? [['Gramática', ['Ser y estar', 'El subjuntivo']], ['Conversación', ['Describir fotos', 'Dar tu opinión']]] : [['Grammar', ['Phrasal verbs', 'Conditionals']], ['Speaking', ['Describing pictures', 'Giving opinions']]]), exam: { title: L('Speaking test', 'Oral exam', 'Prova orale'), date: d(16) } },
    synthetic('demo-biologia', L('Biología celular', 'Cell Biology', 'Biologia cellulare'), L('Biología', 'Biology', 'Biologia'), 'biology', 0.5, [[L('La célula', 'The cell', 'La cellula'), [L('Membrana y transporte', 'Membrane and transport', 'Membrana e trasporto'), L('Orgánulos', 'Organelles', 'Organuli')]], [L('División', 'Division', 'Divisione'), ['Mitosis', 'Meiosis']]])
  ]
  return cache
}
