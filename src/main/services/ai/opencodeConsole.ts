// Conexión con OpenCode Console por OAuth 2.0 (flujo de código de dispositivo, RFC 8628) y proveedor HTTP exclusivo
// para los modelos de OpenCode Go (`opencode-go`). No requiere CLI externa; los tokens cifrados viven solo en SecretStore.
import { randomUUID } from 'node:crypto'
import type { JSONValue } from '@shared/ai/json'
import { knownReasoningCapabilities, reasoningCaps, type ReasoningCapabilities } from '@shared/ai/reasoning'
import { tr } from '@shared/ai/i18n'
import type { ChatRequest, ChatResponse, ModelInfo } from '@shared/ai/types'
import type { OpenCodeConsoleStatus, OpenCodeLoginEvent } from '@shared/ai/views'
import { MemorySecretStore, type SecretStore } from '../secrets'
import { anthropicReasoning } from './catalog/catalogs'
import { arr, at, bool, int, obj, str, tryParseJSON } from './core/json'
import { AIError, cancelledError, isCancellation } from './errors'
import { isLocalOrPrivateHost } from './http/endpoints'
import { abortableSleep, linkedController, type FetchFn, type SleepFn } from './http/options'
import type { ChatModel, CompleteOptions, ModelCapabilities } from './model'
import { AnthropicModel } from './providers/anthropic'
import { checksReplayPrefix } from './providers/anthropicRequest'
import { capabilitiesFor, resolveDeps, USER_AGENT, type ProviderDeps } from './providers/base'
import type { ProviderConfig } from './providers/config'
import { unreadableSecretError } from './providers/keys'
import { OpenAICompatibleModel } from './providers/openai'
import { registerProviderFactory } from './registry'

export const OPENCODE_CONSOLE_SERVER = 'https://opencode.ai/console'
export const OPENCODE_CONSOLE_CLIENT_ID = 'opencode-console-cli'
export const OPENCODE_CONSOLE_SECRET_KEY = 'ai.oauth.opencode-console'
export const OPENCODE_PLUGIN_HEADER = 'x-opencode-plugin'
export const OPENCODE_PLUGIN_VALUE = 'aula/2.0'
export const OPENCODE_SESSION_HEADER = 'x-opencode-session'
export const TOKEN_REFRESH_MARGIN_MS = 5 * 60 * 1000
export const LOGIN_TIMEOUT_MS = 10 * 60 * 1000
export const ROUTE_CACHE_TTL_MS = 10 * 60 * 1000
export const GO_RECOMMENDED_ORDER = ['glm-5.3', 'kimi-k3.1-pro', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'deepseek-v4.1-flash'] as const

const EFFORT_ORDER = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'ultra']
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

export interface OpenCodeConsoleSession {
  server: string
  access: string
  refresh: string
  expires: number
  accountID?: string
  email?: string
  orgID?: string
  orgName?: string
}

export type OpenCodeGoWire = 'anthropic' | 'openai-chat' | 'openai-responses'

export interface OpenCodeGoRoute {
  info: ModelInfo
  wire: OpenCodeGoWire
  baseURL: string
}

let configuredFetch: FetchFn | undefined
let activeLogin: AbortController | null = null
let refreshInFlight: Promise<OpenCodeConsoleSession> | null = null
let routeCache: { key: string; fetchedAt: number; routes: OpenCodeGoRoute[] } | null = null

/** Configura el `fetch` de la app (Electron `net.fetch` para proxy y certificados del sistema). */
export function setOpenCodeConsoleFetch(fn: FetchFn | undefined): void {
  configuredFetch = fn
}

/** Limpia la caché en memoria de rutas de OpenCode Go (útil en pruebas). */
export function clearOpenCodeConsoleCache(): void {
  routeCache = null
  refreshInFlight = null
}

function resolveFetch(deps?: ProviderDeps): FetchFn {
  return deps?.http?.fetch ?? configuredFetch ?? resolveDeps(deps).http.fetch
}

function resolveSleep(deps?: ProviderDeps): SleepFn {
  return deps?.http?.sleep ?? abortableSleep
}

function resolveSecrets(deps?: ProviderDeps): SecretStore {
  return resolveDeps(deps).secrets
}

/** Normaliza la URL del servidor de OpenCode Console (https, o http solo en localhost). */
export function normalizeConsoleServer(raw: string | undefined): string {
  const value = (raw ?? '').trim() || OPENCODE_CONSOLE_SERVER
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new AIError('other', tr('La dirección de OpenCode Console no es válida.', 'The OpenCode Console server URL is invalid.'), { code: 'ai_bad_url' })
  }
  const host = url.hostname.toLowerCase()
  const isLocal = LOOPBACK_HOSTS.has(host)
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocal)) {
    throw new AIError('other', tr('La dirección de OpenCode Console debe usar https://.', 'The OpenCode Console server URL must use https://.'), { code: 'ai_bad_url' })
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`
}

function currentServer(explicit?: string): string {
  const fromEnv = explicit ?? process.env.OPENCODE_CONSOLE_SERVER
  return normalizeConsoleServer(fromEnv)
}

// MARK: Almacén de sesión

function parseSession(raw: string | null): OpenCodeConsoleSession | null {
  if (!raw) return null
  const parsed = tryParseJSON(raw)
  const o = obj(parsed)
  if (!o) return null
  const server = str(o.server)?.trim()
  const access = str(o.access)?.trim()
  const refresh = str(o.refresh)?.trim()
  const expires = typeof o.expires === 'number' && Number.isFinite(o.expires) ? o.expires : undefined
  if (!server || !access || !refresh || expires === undefined) return null
  try {
    const normalized = normalizeConsoleServer(server)
    const session: OpenCodeConsoleSession = { server: normalized, access, refresh, expires }
    const accountID = str(o.accountID)?.trim()
    const email = str(o.email)?.trim()
    const orgID = str(o.orgID)?.trim()
    const orgName = str(o.orgName)?.trim()
    if (accountID) session.accountID = accountID
    if (email) session.email = email
    if (orgID) session.orgID = orgID
    if (orgName) session.orgName = orgName
    return session
  } catch {
    return null
  }
}

export function readSession(secrets: SecretStore): OpenCodeConsoleSession | null {
  try {
    return parseSession(secrets.get(OPENCODE_CONSOLE_SECRET_KEY))
  } catch {
    return null
  }
}

function readSessionOrThrow(secrets: SecretStore): OpenCodeConsoleSession | null {
  let raw: string | null
  try {
    raw = secrets.get(OPENCODE_CONSOLE_SECRET_KEY)
  } catch (err) {
    throw unreadableSecretError({ label: 'OpenCode Go' }, err)
  }
  return parseSession(raw)
}

export function writeSession(secrets: SecretStore, session: OpenCodeConsoleSession): void {
  try {
    secrets.set(OPENCODE_CONSOLE_SECRET_KEY, JSON.stringify(session))
  } catch (err) {
    throw unreadableSecretError({ label: 'OpenCode Go' }, err)
  }
}

export function deleteSession(secrets: SecretStore): void {
  try {
    secrets.delete(OPENCODE_CONSOLE_SECRET_KEY)
  } catch {
    /* si no se puede borrar, al menos limpiamos la caché en memoria */
  }
}

export function openCodeConsoleStatus(deps?: ProviderDeps): OpenCodeConsoleStatus {
  const session = readSession(resolveSecrets(deps))
  if (!session) return { connected: false }
  return {
    connected: true,
    ...(session.email ? { email: session.email } : {}),
    ...(session.orgName ? { orgName: session.orgName } : {})
  }
}

// MARK: Flujo OAuth 2.0 Device Code

async function postJSON(fetchFn: FetchFn, url: string, body: Record<string, unknown>, signal?: AbortSignal): Promise<{ status: number; json: JSONValue | undefined }> {
  let res: Response
  try {
    res = await fetchFn(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': USER_AGENT
      },
      body: JSON.stringify(body),
      redirect: 'manual',
      signal
    })
  } catch (err) {
    if (isCancellation(err) || signal?.aborted) throw cancelledError()
    const detail = err instanceof Error ? err.message : String(err)
    throw new AIError('network', tr(
      `No se pudo conectar con OpenCode Console (${detail}).`,
      `Couldn’t connect to OpenCode Console (${detail}).`,
      `Impossibile connettersi a OpenCode Console (${detail}).`
    ))
  }
  const text = await res.text().catch(() => '')
  return { status: res.status, json: tryParseJSON(text) }
}

async function getJSON(fetchFn: FetchFn, url: string, headers: Record<string, string>, signal?: AbortSignal): Promise<{ status: number; json: JSONValue | undefined }> {
  let res: Response
  try {
    res = await fetchFn(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': USER_AGENT,
        ...headers
      },
      redirect: 'manual',
      signal
    })
  } catch (err) {
    if (isCancellation(err) || signal?.aborted) throw cancelledError()
    const detail = err instanceof Error ? err.message : String(err)
    throw new AIError('network', tr(
      `No se pudo conectar con OpenCode Console (${detail}).`,
      `Couldn’t connect to OpenCode Console (${detail}).`,
      `Impossibile connettersi a OpenCode Console (${detail}).`
    ))
  }
  const text = await res.text().catch(() => '')
  return { status: res.status, json: tryParseJSON(text) }
}

async function fetchAccountMeta(
  fetchFn: FetchFn,
  server: string,
  accessToken: string,
  orgID: string | undefined,
  signal?: AbortSignal
): Promise<{ accountID?: string; email?: string; orgName?: string }> {
  const headers = { Authorization: `Bearer ${accessToken}` }
  const [userRes, orgsRes] = await Promise.all([
    getJSON(fetchFn, `${server}/api/user`, headers, signal).catch(() => null),
    getJSON(fetchFn, `${server}/api/orgs`, headers, signal).catch(() => null)
  ])
  const out: { accountID?: string; email?: string; orgName?: string } = {}
  const userObj = userRes && userRes.status >= 200 && userRes.status < 300 ? obj(userRes.json) : undefined
  if (userObj) {
    const id = str(userObj.id)?.trim()
    const email = str(userObj.email)?.trim()
    if (id) out.accountID = id
    if (email) out.email = email
  }
  const orgList = orgsRes && orgsRes.status >= 200 && orgsRes.status < 300 ? arr(orgsRes.json) : undefined
  if (orgID && orgList) {
    for (const item of orgList) {
      const o = obj(item)
      if (o && str(o.id) === orgID) {
        const name = str(o.name)?.trim()
        if (name) out.orgName = name
        break
      }
    }
  }
  return out
}

export interface OpenCodeLoginOptions {
  onEvent?: (event: OpenCodeLoginEvent) => void
  deps?: ProviderDeps
  server?: string
  signal?: AbortSignal
}

/** Inicia sesión en OpenCode Console mediante código de dispositivo (RFC 8628) y guarda los tokens en SecretStore. */
export async function loginOpenCodeConsole(options: OpenCodeLoginOptions = {}): Promise<OpenCodeConsoleStatus> {
  activeLogin?.abort(cancelledError())
  const own = new AbortController()
  activeLogin = own
  const { controller, dispose } = linkedController(options.signal)
  const onOwnAbort = () => controller.abort(own.signal.reason ?? cancelledError())
  own.signal.addEventListener('abort', onOwnAbort, { once: true })
  const signal = controller.signal

  const fetchFn = resolveFetch(options.deps)
  const sleep = resolveSleep(options.deps)
  const secrets = resolveSecrets(options.deps)
  const server = currentServer(options.server)

  try {
    const codeReply = await postJSON(fetchFn, `${server}/auth/device/code`, {
      client_id: OPENCODE_CONSOLE_CLIENT_ID,
      supports_org_scope: true
    }, signal)

    if (codeReply.status < 200 || codeReply.status >= 300) {
      throw new AIError('notLoggedIn', tr(
        `No se pudo iniciar la conexión con OpenCode Console (HTTP ${codeReply.status}).`,
        `Couldn’t start signing in to OpenCode Console (HTTP ${codeReply.status}).`,
        `Impossibile avviare l’accesso a OpenCode Console (HTTP ${codeReply.status}).`
      ), { status: codeReply.status })
    }

    const codeObj = obj(codeReply.json)
    const deviceCode = str(codeObj?.device_code)?.trim()
    const userCode = str(codeObj?.user_code)?.trim()
    const verificationURI = str(codeObj?.verification_uri)?.trim()
    const verificationURIComplete = str(codeObj?.verification_uri_complete)?.trim()
    const expiresIn = typeof codeObj?.expires_in === 'number' && codeObj.expires_in > 0 ? codeObj.expires_in : 600
    let intervalSec = typeof codeObj?.interval === 'number' && codeObj.interval > 0 ? codeObj.interval : 5

    if (!deviceCode || !userCode || !verificationURI || !verificationURIComplete) {
      throw new AIError('badResponse', tr(
        'OpenCode Console devolvió una respuesta incompleta al pedir el código.',
        'OpenCode Console returned an incomplete response when requesting a sign-in code.',
        'OpenCode Console ha restituito una risposta incompleta alla richiesta del codice.'
      ))
    }

    const expectedOrigin = new URL(server).origin
    let parsedComplete: URL | null = null
    let parsedPlain: URL | null = null
    try {
      parsedComplete = new URL(verificationURIComplete, `${server}/`)
      parsedPlain = new URL(verificationURI, `${server}/`)
    } catch {
      parsedComplete = null
    }
    if (!parsedComplete || !parsedPlain || parsedComplete.origin !== expectedOrigin || parsedPlain.origin !== expectedOrigin) {
      throw new AIError('other', tr(
        'OpenCode Console devolvió un enlace de inicio de sesión hacia otro sitio; se detuvo por seguridad.',
        'OpenCode Console returned a sign-in link pointing to another site; stopped for security.',
        'OpenCode Console ha restituito un link di accesso verso un altro sito; interrotto per sicurezza.'
      ))
    }

    options.onEvent?.({ type: 'deviceCode', url: parsedComplete.href, code: userCode })

    const deadline = Date.now() + Math.min(expiresIn * 1000, LOGIN_TIMEOUT_MS)
    while (Date.now() < deadline) {
      await sleep(intervalSec, signal)
      if (signal.aborted) throw cancelledError()

      const tokenReply = await postJSON(fetchFn, `${server}/auth/device/token`, {
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
        device_code: deviceCode,
        client_id: OPENCODE_CONSOLE_CLIENT_ID
      }, signal)

      const tok = obj(tokenReply.json)
      const accessToken = str(tok?.access_token)?.trim()
      const refreshToken = str(tok?.refresh_token)?.trim()
      const tokExpiresIn = typeof tok?.expires_in === 'number' && tok.expires_in > 0 ? tok.expires_in : undefined

      if (tokenReply.status >= 200 && tokenReply.status < 300 && accessToken && refreshToken && tokExpiresIn !== undefined) {
        const orgID = str(tok?.org_id)?.trim() || undefined
        const meta = await fetchAccountMeta(fetchFn, server, accessToken, orgID, signal)
        const session: OpenCodeConsoleSession = {
          server,
          access: accessToken,
          refresh: refreshToken,
          expires: Date.now() + tokExpiresIn * 1000,
          ...(meta.accountID ? { accountID: meta.accountID } : {}),
          ...(meta.email ? { email: meta.email } : {}),
          ...(orgID ? { orgID } : {}),
          ...(meta.orgName ? { orgName: meta.orgName } : {})
        }
        writeSession(secrets, session)
        routeCache = null
        // Precargar los modelos Go del espacio sin bloquear el fin si la API falla de forma transitoria
        await fetchOpenCodeGoRoutes(options.deps, { refresh: true, signal }).catch(() => undefined)
        const status: OpenCodeConsoleStatus = {
          connected: true,
          ...(session.email ? { email: session.email } : {}),
          ...(session.orgName ? { orgName: session.orgName } : {})
        }
        options.onEvent?.({ type: 'finished', ...(status.email ? { email: status.email } : {}), ...(status.orgName ? { orgName: status.orgName } : {}) })
        return status
      }

      const oauthErr = str(tok?.error)
      if (oauthErr === 'authorization_pending') continue
      if (oauthErr === 'slow_down') {
        intervalSec += 5
        continue
      }
      if (oauthErr === 'access_denied') {
        throw new AIError('notLoggedIn', tr(
          'Se rechazó el inicio de sesión en el navegador.',
          'The sign-in was denied in the browser.',
          'L’accesso è stato rifiutato nel browser.'
        ))
      }
      if (oauthErr === 'expired_token') {
        throw new AIError('timeout', tr(
          'El código caducó antes de aprobarlo. Vuelve a intentarlo.',
          'The code expired before it was approved. Try again.',
          'Il codice è scaduto prima di essere approvato. Riprova.'
        ))
      }
      if (oauthErr) {
        throw new AIError('notLoggedIn', tr(
          `OpenCode Console rechazó el inicio de sesión (${oauthErr}).`,
          `OpenCode Console refused the sign-in (${oauthErr}).`,
          `OpenCode Console ha rifiutato l’accesso (${oauthErr}).`
        ))
      }
      if (tokenReply.status >= 400) {
        throw new AIError('notLoggedIn', tr(
          `No se pudo completar el inicio de sesión (HTTP ${tokenReply.status}).`,
          `Couldn’t complete the sign-in (HTTP ${tokenReply.status}).`,
          `Impossibile completare l’accesso (HTTP ${tokenReply.status}).`
        ), { status: tokenReply.status })
      }
    }

    throw new AIError('timeout', tr(
      'El código caducó antes de aprobarlo. Vuelve a intentarlo.',
      'The code expired before it was approved. Try again.',
      'Il codice è scaduto prima di essere approvato. Riprova.'
    ))
  } finally {
    own.signal.removeEventListener('abort', onOwnAbort)
    dispose()
    if (activeLogin === own) activeLogin = null
  }
}

export function cancelOpenCodeLogin(): void {
  activeLogin?.abort(cancelledError())
}

export async function logoutOpenCodeConsole(deps?: ProviderDeps): Promise<void> {
  cancelOpenCodeLogin()
  const secrets = resolveSecrets(deps)
  const session = readSession(secrets)
  if (session) {
    const fetchFn = resolveFetch(deps)
    const ctl = new AbortController()
    const timer = setTimeout(() => ctl.abort(), 5000)
    timer.unref?.()
    try {
      await postJSON(fetchFn, `${session.server}/auth/oauth/revoke`, {
        token: session.refresh,
        token_type_hint: 'refresh_token',
        client_id: OPENCODE_CONSOLE_CLIENT_ID
      }, ctl.signal)
    } catch {
      /* la revocación remota es best-effort */
    } finally {
      clearTimeout(timer)
    }
  }
  deleteSession(secrets)
  clearOpenCodeConsoleCache()
}

function notLoggedInError(): AIError {
  return new AIError('notLoggedIn', tr(
    'Conecta OpenCode Go en Ajustes → Tu IA para usarlo.',
    'Connect OpenCode Go in Settings → Your AI to use it.',
    'Connetti OpenCode Go in Impostazioni → La tua IA per usarlo.'
  ), { code: 'ai_auth' })
}

function sessionExpiredError(): AIError {
  return new AIError('notLoggedIn', tr(
    'Tu sesión de OpenCode Console caducó. Vuelve a conectar OpenCode Go en Ajustes → Tu IA.',
    'Your OpenCode Console session expired. Reconnect OpenCode Go in Settings → Your AI.',
    'La tua sessione OpenCode Console è scaduta. Riconnetti OpenCode Go in Impostazioni → La tua IA.'
  ), { code: 'ai_auth' })
}

export async function ensureFreshSession(deps?: ProviderDeps, opts: { force?: boolean; signal?: AbortSignal } = {}): Promise<OpenCodeConsoleSession> {
  const secrets = resolveSecrets(deps)
  const session = readSessionOrThrow(secrets)
  if (!session) throw notLoggedInError()
  if (!opts.force && Date.now() < session.expires - TOKEN_REFRESH_MARGIN_MS) return session

  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      const fetchFn = resolveFetch(deps)
      const reply = await postJSON(fetchFn, `${session.server}/auth/device/token`, {
        grant_type: 'refresh_token',
        refresh_token: session.refresh,
        client_id: OPENCODE_CONSOLE_CLIENT_ID
      }, opts.signal)
      const tok = obj(reply.json)
      if (reply.status === 401 || (reply.status === 400 && str(tok?.error) === 'invalid_grant')) {
        deleteSession(secrets)
        clearOpenCodeConsoleCache()
        throw sessionExpiredError()
      }
      const accessToken = str(tok?.access_token)?.trim()
      const refreshToken = str(tok?.refresh_token)?.trim()
      const expiresIn = typeof tok?.expires_in === 'number' && tok.expires_in > 0 ? tok.expires_in : undefined
      if (reply.status < 200 || reply.status >= 300 || !accessToken || !refreshToken || expiresIn === undefined) {
        throw new AIError('http', tr(
          `No se pudo renovar la sesión de OpenCode Console (HTTP ${reply.status}).`,
          `Couldn’t refresh the OpenCode Console session (HTTP ${reply.status}).`,
          `Impossibile rinnovare la sessione OpenCode Console (HTTP ${reply.status}).`
        ), { status: reply.status })
      }
      const orgID = str(tok?.org_id)?.trim()
      const updated: OpenCodeConsoleSession = {
        ...session,
        access: accessToken,
        refresh: refreshToken,
        expires: Date.now() + expiresIn * 1000,
        ...(orgID ? { orgID } : {})
      }
      writeSession(secrets, updated)
      return updated
    })().finally(() => {
      refreshInFlight = null
    })
  }
  return refreshInFlight
}

// MARK: Modelos de OpenCode Go (/api/v1/models)

const positive = (v: JSONValue | undefined): number | undefined => {
  const n = int(v)
  return n !== undefined && n > 0 ? n : undefined
}

function normalizeInferenceURL(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  let url: URL
  try {
    url = new URL(raw.trim())
  } catch {
    return undefined
  }
  const host = url.hostname.toLowerCase()
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && (LOOPBACK_HOSTS.has(host) || isLocalOrPrivateHost(host)))) return undefined
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`
}

function pickGoWire(entry: Record<string, JSONValue>): { wire: OpenCodeGoWire; baseURL: string } | undefined {
  const api = obj(entry.api)
  if (!api) return undefined
  const candidates: [string, OpenCodeGoWire][] = [
    ['messages', 'anthropic'],
    ['chat-completions', 'openai-chat'],
    ['responses', 'openai-responses']
  ]
  for (const [key, wire] of candidates) {
    const endpoint = obj(api[key])
    const baseURL = normalizeInferenceURL(str(endpoint?.base_url))
    if (baseURL) return { wire, baseURL }
  }
  return undefined
}

function canonicalReasoning(id: string, wire: OpenCodeGoWire): ReasoningCapabilities | undefined {
  if (wire === 'anthropic') {
    return knownReasoningCapabilities(id, { kind: 'anthropic', baseURL: 'https://api.anthropic.com' })
  }
  if (wire === 'openai-responses') {
    return knownReasoningCapabilities(id, { kind: 'openai-compatible', baseURL: 'https://api.openai.com/v1' })
  }
  const lower = id.toLowerCase()
  if (lower.startsWith('deepseek')) {
    return knownReasoningCapabilities(id, { kind: 'openai-compatible', baseURL: 'https://api.deepseek.com' })
  }
  if (/^(?:gpt-|o\d)/i.test(id)) {
    return knownReasoningCapabilities(id, { kind: 'openai-compatible', baseURL: 'https://api.openai.com/v1' })
  }
  return undefined
}

function extractReasoning(id: string, entry: Record<string, JSONValue>, wire: OpenCodeGoWire, baseURL: string): ReasoningCapabilities | undefined {
  const variants = obj(entry.variants)
  if (variants) {
    const keys = Object.keys(variants).sort((a, b) => {
      const ai = EFFORT_ORDER.indexOf(a) < 0 ? EFFORT_ORDER.length : EFFORT_ORDER.indexOf(a)
      const bi = EFFORT_ORDER.indexOf(b) < 0 ? EFFORT_ORDER.length : EFFORT_ORDER.indexOf(b)
      return ai === bi ? (a < b ? -1 : a > b ? 1 : 0) : ai - bi
    })
    if (keys.length > 0) return reasoningCaps(keys)
  }
  if (wire === 'anthropic') {
    const caps = anthropicReasoning(entry.capabilities)
    if (caps && caps.efforts.length > 0) return caps
  }
  const reasoning = obj(at(entry, 'capabilities', 'reasoning'))
  if (reasoning) {
    if (bool(reasoning.supported) === false) return undefined
    const explicit = arr(reasoning.supported_efforts) ?? arr(reasoning.efforts) ?? arr(reasoning.levels)
    if (explicit) {
      const levels = explicit.map((v) => str(v)?.trim()).filter((v): v is string => !!v)
      if (levels.length > 0) return reasoningCaps(levels, str(reasoning.default_effort) ?? str(reasoning.default))
    }
    const booleanEfforts = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].filter(
      (k) => bool(reasoning[k]) === true || bool(at(reasoning[k], 'supported')) === true
    )
    if (booleanEfforts.length > 0) return reasoningCaps(booleanEfforts)
  }
  if (bool(reasoning?.supported) === true || bool(entry.reasoning) === true) {
    return canonicalReasoning(id, wire) ?? reasoningCaps(['low', 'medium', 'high'])
  }
  return canonicalReasoning(id, wire) ?? knownReasoningCapabilities(id, { kind: wire === 'anthropic' ? 'anthropic' : 'openai-compatible', baseURL })
}

/** Extrae ÚNICAMENTE los modelos de `opencode-go` compatibles con Aula (sin Zen ni otros proveedores). */
export function parseOpenCodeGoModels(json: unknown): OpenCodeGoRoute[] {
  const root = obj(json)
  const goProvider = obj(root?.['opencode-go'])
  const models = obj(goProvider?.models)
  if (!models) return []

  const routes: OpenCodeGoRoute[] = []
  for (const [rawId, rawEntry] of Object.entries(models)) {
    const id = rawId.trim()
    const entry = obj(rawEntry)
    if (!id || !entry) continue
    const type = str(entry.type)
    if (type !== undefined && type !== 'chat') continue
    if (at(entry, 'capabilities', 'tools', 'supported') === false) continue
    const outMod = arr(at(entry, 'modalities', 'output'))
    if (outMod && (!outMod.includes('text') || outMod.includes('audio'))) continue

    const picked = pickGoWire(entry)
    if (!picked) continue

    const inMod = arr(at(entry, 'modalities', 'input'))
    const supportsVision = Array.isArray(inMod) && inMod.some((m) => typeof m === 'string' && m.startsWith('image'))
    const displayName = str(entry.name)?.trim() || id
    const contextLength = positive(at(entry, 'limit', 'context'))
    const maxOutputTokens = positive(at(entry, 'limit', 'output'))
    const reasoningCapabilities = extractReasoning(id, entry, picked.wire, picked.baseURL)

    const info: ModelInfo = {
      id,
      displayName,
      supportsTools: true,
      supportsVision,
      isFree: false,
      ...(contextLength !== undefined ? { contextLength } : {}),
      ...(maxOutputTokens !== undefined ? { maxOutputTokens } : {}),
      ...(reasoningCapabilities && reasoningCapabilities.efforts.length > 0 ? { reasoningCapabilities } : {})
    }
    routes.push({ info, wire: picked.wire, baseURL: picked.baseURL })
  }

  const rank = new Map<string, number>(GO_RECOMMENDED_ORDER.map((id, i) => [id, i]))
  routes.sort((a, b) => {
    const ra = rank.get(a.info.id)
    const rb = rank.get(b.info.id)
    if (ra !== undefined && rb !== undefined) return ra - rb
    if (ra !== undefined) return -1
    if (rb !== undefined) return 1
    const la = a.info.displayName ?? a.info.id
    const lb = b.info.displayName ?? b.info.id
    return la.localeCompare(lb)
  })
  return routes
}

export async function fetchOpenCodeGoRoutes(
  deps?: ProviderDeps,
  opts: { refresh?: boolean; signal?: AbortSignal } = {}
): Promise<OpenCodeGoRoute[]> {
  let session = await ensureFreshSession(deps, { signal: opts.signal })
  const cacheKey = `${session.server}|${session.orgID ?? ''}`
  if (!opts.refresh && routeCache && routeCache.key === cacheKey && Date.now() - routeCache.fetchedAt < ROUTE_CACHE_TTL_MS) {
    return routeCache.routes
  }

  const fetchFn = resolveFetch(deps)
  const query = async (s: OpenCodeConsoleSession) => {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${s.access}`,
      ...(s.orgID ? { 'x-org-id': s.orgID } : {})
    }
    return getJSON(fetchFn, `${s.server}/api/v1/models`, headers, opts.signal)
  }

  let reply = await query(session)
  if (reply.status === 401) {
    session = await ensureFreshSession(deps, { force: true, signal: opts.signal })
    reply = await query(session)
  }
  if (reply.status === 401) {
    deleteSession(resolveSecrets(deps))
    clearOpenCodeConsoleCache()
    throw sessionExpiredError()
  }
  if (reply.status < 200 || reply.status >= 300) {
    throw new AIError('http', tr(
      `OpenCode Console respondió HTTP ${reply.status} al pedir los modelos de OpenCode Go.`,
      `OpenCode Console answered HTTP ${reply.status} when listing OpenCode Go models.`,
      `OpenCode Console ha risposto HTTP ${reply.status} durante il recupero dei modelli OpenCode Go.`
    ), { status: reply.status })
  }

  const routes = parseOpenCodeGoModels(reply.json)
  routeCache = { key: `${session.server}|${session.orgID ?? ''}`, fetchedAt: Date.now(), routes }
  return routes
}

// MARK: ChatModel y registro del proveedor

export class OpenCodeGoModel implements ChatModel {
  private readonly fallbackSessionId = randomUUID()

  constructor(
    readonly config: ProviderConfig,
    private readonly deps: ProviderDeps = {}
  ) {}

  get providerId(): string {
    return this.config.id
  }
  get providerName(): string {
    return this.config.label
  }
  get kind() {
    return this.config.kind
  }
  get model(): string {
    return this.config.model
  }
  get capabilities(): ModelCapabilities {
    const base = capabilitiesFor(this.config)
    const wanted = this.config.model.trim()
    const cached = routeCache?.routes.find((r) => (wanted ? r.info.id === wanted : true))
    if (!cached) return base
    return {
      ...base,
      vision: cached.info.supportsVision ?? base.vision,
      contextWindow: cached.info.contextLength ?? base.contextWindow,
      maxOutputTokens: cached.info.maxOutputTokens ?? base.maxOutputTokens
    }
  }

  /** Si el bucle recorta el historial en un modelo Claude, descarta el razonamiento firmado previo. */
  historyWasEdited(toolUseIDs: string[], model: string): void {
    const m = model || this.config.model
    if (!m || !checksReplayPrefix(m)) return
    resolveDeps(this.deps).vault.purge(toolUseIDs)
  }

  async complete(request: ChatRequest, options: CompleteOptions = {}): Promise<ChatResponse> {
    let emitted = false
    const wrappedOptions: CompleteOptions = {
      ...options,
      onDelta: (event) => {
        emitted = true
        options.onDelta?.(event)
      }
    }

    const runOnce = async (forceRefresh: boolean): Promise<ChatResponse> => {
      const session = await ensureFreshSession(this.deps, { force: forceRefresh, signal: options.signal })
      const wanted = (request.model || this.config.model).trim()
      let routes = await fetchOpenCodeGoRoutes(this.deps, { refresh: forceRefresh, signal: options.signal })
      let route = wanted ? routes.find((r) => r.info.id === wanted) : routes[0]
      if (!route && wanted && !forceRefresh) {
        routes = await fetchOpenCodeGoRoutes(this.deps, { refresh: true, signal: options.signal })
        route = routes.find((r) => r.info.id === wanted)
      }
      if (!route) {
        throw new AIError('http', wanted
          ? tr(
              `El modelo «${wanted}» no está disponible en tu espacio de OpenCode Go.`,
              `The model “${wanted}” isn’t available in your OpenCode Go workspace.`,
              `Il modello «${wanted}» non è disponibile nel tuo spazio OpenCode Go.`
            )
          : tr(
              'Tu espacio de OpenCode Console no tiene modelos de OpenCode Go disponibles.',
              'Your OpenCode Console workspace has no OpenCode Go models available.',
              'Il tuo spazio OpenCode Console non ha modelli OpenCode Go disponibili.'
            ), { status: 404, code: 'ai_not_found' })
      }

      const tokenRef = '__opencode_go_token__'
      const ephemeralSecrets = new MemorySecretStore()
      ephemeralSecrets.set(tokenRef, session.access)
      const innerDeps: ProviderDeps = {
        ...this.deps,
        secrets: ephemeralSecrets,
        http: { ...(this.deps.http ?? {}), fetch: resolveFetch(this.deps) }
      }
      const sessionId = request.cache?.key?.trim() || this.fallbackSessionId
      const baseHeaders = {
        ...this.config.extraHeaders,
        [OPENCODE_PLUGIN_HEADER]: OPENCODE_PLUGIN_VALUE,
        [OPENCODE_SESSION_HEADER]: sessionId
      }
      const common = {
        ...this.config,
        baseURL: route.baseURL,
        model: route.info.id,
        secretRef: tokenRef,
        supportsVision: route.info.supportsVision ?? this.config.supportsVision,
        contextWindow: route.info.contextLength ?? this.config.contextWindow,
        maxOutputTokens: route.info.maxOutputTokens ?? this.config.maxOutputTokens,
        reasoningCapabilitiesByModel: route.info.reasoningCapabilities
          ? { ...(this.config.reasoningCapabilitiesByModel ?? {}), [route.info.id]: route.info.reasoningCapabilities }
          : this.config.reasoningCapabilitiesByModel
      }

      if (route.wire === 'anthropic') {
        const inner = new AnthropicModel({ ...common, kind: 'anthropic', extraHeaders: baseHeaders }, innerDeps)
        return await inner.complete({ ...request, model: route.info.id }, wrappedOptions)
      }

      const inner = new OpenAICompatibleModel({
        ...common,
        kind: 'openai-compatible',
        extraHeaders: {
          ...baseHeaders,
          'x-aula-openai-api': route.wire === 'openai-responses' ? 'responses' : 'chat'
        }
      }, innerDeps)
      return await inner.complete({ ...request, model: route.info.id }, wrappedOptions)
    }

    try {
      return await runOnce(false)
    } catch (err) {
      if (!emitted && err instanceof AIError && err.status === 401) {
        return await runOnce(true)
      }
      throw err
    }
  }
}

export function registerOpenCodeConsoleProvider(register = registerProviderFactory): () => void {
  return register('opencode-console', (_config, ctx) => new OpenCodeGoModel(ctx.provider, ctx.deps), {
    probe: async (_config, ctx) => {
      const session = readSession(resolveSecrets(ctx.deps))
      if (!session) {
        return {
          available: false,
          reason: tr(
            'Conecta tu cuenta de OpenCode Console.',
            'Connect your OpenCode Console account.',
            'Connetti il tuo account OpenCode Console.'
          )
        }
      }
      try {
        const routes = await fetchOpenCodeGoRoutes(ctx.deps)
        if (routes.length === 0) {
          return {
            available: false,
            reason: tr(
              'Tu espacio de OpenCode Console no tiene modelos de OpenCode Go disponibles.',
              'Your OpenCode Console workspace has no OpenCode Go models available.',
              'Il tuo spazio OpenCode Console non ha modelli OpenCode Go disponibili.'
            ),
            models: []
          }
        }
        return { available: true, models: routes.map((r) => r.info.id) }
      } catch (err) {
        if (err instanceof AIError && err.kind === 'notLoggedIn') {
          return { available: false, reason: err.message }
        }
        throw err
      }
    },
    listModels: async (_config, ctx) => {
      const routes = await fetchOpenCodeGoRoutes(ctx.deps, { refresh: true })
      return routes.map((r) => r.info)
    },
    probeTTLms: 60_000
  })
}
