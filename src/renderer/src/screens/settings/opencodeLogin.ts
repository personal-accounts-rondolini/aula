// Conexión con OpenCode Console (flujo de código de dispositivo OAuth 2.0): el proceso principal avisa por 'ai.opencodeLogin'
// y el estado vive en un store de Zustand para sobrevivir si la tarjeta se desmonta al navegar.
import { create } from 'zustand'
import type { OpenCodeLoginEvent } from '@shared/ai/views'
import { api } from '@renderer/lib/api'
import { aiClient } from '@renderer/lib/aiClient'

export type OpenCodeLoginPhase = 'idle' | 'starting' | 'device'

export interface OpenCodeLoginView {
  phase: OpenCodeLoginPhase
  url?: string
  code?: string
}

export const IDLE_OPENCODE_LOGIN: OpenCodeLoginView = { phase: 'idle' }

/** Actualiza el estado visible de la tarjeta con los avisos del proceso principal. */
export function applyOpenCodeLoginEvent(view: OpenCodeLoginView, event: OpenCodeLoginEvent): OpenCodeLoginView {
  if (view.phase === 'idle') return view
  switch (event.type) {
    case 'deviceCode':
      return { ...view, phase: 'device', url: event.url, code: event.code }
    case 'finished':
      return view
  }
}

interface OpenCodeLoginState extends OpenCodeLoginView {
  /** Sube cada vez que una conexión termina bien (la tarjeta recarga aunque se haya desmontado). */
  connected: number
  start: (opts?: { onError?: (message: string) => void }) => Promise<boolean>
  cancel: () => void
}

let attempt = 0

export const useOpenCodeLogin = create<OpenCodeLoginState>((set, get) => ({
  ...IDLE_OPENCODE_LOGIN,
  connected: 0,
  start: async (opts = {}) => {
    const mine = ++attempt
    set({ ...IDLE_OPENCODE_LOGIN, phase: 'starting' })
    let opened = false
    const off = api.on('ai.opencodeLogin', (event) => {
      if (mine !== attempt) return
      set(applyOpenCodeLoginEvent(get(), event))
      if (event.type === 'deviceCode' && event.url && !opened && !api.remote) {
        opened = true
        void api.invoke('app.openExternal', { url: event.url }).catch(() => {})
      }
    })
    try {
      await api.invoke('ai.opencodeLogin')
      if (mine !== attempt) return false
      await aiClient.configure({ providerId: 'opencode-go' })
      if (mine !== attempt) return false
      set({ ...IDLE_OPENCODE_LOGIN, connected: get().connected + 1 })
      return true
    } catch (e) {
      if (mine !== attempt) return false
      set({ ...IDLE_OPENCODE_LOGIN })
      if ((e as { code?: string }).code !== 'cancelled') opts.onError?.((e as Error).message)
      return false
    } finally {
      off()
    }
  },
  cancel: () => {
    attempt++
    set({ ...IDLE_OPENCODE_LOGIN })
    void api.invoke('ai.opencodeLoginCancel').catch(() => {})
  }
}))
