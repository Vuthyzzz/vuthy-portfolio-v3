// ============================================================
// Contact-form messages — file-backed through Nitro storage.
//
// POST /api/contact validates and stores each submission in
// ./.data/messages/store. No email provider is configured, so the
// messages are stored locally instead of sent — no data leaves the
// server, and they can be read straight from that file.
// ============================================================

export interface ContactInput {
  name?: string
  email?: string
  subject?: string
  message?: string
  company?: string // honeypot — must stay empty
  referrer?: string
}

export interface StoredMessage {
  id: string
  time: string
  name: string
  email: string
  subject: string
  message: string
  device: string
  os: string
  browser: string
  source: string
  ip: string
}

export interface MessagesStore {
  items: StoredMessage[]
  updatedAt: string
}

const MOUNT = 'messages'
const KEY = 'store'
const MAX_ITEMS = 1000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function emptyMessages(): MessagesStore {
  return { items: [], updatedAt: new Date().toISOString() }
}

export async function readMessages(): Promise<MessagesStore> {
  try {
    const parsed = await useStorage(MOUNT).getItem<MessagesStore>(KEY)
    if (parsed && Array.isArray(parsed.items)) return { ...emptyMessages(), ...parsed }
  } catch { /* start empty */ }
  return emptyMessages()
}

export async function writeMessages(store: MessagesStore): Promise<void> {
  store.updatedAt = new Date().toISOString()
  await useStorage(MOUNT).setItem(KEY, store)
}

export async function saveMessage(msg: StoredMessage): Promise<void> {
  const store = await readMessages()
  store.items.unshift(msg)
  if (store.items.length > MAX_ITEMS) store.items.length = MAX_ITEMS
  await writeMessages(store)
}

export interface ContactValue { name: string; email: string; subject: string; message: string }
export interface ValidationResult { ok: boolean; errors: Record<string, string>; value: ContactValue }

function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : ''
}

export function validateContact(input: ContactInput): ValidationResult {
  const name = clean(input.name, 80)
  const email = typeof input.email === 'string' ? input.email.trim().slice(0, 120) : ''
  const subject = clean(input.subject, 120)
  const message = typeof input.message === 'string' ? input.message.trim().slice(0, 5000) : ''

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please write a message (at least 10 characters).'

  return { ok: Object.keys(errors).length === 0, errors, value: { name, email, subject, message } }
}

/** Short irreversible hash of the IP — kept only as an abuse-triage tag. */
export function hashIp(ip: string): string {
  let h = 2166136261
  for (let i = 0; i < ip.length; i++) {
    h ^= ip.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return 'ip-' + (h >>> 0).toString(36)
}

export function messageId(): string {
  return 'msg-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8)
}

// Simple in-memory rate limit: at most N submissions per IP per window.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

export function rateLimited(ip: string): boolean {
  const key = ip || 'unknown'
  const now = Date.now()
  const list = (hits.get(key) || []).filter(t => now - t < WINDOW_MS)
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(key, list)
    return true
  }
  list.push(now)
  hits.set(key, list)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some(t => now - t < WINDOW_MS)) hits.delete(k)
  }
  return false
}
