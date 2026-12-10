// Pruebas del store de inicio de sesión con OpenCode Console (código de dispositivo, abrir navegador solo en escritorio, cancelar y errores).
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { IDLE_OPENCODE_LOGIN, applyOpenCodeLoginEvent, useOpenCodeLogin } from './opencodeLogin'

type Listener = (p: unknown) => void

function fakeBridge(remote = false) {
  const listeners = new Map<string, Set<Listener>>()
  const calls: Array<{ method: string; args: unknown }> = []
  let settle: ((r: { ok: true; value: unknown } | { ok: false; error: { message: string; code: string } }) => void) | undefined
  const bridge = {
    platform: 'darwin',
    remote,
    pathForFile: () => '',
    on: (event: string, fn: Listener) => {
      if (!listeners.has(event)) listeners.set(event, new Set())
      listeners.get(event)!.add(fn)
      return () => listeners.get(event)!.delete(fn)
    },
    invoke: (method: string, args: unknown) => {
      calls.push({ method, args })
      if (method === 'ai.opencodeLogin') return new Promise((r) => { settle = r })
      if (method === 'ai.opencodeLoginCancel') {
        settle?.({ ok: false, error: { message: 'Cancelled', code: 'cancelled' } })
        return Promise.resolve({ ok: true, value: undefined })
      }
      return Promise.resolve({ ok: true, value: {} })
    }
  }
  return {
    bridge,
    calls,
    emit: (event: string, payload: unknown) => listeners.get(event)?.forEach((fn) => fn(payload)),
    listening: (event: string) => listeners.get(event)?.size ?? 0,
    finish: () => settle?.({ ok: true, value: { connected: true, email: 'a@example.com' } }),
    fail: (message: string, code = 'internal') => settle?.({ ok: false, error: { message, code } })
  }
}

const g = globalThis as unknown as { window?: { aula?: unknown } }
let fake: ReturnType<typeof fakeBridge>

beforeEach(() => {
  fake = fakeBridge(false)
  g.window = { aula: fake.bridge }
  useOpenCodeLogin.setState({ ...IDLE_OPENCODE_LOGIN, connected: 0 })
})
afterEach(() => {
  delete g.window
})

describe('applyOpenCodeLoginEvent', () => {
  it('actualiza código y URL solo cuando hay un inicio en marcha', () => {
    expect(applyOpenCodeLoginEvent(IDLE_OPENCODE_LOGIN, { type: 'deviceCode', url: 'https://opencode.ai/console/device', code: 'ABCD-1234' })).toBe(IDLE_OPENCODE_LOGIN)
    const active = { ...IDLE_OPENCODE_LOGIN, phase: 'starting' as const }
    expect(applyOpenCodeLoginEvent(active, { type: 'deviceCode', url: 'https://opencode.ai/console/device?user_code=ABCD-1234', code: 'ABCD-1234' })).toEqual({
      phase: 'device',
      url: 'https://opencode.ai/console/device?user_code=ABCD-1234',
      code: 'ABCD-1234'
    })
  })
})

describe('useOpenCodeLogin', () => {
  it('muestra código, abre el navegador en escritorio y activa opencode-go al terminar', async () => {
    const run = useOpenCodeLogin.getState().start()
    expect(useOpenCodeLogin.getState().phase).toBe('starting')
    fake.emit('ai.opencodeLogin', { type: 'deviceCode', url: 'https://opencode.ai/console/device?user_code=ABCD-1234', code: 'ABCD-1234' })
    expect(useOpenCodeLogin.getState()).toMatchObject({ phase: 'device', code: 'ABCD-1234' })
    expect(fake.calls.some((c) => c.method === 'app.openExternal')).toBe(true)

    fake.finish()
    expect(await run).toBe(true)
    expect(fake.calls.some((c) => c.method === 'ai.configure' && (c.args as { providerId?: string }).providerId === 'opencode-go')).toBe(true)
    expect(useOpenCodeLogin.getState()).toMatchObject({ phase: 'idle', connected: 1 })
    expect(fake.listening('ai.opencodeLogin')).toBe(0)
  })

  it('en remoto no invoca app.openExternal automáticamente', async () => {
    fake = fakeBridge(true)
    g.window = { aula: fake.bridge }
    const run = useOpenCodeLogin.getState().start()
    fake.emit('ai.opencodeLogin', { type: 'deviceCode', url: 'https://opencode.ai/console/device?user_code=WXYZ-9999', code: 'WXYZ-9999' })
    expect(fake.calls.some((c) => c.method === 'app.openExternal')).toBe(false)
    fake.finish()
    expect(await run).toBe(true)
  })

  it('cancelar corta el flujo sin informar error y los fallos reales sí llaman onError', async () => {
    const errors: string[] = []
    const run1 = useOpenCodeLogin.getState().start({ onError: (m) => errors.push(m) })
    useOpenCodeLogin.getState().cancel()
    expect(await run1).toBe(false)
    expect(fake.calls.map((c) => c.method)).toContain('ai.opencodeLoginCancel')
    expect(errors).toEqual([])

    const run2 = useOpenCodeLogin.getState().start({ onError: (m) => errors.push(m) })
    fake.fail('Code expired')
    expect(await run2).toBe(false)
    expect(errors).toEqual(['Code expired'])
    expect(useOpenCodeLogin.getState().phase).toBe('idle')
  })
})
