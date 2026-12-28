import type { RouteName } from '../router'

export const SIDEBAR_OPEN_KEY = 'aula.sidebar.open'
export const SIDEBAR_COLLAPSED_KEY = 'aula.sidebar.collapsed'

function resolveStorage<T extends keyof Storage>(provided: Pick<Storage, T> | null | undefined): Pick<Storage, T> | null {
  if (provided !== undefined) return provided
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}

/** Reads whether the classic sidebar is shown (defaults to true so the sidebar is visible and expanded on first visit). */
export function readSidebarOpen(storage?: Pick<Storage, 'getItem'> | null): boolean {
  const s = resolveStorage(storage)
  if (!s) return true
  try {
    const raw = s.getItem(SIDEBAR_OPEN_KEY)
    if (raw === '0' || raw === 'false') return false
    if (raw === '1' || raw === 'true') return true
    return true
  } catch {
    return true
  }
}

/** Persists whether the classic sidebar is shown. */
export function saveSidebarOpen(open: boolean, storage?: Pick<Storage, 'setItem'> | null): void {
  const s = resolveStorage(storage)
  if (!s) return
  try {
    s.setItem(SIDEBAR_OPEN_KEY, open ? '1' : '0')
  } catch {
    /* ignore storage errors (e.g. private mode or quota exceeded) */
  }
}

/** Reads whether the sidebar is collapsed to its icon rail (defaults to false = expanded). */
export function readSidebarCollapsed(storage?: Pick<Storage, 'getItem'> | null): boolean {
  const s = resolveStorage(storage)
  if (!s) return false
  try {
    return s.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

/** Persists whether the sidebar is collapsed to its icon rail. */
export function saveSidebarCollapsed(collapsed: boolean, storage?: Pick<Storage, 'setItem'> | null): void {
  const s = resolveStorage(storage)
  if (!s) return
  try {
    s.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? '1' : '0')
  } catch {
    /* ignore storage errors (e.g. private mode or quota exceeded) */
  }
}

export const SIDEBAR_PRIMARY_ROUTES = ['home', 'chat', 'courses', 'inbox', 'calendar'] as const satisfies readonly RouteName[]
export const SIDEBAR_COURSE_ACTION_ROUTES = ['create'] as const satisfies readonly RouteName[]
export const SIDEBAR_SECONDARY_ROUTES = ['documents', 'tools', 'stats'] as const satisfies readonly RouteName[]
export const SIDEBAR_FOOTER_ROUTES = ['settings'] as const satisfies readonly RouteName[]

export const EDITORIAL_PRIMARY_ROUTES = ['home', 'chat', 'courses', 'calendar'] as const satisfies readonly RouteName[]
export const EDITORIAL_MORE_ROUTES = ['inbox', 'documents', 'tools', 'stats', 'settings', 'create'] as const satisfies readonly RouteName[]

export const ALL_TOP_LEVEL_NAV_ROUTES = [
  'home',
  'chat',
  'courses',
  'inbox',
  'calendar',
  'create',
  'documents',
  'tools',
  'stats',
  'settings'
] as const satisfies readonly RouteName[]
