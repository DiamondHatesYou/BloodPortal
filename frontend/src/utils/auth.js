export function saveToken(token) {
  try {
    localStorage.setItem('token', token)
  } catch {}
}

export function getToken() {
  try {
    return localStorage.getItem('token')
  } catch {
    return null
  }
}

export function logout() {
  localStorage.removeItem('token')
}

export function isLoggedIn() {
  const token = getToken()
  if (!token) return false

  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return !!payload
  } catch {
    return false
  }
}

export function isAdmin() {
  const token = getToken()
  if (!token) return false

  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.role === 'admin'
  } catch {
    return false
  }
}
