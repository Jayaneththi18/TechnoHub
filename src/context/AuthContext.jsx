import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

const ADMIN_EMAIL = 'admin@technohub.com'
const ADMIN_PASSWORD = 'admin123'

function seedAdmin() {
  const users = JSON.parse(localStorage.getItem('gf_users') || '[]')
  if (!users.find(u => u.email === ADMIN_EMAIL)) {
    users.push({ name: 'Admin', email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' })
    localStorage.setItem('gf_users', JSON.stringify(users))
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    seedAdmin()
    const raw = localStorage.getItem('gf_user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('gf_user', JSON.stringify(user))
    else localStorage.removeItem('gf_user')
  }, [user])

  const signup = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem('gf_users') || '[]')
    if (users.find(u => u.email === email)) throw new Error('Email already registered')
    const newUser = { name, email, password, role: 'user' }
    users.push(newUser)
    localStorage.setItem('gf_users', JSON.stringify(users))
    setUser({ name, email, role: 'user' })
  }

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem('gf_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    setUser({ name: found.name, email: found.email, role: found.role || 'user' })
  }

  const logout = () => setUser(null)

  const isAdmin = user?.role === 'admin'

  return <AuthContext.Provider value={{ user, isAdmin, signup, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
