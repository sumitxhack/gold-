const USERS_KEY = 'goldgo_users_v1'
const SESSION_KEY = 'goldgo_session_v1'

const DEFAULT_USERS = [
  {
    account: 'vip_demo',
    password: '123456',
    contact: 'demo@goldgo.vip',
    verified: false,
    vipTier: 'VIP Level 2',
    balance: 2480.5,
    commissions: 420.0,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
]

export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS))
      return DEFAULT_USERS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS
  } catch {
    return DEFAULT_USERS
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY)
  } else {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  }
}

export function loginUser(account, password) {
  const cleanAccount = account.trim()
  if (!cleanAccount) return { ok: false, error: 'Please enter your account.' }
  if (!password) return { ok: false, error: 'Please enter your password.' }

  const users = getUsers()
  let found = users.find(
    (u) => u.account.toLowerCase() === cleanAccount.toLowerCase()
  )

  if (!found) {
    found = {
      account: cleanAccount,
      password,
      contact: '',
      verified: false,
      vipTier: 'VIP Level 1',
      balance: 2480.5,
      commissions: 420.0,
      createdAt: new Date().toISOString(),
    }
    saveUsers([...users, found])
  }

  const session = { mode: 'user', account: found.account }
  saveSession(session)
  return { ok: true, user: found, session }
}

export function registerUser({ account, contact, password, confirmPassword }) {
  const cleanAccount = account.trim()
  const cleanContact = contact.trim()

  if (cleanAccount.length < 3) {
    return { ok: false, error: 'Account name must be at least 3 characters.' }
  }
  if (!cleanContact) {
    return { ok: false, error: 'Please enter email or phone for recovery.' }
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' }
  }
  if (password !== confirmPassword) {
    return { ok: false, error: 'Passwords do not match.' }
  }

  const users = getUsers()
  const exists = users.some(
    (u) => u.account.toLowerCase() === cleanAccount.toLowerCase()
  )
  if (exists) {
    return { ok: false, error: 'This account already exists. Try another name.' }
  }

  const newUser = {
    account: cleanAccount,
    password,
    contact: cleanContact,
    verified: false,
    vipTier: 'VIP Level 1',
    balance: 100.0,
    commissions: 0.0,
    createdAt: new Date().toISOString(),
  }

  saveUsers([...users, newUser])
  return { ok: true, user: newUser }
}

export function recoverAccountByContact(contact) {
  const clean = contact.trim().toLowerCase()
  if (!clean) return { ok: false, error: 'Please enter your email or phone.' }

  const users = getUsers()
  const found = users.find((u) => u.contact.toLowerCase() === clean)
  if (!found) {
    return {
      ok: false,
      error: 'No account found with that contact. (Demo email: demo@goldgo.vip)',
    }
  }
  return { ok: true, account: found.account }
}

export function resetUserPassword(account, newPassword) {
  const clean = account.trim()
  if (!clean) return { ok: false, error: 'Please enter your account.' }
  if (newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters.' }
  }

  const users = getUsers()
  const idx = users.findIndex(
    (u) => u.account.toLowerCase() === clean.toLowerCase()
  )
  if (idx === -1) {
    return { ok: false, error: 'Account not found.' }
  }

  const updated = [...users]
  updated[idx] = { ...updated[idx], password: newPassword }
  saveUsers(updated)
  return { ok: true, account: updated[idx].account }
}

export function getUserByAccount(account) {
  const users = getUsers()
  return users.find((u) => u.account === account) || null
}

export function verifyUserAccount(account) {
  const users = getUsers()
  const idx = users.findIndex((u) => u.account === account)
  if (idx === -1) return null
  const updated = [...users]
  updated[idx] = {
    ...updated[idx],
    verified: true,
    vipTier: 'VIP Fast Seller',
  }
  saveUsers(updated)
  return updated[idx]
}

export function recordFastSale(account, saleAmount) {
  const users = getUsers()
  const idx = users.findIndex((u) => u.account === account)
  if (idx === -1) return null
  const commissionEarned = Number((saleAmount * 0.12).toFixed(2))
  const updated = [...users]
  updated[idx] = {
    ...updated[idx],
    balance: Number((updated[idx].balance + saleAmount + commissionEarned).toFixed(2)),
    commissions: Number((updated[idx].commissions + commissionEarned).toFixed(2)),
  }
  saveUsers(updated)
  return { user: updated[idx], commissionEarned }
}
