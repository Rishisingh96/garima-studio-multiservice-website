import { useSyncExternalStore } from 'react'
import type { Inquiry } from './data'

const INQUIRIES_KEY = 'inquiries'
const INQUIRIES_EVENT = 'garima:inquiries-changed'
const ADMIN_AUTH_KEY = 'adminLoggedIn'
const ADMIN_AUTH_EVENT = 'garima:admin-auth-changed'

const EMPTY_INQUIRIES: Inquiry[] = []

let inquiriesCache: { raw: string; value: Inquiry[] } | null = null

export function readInquiries(): Inquiry[] {
  if (typeof window === 'undefined') return EMPTY_INQUIRIES
  const raw = localStorage.getItem(INQUIRIES_KEY) ?? '[]'
  if (!inquiriesCache || inquiriesCache.raw !== raw) {
    try {
      inquiriesCache = { raw, value: JSON.parse(raw) }
    } catch {
      inquiriesCache = { raw, value: [] }
    }
  }
  return inquiriesCache.value
}

export function saveInquiries(inquiries: Inquiry[]) {
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries))
  window.dispatchEvent(new Event(INQUIRIES_EVENT))
}

function subscribeInquiries(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === INQUIRIES_KEY) callback()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(INQUIRIES_EVENT, callback)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(INQUIRIES_EVENT, callback)
  }
}

export function useInquiries(): Inquiry[] {
  return useSyncExternalStore(
    subscribeInquiries,
    readInquiries,
    () => EMPTY_INQUIRIES
  )
}

export function setAdminLoggedIn(loggedIn: boolean) {
  if (loggedIn) {
    localStorage.setItem(ADMIN_AUTH_KEY, 'true')
  } else {
    localStorage.removeItem(ADMIN_AUTH_KEY)
  }
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT))
}

function subscribeAdminAuth(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ADMIN_AUTH_KEY) callback()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(ADMIN_AUTH_EVENT, callback)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(ADMIN_AUTH_EVENT, callback)
  }
}

export function useAdminLoggedIn(): boolean {
  return useSyncExternalStore(
    subscribeAdminAuth,
    () => localStorage.getItem(ADMIN_AUTH_KEY) === 'true',
    () => false
  )
}
