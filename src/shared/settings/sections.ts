// Nombres de las secciones de Ajustes, en una sola fuente: los mismos textos que `settings.json → <sección>.title` (es/en).
// Los usan los mensajes del proceso principal, los prompts y las pruebas de los textos, para que «Ajustes → …» lleve
// siempre a una sección que existe. Si cambias un título en settings.json, cámbialo aquí (lo comprueba una prueba).
import { aiLocale, type AILocale } from '../ai/i18n'

export type SettingsSection = 'ai' | 'platforms' | 'memory' | 'data' | 'about' | 'appearance' | 'general' | 'persistent' | 'devices'

export const SETTINGS_TITLE: Record<AILocale, string> = { es: 'Ajustes', en: 'Settings', it: 'Impostazioni' }

export const SETTINGS_SECTION_NAMES: Record<SettingsSection, Record<AILocale, string>> = {
  ai: { es: 'Tu IA', en: 'Your AI', it: 'La tua IA' },
  platforms: { es: 'Tus plataformas', en: 'Your platforms', it: 'Le tue piattaforme' },
  memory: { es: 'Lo que Aula recuerda', en: 'What Aula remembers', it: 'Cosa ricorda Aula' },
  data: { es: 'Privacidad y datos', en: 'Privacy and data', it: 'Privacy e dati' },
  about: { es: 'Acerca de Aula', en: 'About Aula', it: 'Informazioni su Aula' },
  appearance: { es: 'Apariencia', en: 'Appearance', it: 'Aspetto' },
  general: { es: 'Idioma y avisos', en: 'Language and reminders', it: 'Lingua e promemoria' },
  persistent: { es: 'Aula siempre activa', en: 'Aula always on', it: 'Aula sempre attiva' },
  devices: { es: 'Aula en tus dispositivos', en: 'Aula on your devices', it: 'Aula sui tuoi dispositivi' }
}

/** «Ajustes → Tu IA» / «Settings → Your AI» / «Impostazioni → La tua IA» (en el idioma de la interfaz si no se indica otro). */
export function settingsPath(section: SettingsSection, lang: AILocale = aiLocale()): string {
  return `${SETTINGS_TITLE[lang]} → ${SETTINGS_SECTION_NAMES[section][lang]}`
}

/** Las versiones de la ruta, para escribir mensajes con `tr(…)`. */
export function settingsPaths(section: SettingsSection): { es: string; en: string; it: string } {
  return { es: settingsPath(section, 'es'), en: settingsPath(section, 'en'), it: settingsPath(section, 'it') }
}
