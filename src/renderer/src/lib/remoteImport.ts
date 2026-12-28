// Subida e importación de cursos (.aulapack) desde una sesión web propietaria del servidor remoto.
import { toast } from '@renderer/design'
import { api } from './api'

export const IMPORT_COURSE_EVENT = 'aula:import-course'

export type RemoteImportResult =
  | { status: 'imported'; id: string }
  | { status: 'duplicate'; uploadId: string; existing: { id: string; title: string } }

function hex32(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Sube un archivo `.aulapack` al almacenamiento temporal del servidor y devuelve su `uploadId`. */
export async function uploadRemotePack(file: File): Promise<string> {
  const uploadId = hex32()
  const name = file.name || 'course.aulapack'
  const res = await fetch(`/upload/${uploadId}`, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: {
      'content-type': 'application/octet-stream',
      'x-aula-filename': encodeURIComponent(name)
    },
    body: file
  })
  if (res.status === 401) {
    if (typeof location !== 'undefined' && location.pathname !== '/pair') location.replace('/pair')
    throw new Error(`HTTP ${res.status}`)
  }
  if (!res.ok) {
    let message = `HTTP ${res.status}`
    try {
      const data = (await res.json()) as { error?: { message?: string } }
      if (data?.error?.message) message = data.error.message
    } catch { /* sin cuerpo JSON */ }
    throw new Error(message)
  }
  return uploadId
}

/** Ejecuta la importación de un `.aulapack` ya subido; si ya existe un curso equivalente, devuelve `status: 'duplicate'`. */
export async function importRemotePack(uploadId: string, ifDuplicate?: 'keepBoth' | 'replace'): Promise<RemoteImportResult> {
  const res = await fetch('/import/course', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(ifDuplicate ? { uploadId, ifDuplicate } : { uploadId })
  })
  if (res.status === 401) {
    if (typeof location !== 'undefined' && location.pathname !== '/pair') location.replace('/pair')
    throw new Error(`HTTP ${res.status}`)
  }
  if (res.status === 409) {
    const data = (await res.json()) as { duplicate?: { id: string; title: string } }
    if (!data?.duplicate) throw new Error('HTTP 409')
    return { status: 'duplicate', uploadId, existing: data.duplicate }
  }
  if (!res.ok) {
    let message = `HTTP ${res.status}`
    try {
      const data = (await res.json()) as { error?: { message?: string } }
      if (data?.error?.message) message = data.error.message
    } catch { /* sin cuerpo JSON */ }
    throw new Error(message)
  }
  const data = (await res.json()) as { id?: string }
  if (!data?.id) throw new Error('Invalid import response')
  return { status: 'imported', id: data.id }
}

/** Lanza la importación de un curso tanto en ventana de escritorio como en navegador web propietario. */
export function triggerCourseImport(onImported?: (id: string) => void): void {
  if (api.remote) {
    window.dispatchEvent(new Event(IMPORT_COURSE_EVENT))
    return
  }
  void (api.invoke as unknown as (m: string) => Promise<{ id?: string } | null>)('courses.import')
    .then((r) => {
      if (r?.id) onImported?.(r.id)
    })
    .catch((e: unknown) => toast.error(e instanceof Error ? e.message : String(e)))
}
