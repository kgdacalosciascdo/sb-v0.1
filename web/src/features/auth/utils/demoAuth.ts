const demoAuthKey = 'simplebiz.one.demo-authenticated'
const demoProfileKey = 'simplebiz.one.demo-profile-key'

function getStorage(kind: 'local' | 'session') {
  return kind === 'local' ? window.localStorage : window.sessionStorage
}

export function isDemoAuthenticated() {
  try {
    return (
      getStorage('local').getItem(demoAuthKey) === 'true' ||
      getStorage('session').getItem(demoAuthKey) === 'true'
    )
  } catch {
    return false
  }
}

export function setDemoAuthenticated(rememberMe: boolean, profileKey?: string | null) {
  try {
    getStorage('local').removeItem(demoAuthKey)
    getStorage('session').removeItem(demoAuthKey)
    getStorage('local').removeItem(demoProfileKey)
    getStorage('session').removeItem(demoProfileKey)
    const storage = getStorage(rememberMe ? 'local' : 'session')
    storage.setItem(demoAuthKey, 'true')
    if (profileKey) storage.setItem(demoProfileKey, profileKey)
  } catch {
    // Browser storage can be unavailable in restricted preview environments.
  }
}

export function getDemoProfileKey() {
  try {
    const localStorage = getStorage('local')
    if (localStorage.getItem(demoAuthKey) === 'true') {
      return localStorage.getItem(demoProfileKey)
    }

    const sessionStorage = getStorage('session')
    if (sessionStorage.getItem(demoAuthKey) === 'true') {
      return sessionStorage.getItem(demoProfileKey)
    }
  } catch {
    return null
  }

  return null
}

export function clearDemoAuthenticated() {
  try {
    getStorage('local').removeItem(demoAuthKey)
    getStorage('session').removeItem(demoAuthKey)
    getStorage('local').removeItem(demoProfileKey)
    getStorage('session').removeItem(demoProfileKey)
  } catch {
    // Browser storage can be unavailable in restricted preview environments.
  }
}
