// Descarga de exportaciones (.aulapack / backup .zip) desde una sesión web propietaria del servidor remoto.

function parseFilename(header: string | null, fallback: string): string {
  if (!header) return fallback
  const utf8 = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(header)
  if (utf8?.[1]) {
    try { return decodeURIComponent(utf8[1].trim().replace(/^["']|["']$/g, '')) || fallback } catch { /* formato inválido */ }
  }
  const quoted = /filename\s*=\s*"([^"]+)"/i.exec(header) ?? /filename\s*=\s*([^;]+)/i.exec(header)
  const name = quoted?.[1]?.trim().replace(/^["']|["']$/g, '')
  return name || fallback
}

/** Solicita la exportación al servidor remoto y dispara la descarga directa en el navegador. */
export async function downloadRemoteExport(
  endpoint: '/export/course' | '/export/all',
  payload: Record<string, unknown>,
  fallbackName: string
): Promise<string> {
  const res = await fetch(endpoint, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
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
  const filename = parseFilename(res.headers.get('content-disposition'), fallbackName)
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  return filename
}
