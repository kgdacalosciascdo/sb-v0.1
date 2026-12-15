const PREFERENCE_PREFIX = 'simplebiz.onboarding.welcome-introduction.v1'

function fallbackIdentifierHash(value: string) {
  let first = 0x811c9dc5
  let second = 0x9e3779b9

  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    first = Math.imul(first ^ code, 0x01000193)
    second = Math.imul(second ^ (code + index), 0x85ebca6b)
  }

  return `${(first >>> 0).toString(16).padStart(8, '0')}${(second >>> 0).toString(16).padStart(8, '0')}`
}

export async function createDemoProfileKey(identifier?: string | null) {
  const trimmed = identifier?.trim().toLocaleLowerCase('en-US')
  if (!trimmed) return null

  const normalized = trimmed.includes('@')
    ? trimmed
    : trimmed.replace(/[\s().-]/g, '')

  try {
    const digest = await globalThis.crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(normalized),
    )
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
    return `demo-${hash}`
  } catch {
    // This fallback only provides a deterministic local preference scope; it is not an identity check.
    return `demo-${fallbackIdentifierHash(normalized)}`
  }
}

function getPreferenceKey(profileKey: string | null | undefined) {
  return profileKey ? `${PREFERENCE_PREFIX}.${profileKey}` : null
}

export function isWelcomeIntroductionSuppressed(profileKey: string | null | undefined) {
  const key = getPreferenceKey(profileKey)
  if (!key) return false

  try {
    return window.localStorage.getItem(key) === 'suppressed'
  } catch {
    return false
  }
}

export function saveWelcomeIntroductionPreference(
  profileKey: string | null | undefined,
  doNotShowAgain: boolean,
) {
  const key = getPreferenceKey(profileKey)
  if (!key) return false

  try {
    if (doNotShowAgain) window.localStorage.setItem(key, 'suppressed')
    else window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}
