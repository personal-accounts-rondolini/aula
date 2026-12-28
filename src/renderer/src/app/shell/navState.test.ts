import { describe, expect, it } from 'vitest'
import {
  ALL_TOP_LEVEL_NAV_ROUTES,
  EDITORIAL_MORE_ROUTES,
  EDITORIAL_PRIMARY_ROUTES,
  SIDEBAR_COLLAPSED_KEY,
  SIDEBAR_COURSE_ACTION_ROUTES,
  SIDEBAR_FOOTER_ROUTES,
  SIDEBAR_OPEN_KEY,
  SIDEBAR_PRIMARY_ROUTES,
  SIDEBAR_SECONDARY_ROUTES,
  readSidebarCollapsed,
  readSidebarOpen,
  saveSidebarCollapsed,
  saveSidebarOpen
} from './navState'
import { TAB_ROOTS } from './tabs'

function createMemoryStorage(initial: Record<string, string> = {}): Storage {
  const data = new Map(Object.entries(initial))
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    getItem: (key: string) => data.get(key) ?? null,
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    removeItem: (key: string) => {
      data.delete(key)
    },
    setItem: (key: string, value: string) => {
      data.set(key, value)
    }
  }
}

describe('sidebar persistence in browser storage', () => {
  it('defaults to expanded/open sidebar when no saved preference exists or storage is unavailable', () => {
    expect(readSidebarOpen(createMemoryStorage())).toBe(true)
    expect(readSidebarOpen(null)).toBe(true)
    expect(
      readSidebarOpen({
        getItem: () => {
          throw new Error('blocked')
        }
      })
    ).toBe(true)
  })

  it('persists and restores sidebar open state including legacy boolean strings', () => {
    const storage = createMemoryStorage()
    saveSidebarOpen(false, storage)
    expect(storage.getItem(SIDEBAR_OPEN_KEY)).toBe('0')
    expect(readSidebarOpen(storage)).toBe(false)

    saveSidebarOpen(true, storage)
    expect(storage.getItem(SIDEBAR_OPEN_KEY)).toBe('1')
    expect(readSidebarOpen(storage)).toBe(true)

    expect(readSidebarOpen(createMemoryStorage({ [SIDEBAR_OPEN_KEY]: 'false' }))).toBe(false)
    expect(readSidebarOpen(createMemoryStorage({ [SIDEBAR_OPEN_KEY]: 'true' }))).toBe(true)
  })

  it('defaults collapsed rail state to false (expanded) and persists round-trips', () => {
    const storage = createMemoryStorage()
    expect(readSidebarCollapsed(storage)).toBe(false)
    expect(readSidebarCollapsed(null)).toBe(false)

    saveSidebarCollapsed(true, storage)
    expect(storage.getItem(SIDEBAR_COLLAPSED_KEY)).toBe('1')
    expect(readSidebarCollapsed(storage)).toBe(true)

    saveSidebarCollapsed(false, storage)
    expect(storage.getItem(SIDEBAR_COLLAPSED_KEY)).toBe('0')
    expect(readSidebarCollapsed(storage)).toBe(false)
  })
})

describe('navigation route parity between sidebar and editorial modes', () => {
  it('exposes the exact same set of top-level routes in sidebar and editorial navigation', () => {
    const expected = new Set(ALL_TOP_LEVEL_NAV_ROUTES)
    const sidebarRoutes = new Set([
      ...SIDEBAR_PRIMARY_ROUTES,
      ...SIDEBAR_COURSE_ACTION_ROUTES,
      ...SIDEBAR_SECONDARY_ROUTES,
      ...SIDEBAR_FOOTER_ROUTES
    ])
    const editorialRoutes = new Set([...EDITORIAL_PRIMARY_ROUTES, ...EDITORIAL_MORE_ROUTES])

    expect(sidebarRoutes).toEqual(expected)
    expect(editorialRoutes).toEqual(expected)
    expect(sidebarRoutes.has('courses')).toBe(true)
    expect(editorialRoutes.has('courses')).toBe(true)
    expect(sidebarRoutes.has('create')).toBe(true)
    expect(editorialRoutes.has('create')).toBe(true)
  })

  it('keeps editorial primary routes aligned with compact tab roots', () => {
    expect([...EDITORIAL_PRIMARY_ROUTES]).toEqual([...TAB_ROOTS])
  })
})
