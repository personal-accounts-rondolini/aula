// Pruebas del flujo de código de dispositivo de OpenCode Console, filtrado exclusivo de OpenCode Go y enrutado HTTP.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { setAILocale } from '@shared/ai/i18n'
import { msg } from '@shared/ai/types'
import type { OpenCodeLoginEvent } from '@shared/ai/views'
import { defaultAISettings, type AISettings } from '@shared/settings/ai'
import { CostLedger, CostMeter, PriceBook, defaultSpending, setCostMeter } from '../costs'
import { clearCatalogMemory } from './catalog/cache'
import {
  OPENCODE_CONSOLE_SECRET_KEY,
  OPENCODE_CONSOLE_SERVER,
  cancelOpenCodeLogin,
  clearOpenCodeConsoleCache,
  ensureFreshSession,
  fetchOpenCodeGoRoutes,
  loginOpenCodeConsole,
  logoutOpenCodeConsole,
  openCodeConsoleStatus,
  parseOpenCodeGoModels,
  readSession,
  registerOpenCodeConsoleProvider,
  setOpenCodeConsoleFetch,
  writeSession
} from './opencodeConsole'
import { invalidateAvailability, listAvailableProviders, resolveActiveModel } from './registry'
import { jsonReply, mockFetch, sseReply, testDeps } from './testing/mocks'

const chatSSE = 'data: {"choices":[{"index":0,"delta":{"content":"OK"},"finish_reason":"stop"}],"usage":{"prompt_tokens":3,"completion_tokens":1}}\n\ndata: [DONE]\n\n'
const responsesSSE =
  'event: response.output_text.delta\ndata: {"type":"response.output_text.delta","delta":"OK"}\n\n' +
  'event: response.completed\ndata: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":4,"output_tokens":1}}}\n\n'
const anthropicSSE =
  'event: message_start\ndata: {"type":"message_start","message":{"id":"m1","usage":{"input_tokens":5,"output_tokens":0}}}\n\n' +
  'event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}\n\n' +
  'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"OK"}}\n\n' +
  'event: content_block_stop\ndata: {"type":"content_block_stop","index":0}\n\n' +
  'event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":2}}\n\n' +
  'event: message_stop\ndata: {"type":"message_stop"}\n\n'

const SAMPLE_MODELS_DOC = {
  opencode: {
    name: 'OpenCode Zen',
    models: {
      'zen-only-model': {
        name: 'Zen Only',
        type: 'chat',
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text'] },
        api: { 'chat-completions': { base_url: 'https://opencode.ai/inference/v1' } }
      }
    }
  },
  'opencode-go': {
    name: 'OpenCode Go',
    models: {
      'claude-haiku-5-5': {
        name: 'Claude Haiku 5.5',
        type: 'chat',
        limit: { context: 200000, output: 16384 },
        capabilities: {
          tools: { supported: true },
          effort: { supported: true, low: { supported: true }, high: { supported: true } },
          thinking: { supported: true, types: { adaptive: { supported: true } } }
        },
        modalities: { input: ['text', 'image'], output: ['text'] },
        api: {
          messages: { base_url: 'https://opencode.ai/go/anthropic/v1' },
          'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' }
        }
      },
      'glm-5.3': {
        name: 'GLM 5.3',
        type: 'chat',
        limit: { context: 128000, output: 8192 },
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text'] },
        variants: { high: {}, low: {} },
        api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
      },
      'gpt-6-responses': {
        name: 'GPT 6 Responses',
        type: 'chat',
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text'] },
        api: { responses: { base_url: 'https://opencode.ai/go/openai/v1' } }
      },
      'embed-skip': {
        name: 'Embedding',
        type: 'embedding',
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text'] },
        api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
      },
      'no-tools-skip': {
        name: 'No Tools',
        type: 'chat',
        capabilities: { tools: { supported: false } },
        modalities: { input: ['text'], output: ['text'] },
        api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
      },
      'audio-skip': {
        name: 'Audio Model',
        type: 'chat',
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text', 'audio'] },
        api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
      },
      'gemini-only-skip': {
        name: 'GenerateContent Only',
        type: 'chat',
        capabilities: { tools: { supported: true } },
        modalities: { input: ['text'], output: ['text'] },
        api: { 'generate-content': { base_url: 'https://opencode.ai/go/google/v1beta' } }
      }
    }
  }
}

const settings = (o: Partial<AISettings> = {}): AISettings => ({ ...defaultAISettings(), ...o })

let unregister: (() => void)[] = []

beforeEach(() => {
  setAILocale('es')
  clearCatalogMemory()
  clearOpenCodeConsoleCache()
  invalidateAvailability()
  setOpenCodeConsoleFetch(undefined)
  setCostMeter(new CostMeter({ ledger: new CostLedger(null), prices: new PriceBook(null), settings: defaultSpending }))
})

afterEach(() => {
  for (const u of unregister) u()
  unregister = []
  cancelOpenCodeLogin()
  setOpenCodeConsoleFetch(undefined)
  clearOpenCodeConsoleCache()
  setCostMeter(null)
})

describe('parseOpenCodeGoModels', () => {
  it('incluye únicamente modelos de opencode-go compatibles y excluye Zen y modelos no válidos', () => {
    const routes = parseOpenCodeGoModels(SAMPLE_MODELS_DOC)
    expect(routes.map((r) => r.info.id)).toEqual(['glm-5.3', 'claude-haiku-5-5', 'gpt-6-responses'])
    expect(routes.some((r) => r.info.id === 'zen-only-model')).toBe(false)

    const glm = routes[0]
    expect(glm.wire).toBe('openai-chat')
    expect(glm.baseURL).toBe('https://opencode.ai/go/openai/v1')
    expect(glm.info.reasoningCapabilities?.efforts).toEqual(['low', 'high'])

    const claude = routes[1]
    expect(claude.wire).toBe('anthropic')
    expect(claude.baseURL).toBe('https://opencode.ai/go/anthropic/v1')
    expect(claude.info.supportsVision).toBe(true)
    expect(claude.info.contextLength).toBe(200000)
    expect(claude.info.maxOutputTokens).toBe(16384)
    expect(claude.info.reasoningCapabilities?.efforts).toEqual(['low', 'high'])

    const resp = routes[2]
    expect(resp.wire).toBe('openai-responses')
  })

  it('extrae capacidades de razonamiento desde capabilities.reasoning y modelos conocidos', () => {
    const doc = {
      'opencode-go': {
        models: {
          'glm-5.3': {
            type: 'chat',
            capabilities: { tools: { supported: true }, reasoning: { supported: true } },
            api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
          },
          'custom-efforts': {
            type: 'chat',
            capabilities: {
              tools: { supported: true },
              reasoning: { supported: true, supported_efforts: ['low', 'high'], default_effort: 'high' }
            },
            api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
          },
          'no-reasoning': {
            type: 'chat',
            capabilities: { tools: { supported: true }, reasoning: { supported: false } },
            api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
          },
          'claude-haiku-5-5': {
            type: 'chat',
            capabilities: { tools: { supported: true }, reasoning: { supported: true } },
            api: { messages: { base_url: 'https://opencode.ai/go/anthropic/v1' } }
          },
          'gpt-6-luna': {
            type: 'chat',
            capabilities: { tools: { supported: true }, reasoning: { supported: true } },
            api: { responses: { base_url: 'https://opencode.ai/go/openai/v1' } }
          }
        }
      }
    }
    const routes = parseOpenCodeGoModels(doc)
    const byId = new Map(routes.map((r) => [r.info.id, r]))

    expect(byId.get('glm-5.3')?.info.reasoningCapabilities?.efforts).toEqual(['low', 'medium', 'high'])
    expect(byId.get('custom-efforts')?.info.reasoningCapabilities).toEqual({ efforts: ['low', 'high'], defaultEffort: 'high' })
    expect(byId.get('no-reasoning')?.info.reasoningCapabilities).toBeUndefined()
    expect(byId.get('claude-haiku-5-5')?.info.reasoningCapabilities).toEqual({
      efforts: ['low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'medium',
      thinkingTypes: ['adaptive', 'disabled']
    })
    expect(byId.get('gpt-6-luna')?.info.reasoningCapabilities).toEqual({
      efforts: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      defaultEffort: 'medium'
    })
  })
})

describe('OAuth Device Flow', () => {
  it('completa el flujo de código, maneja authorization_pending/slow_down y guarda la sesión', async () => {
    let tokenCalls = 0
    const mf = mockFetch((req) => {
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/auth/device/code`) {
        return jsonReply({
          device_code: 'dev_123',
          user_code: 'ABCD-1234',
          verification_uri: `${OPENCODE_CONSOLE_SERVER}/device`,
          verification_uri_complete: `${OPENCODE_CONSOLE_SERVER}/device?user_code=ABCD-1234`,
          expires_in: 600,
          interval: 5
        })
      }
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/auth/device/token`) {
        tokenCalls++
        if (tokenCalls === 1) return jsonReply({ error: 'authorization_pending' }, 400)
        if (tokenCalls === 2) return jsonReply({ error: 'slow_down' }, 400)
        return jsonReply({ access_token: 'acc_tok_1', refresh_token: 'ref_tok_1', expires_in: 3600, org_id: 'org_1' })
      }
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/api/user`) {
        return jsonReply({ id: 'usr_1', email: 'student@example.com' })
      }
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/api/orgs`) {
        return jsonReply([{ id: 'org_1', name: 'Mi Espacio' }])
      }
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/api/v1/models`) {
        return jsonReply(SAMPLE_MODELS_DOC)
      }
      return jsonReply({}, 404)
    })
    const deps = testDeps(mf.fetch)
    const events: OpenCodeLoginEvent[] = []
    const status = await loginOpenCodeConsole({ deps, onEvent: (e) => events.push(e) })

    expect(status).toEqual({ connected: true, email: 'student@example.com', orgName: 'Mi Espacio' })
    expect(events).toEqual([
      { type: 'deviceCode', url: `${OPENCODE_CONSOLE_SERVER}/device?user_code=ABCD-1234`, code: 'ABCD-1234' },
      { type: 'finished', email: 'student@example.com', orgName: 'Mi Espacio' }
    ])
    expect(deps.sleeps).toEqual([5, 5, 10])
    expect(openCodeConsoleStatus(deps)).toEqual({ connected: true, email: 'student@example.com', orgName: 'Mi Espacio' })
    expect(readSession(deps.secretsStore)).toMatchObject({ access: 'acc_tok_1', refresh: 'ref_tok_1', orgID: 'org_1', orgName: 'Mi Espacio' })
  })

  it('rechaza enlaces de verificación que apuntan a otro origen', async () => {
    const mf = mockFetch(() =>
      jsonReply({
        device_code: 'dev_123',
        user_code: 'ABCD-1234',
        verification_uri: 'https://evil.example/device',
        verification_uri_complete: 'https://evil.example/device?code=ABCD-1234',
        expires_in: 600,
        interval: 5
      })
    )
    const deps = testDeps(mf.fetch)
    await expect(loginOpenCodeConsole({ deps })).rejects.toThrow(/seguridad/)
    expect(readSession(deps.secretsStore)).toBeNull()
  })

  it('maneja access_denied, expired_token y cancelación', async () => {
    const mfDenied = mockFetch((r) =>
      r.url.endsWith('/device/code')
        ? jsonReply({ device_code: 'd', user_code: 'C1', verification_uri: `${OPENCODE_CONSOLE_SERVER}/device`, verification_uri_complete: `${OPENCODE_CONSOLE_SERVER}/device?c=1`, expires_in: 600, interval: 1 })
        : jsonReply({ error: 'access_denied' }, 400)
    )
    await expect(loginOpenCodeConsole({ deps: testDeps(mfDenied.fetch) })).rejects.toMatchObject({ kind: 'notLoggedIn' })

    const mfExpired = mockFetch((r) =>
      r.url.endsWith('/device/code')
        ? jsonReply({ device_code: 'd', user_code: 'C1', verification_uri: `${OPENCODE_CONSOLE_SERVER}/device`, verification_uri_complete: `${OPENCODE_CONSOLE_SERVER}/device?c=1`, expires_in: 600, interval: 1 })
        : jsonReply({ error: 'expired_token' }, 400)
    )
    await expect(loginOpenCodeConsole({ deps: testDeps(mfExpired.fetch) })).rejects.toMatchObject({ kind: 'timeout' })

    const ctl = new AbortController()
    const mfCancel = mockFetch((r) =>
      r.url.endsWith('/device/code')
        ? jsonReply({ device_code: 'd', user_code: 'C1', verification_uri: `${OPENCODE_CONSOLE_SERVER}/device`, verification_uri_complete: `${OPENCODE_CONSOLE_SERVER}/device?c=1`, expires_in: 600, interval: 1 })
        : jsonReply({ error: 'authorization_pending' }, 400)
    )
    const depsCancel = testDeps(mfCancel.fetch, {}, { http: { fetch: mfCancel.fetch, sleep: async () => { ctl.abort() } } })
    await expect(loginOpenCodeConsole({ deps: depsCancel, signal: ctl.signal })).rejects.toMatchObject({ kind: 'cancelled', code: 'cancelled' })
  })

  it('renueva tokens por caducar en una sola petición y limpia la sesión si recibe invalid_grant', async () => {
    let refreshCount = 0
    const mf = mockFetch((r) => {
      if (r.url.endsWith('/auth/device/token')) {
        refreshCount++
        return jsonReply({ access_token: 'acc_new', refresh_token: 'ref_new', expires_in: 3600 })
      }
      return jsonReply({}, 404)
    })
    const deps = testDeps(mf.fetch)
    writeSession(deps.secretsStore, {
      server: OPENCODE_CONSOLE_SERVER,
      access: 'acc_old',
      refresh: 'ref_old',
      expires: Date.now() + 60_000,
      orgID: 'org_1'
    })

    const [a, b] = await Promise.all([ensureFreshSession(deps), ensureFreshSession(deps)])
    expect(refreshCount).toBe(1)
    expect(a.access).toBe('acc_new')
    expect(b.access).toBe('acc_new')
    expect(readSession(deps.secretsStore)?.refresh).toBe('ref_new')

    const mfInvalid = mockFetch(() => jsonReply({ error: 'invalid_grant' }, 400))
    const depsInvalid = testDeps(mfInvalid.fetch, {
      [OPENCODE_CONSOLE_SECRET_KEY]: JSON.stringify({
        server: OPENCODE_CONSOLE_SERVER,
        access: 'acc_old',
        refresh: 'ref_bad',
        expires: Date.now() - 1000
      })
    })
    await expect(ensureFreshSession(depsInvalid)).rejects.toMatchObject({ kind: 'notLoggedIn', code: 'ai_auth' })
    expect(readSession(depsInvalid.secretsStore)).toBeNull()
  })

  it('logout revoca el refresh token y borra la sesión local', async () => {
    const mf = mockFetch(() => jsonReply({}, 200))
    const deps = testDeps(mf.fetch)
    writeSession(deps.secretsStore, {
      server: OPENCODE_CONSOLE_SERVER,
      access: 'acc_1',
      refresh: 'ref_1',
      expires: Date.now() + 3600_000
    })
    await logoutOpenCodeConsole(deps)
    expect(readSession(deps.secretsStore)).toBeNull()
    expect(mf.requests.some((r) => r.url === `${OPENCODE_CONSOLE_SERVER}/auth/oauth/revoke`)).toBe(true)
  })
})

describe('OpenCodeGoModel y registro', () => {
  it('enruta modelos Anthropic, OpenAI Chat y Responses, y reintenta una vez ante 401', async () => {
    unregister.push(registerOpenCodeConsoleProvider())
    let chatAttempts = 0
    const mf = mockFetch((req) => {
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/api/v1/models`) return jsonReply(SAMPLE_MODELS_DOC)
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/auth/device/token`) {
        return jsonReply({ access_token: 'acc_refreshed', refresh_token: 'ref_2', expires_in: 3600 })
      }
      if (req.url === 'https://opencode.ai/go/anthropic/v1/messages') return sseReply(anthropicSSE)
      if (req.url === 'https://opencode.ai/go/openai/v1/chat/completions') {
        chatAttempts++
        if (chatAttempts === 1) return jsonReply({ error: 'expired' }, 401)
        return sseReply(chatSSE)
      }
      if (req.url === 'https://opencode.ai/go/openai/v1/responses') return sseReply(responsesSSE)
      return jsonReply({}, 404)
    })
    const deps = testDeps(mf.fetch)
    writeSession(deps.secretsStore, {
      server: OPENCODE_CONSOLE_SERVER,
      access: 'acc_initial',
      refresh: 'ref_1',
      expires: Date.now() + 3600_000,
      orgID: 'org_1'
    })

    // Probe disponible
    const states = await listAvailableProviders(settings(), { deps })
    const go = states.find((s) => s.id === 'opencode-go')!
    expect(go.available).toBe(true)
    expect(go.models).toEqual(['glm-5.3', 'claude-haiku-5-5', 'gpt-6-responses'])

    // 1. Anthropic wire (con cache.key explícito)
    const claudeModel = await resolveActiveModel(settings({ activeProvider: 'opencode-go', providers: [{ id: 'opencode-go', kind: 'opencode-console', label: 'OpenCode Go', model: 'claude-haiku-5-5' }] }), { deps, metered: false })
    expect((await claudeModel.complete({ messages: [msg.user('hola')], cache: { key: 'sess-course-1' } })).message.content).toEqual([{ type: 'text', text: 'OK' }])
    const anthReq = mf.requests.find((r) => r.url === 'https://opencode.ai/go/anthropic/v1/messages')!
    expect(anthReq.headers['x-api-key']).toBe('acc_initial')
    expect(anthReq.headers['x-opencode-plugin']).toBe('aula/2.0')
    expect(anthReq.headers['x-opencode-session']).toBe('sess-course-1')

    // 2. OpenAI chat wire con 401 -> refresh -> retry (misma instancia sin cache.key -> mismo id de sesión)
    const glmModel = await resolveActiveModel(settings({ activeProvider: 'opencode-go' }), { deps, metered: false })
    expect((await glmModel.complete({ messages: [msg.user('hola')] })).message.content).toEqual([{ type: 'text', text: 'OK' }])
    expect((await glmModel.complete({ messages: [msg.user('otra')] })).message.content).toEqual([{ type: 'text', text: 'OK' }])
    expect(chatAttempts).toBe(3)
    const chatReqs = mf.requests.filter((r) => r.url === 'https://opencode.ai/go/openai/v1/chat/completions')
    expect(chatReqs[0].headers.authorization).toBe('Bearer acc_initial')
    expect(chatReqs[1].headers.authorization).toBe('Bearer acc_refreshed')
    expect(chatReqs[0].headers['x-opencode-session']).toBeTruthy()
    expect(chatReqs[1].headers['x-opencode-session']).toBe(chatReqs[0].headers['x-opencode-session'])
    expect(chatReqs[2].headers['x-opencode-session']).toBe(chatReqs[0].headers['x-opencode-session'])

    // 3. OpenAI responses wire
    const respModel = await resolveActiveModel(settings({ activeProvider: 'opencode-go', providers: [{ id: 'opencode-go', kind: 'opencode-console', label: 'OpenCode Go', model: 'gpt-6-responses' }] }), { deps, metered: false })
    expect((await respModel.complete({ messages: [msg.user('hola')] })).message.content).toEqual([{ type: 'text', text: 'OK' }])
    const respReq = mf.requests.find((r) => r.url === 'https://opencode.ai/go/openai/v1/responses')!
    expect(respReq.headers.authorization).toBe('Bearer acc_refreshed')
    expect(respReq.headers['x-opencode-session']).toBeTruthy()
  })

  it('probe devuelve no disponible sin sesión o si el espacio no tiene modelos Go', async () => {
    unregister.push(registerOpenCodeConsoleProvider())
    const depsNoSession = testDeps(mockFetch(() => jsonReply(SAMPLE_MODELS_DOC)).fetch)
    const statesNoSession = await listAvailableProviders(settings(), { deps: depsNoSession })
    expect(statesNoSession.find((s) => s.id === 'opencode-go')!.available).toBe(false)

    const mfOnlyZen = mockFetch(() => jsonReply({ opencode: SAMPLE_MODELS_DOC.opencode }))
    const depsOnlyZen = testDeps(mfOnlyZen.fetch)
    writeSession(depsOnlyZen.secretsStore, {
      server: OPENCODE_CONSOLE_SERVER,
      access: 'acc_1',
      refresh: 'ref_1',
      expires: Date.now() + 3600_000
    })
    invalidateAvailability()
    const statesOnlyZen = await listAvailableProviders(settings(), { deps: depsOnlyZen })
    const go = statesOnlyZen.find((s) => s.id === 'opencode-go')!
    expect(go.available).toBe(false)
    expect(go.models).toEqual([])
    expect((await fetchOpenCodeGoRoutes(depsOnlyZen)).length).toBe(0)
  })

  it('reenvía reasoning_effort en la petición cuando el modelo admite razonamiento por capabilities.reasoning', async () => {
    unregister.push(registerOpenCodeConsoleProvider())
    const mf = mockFetch((req) => {
      if (req.url === `${OPENCODE_CONSOLE_SERVER}/api/v1/models`) {
        return jsonReply({
          'opencode-go': {
            models: {
              'glm-5.3': {
                type: 'chat',
                capabilities: { tools: { supported: true }, reasoning: { supported: true } },
                api: { 'chat-completions': { base_url: 'https://opencode.ai/go/openai/v1' } }
              }
            }
          }
        })
      }
      if (req.url === 'https://opencode.ai/go/openai/v1/chat/completions') return sseReply(chatSSE)
      return jsonReply({}, 404)
    })
    const deps = testDeps(mf.fetch)
    writeSession(deps.secretsStore, {
      server: OPENCODE_CONSOLE_SERVER,
      access: 'acc_1',
      refresh: 'ref_1',
      expires: Date.now() + 3600_000
    })

    const model = await resolveActiveModel(
      settings({ activeProvider: 'opencode-go', providers: [{ id: 'opencode-go', kind: 'opencode-console', label: 'OpenCode Go', model: 'glm-5.3', reasoning: 'high' }] }),
      { deps, metered: false }
    )
    await model.complete({ messages: [msg.user('hola')] })
    const chatReq = mf.requests.find((r) => r.url === 'https://opencode.ai/go/openai/v1/chat/completions')!
    expect((chatReq.body as { reasoning_effort?: string }).reasoning_effort).toBe('high')
  })
})
