const USERS_KEY = 'momentum:users'
const SESSION_KEY = 'momentum:session'
const encoder = new TextEncoder()

function readUsers() {
  try {
    const value = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) + Math.random().toString(36).slice(2)
}

function makeSalt() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Secure password hashing is unavailable in this browser.')
  }
  const bytes = new Uint8Array(16)
  globalThis.crypto.getRandomValues(bytes)
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Secure password hashing is unavailable in this browser.')
  }

  // Demo-only hashing for local development; production authentication must use a backend.
  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    encoder.encode(salt + ':' + password),
  )
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email }
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }))
}

export function getCurrentUser() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    if (!session?.userId) return null
    const user = readUsers().find((entry) => entry.id === session.userId)
    return user ? publicUser(user) : null
  } catch {
    return null
  }
}

export async function registerUser({ name, email, password }) {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('Email already registered')
  }

  const salt = makeSalt()
  const user = {
    id: makeId(),
    name: name.trim(),
    email: normalizedEmail,
    salt,
    passwordHash: await hashPassword(password, salt),
  }

  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]))
  saveSession(user)
  return publicUser(user)
}

export async function signInUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase()
  const user = readUsers().find((entry) => entry.email === normalizedEmail)

  if (!user || (await hashPassword(password, user.salt)) !== user.passwordHash) {
    throw new Error('Invalid email or password')
  }

  saveSession(user)
  return publicUser(user)
}

export function signOutUser() {
  localStorage.removeItem(SESSION_KEY)
}
