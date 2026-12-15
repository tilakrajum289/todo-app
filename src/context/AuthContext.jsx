import { createContext, useContext, useState } from 'react'
import {
  getCurrentUser,
  registerUser,
  signInUser,
  signOutUser,
} from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())

  async function signUp(details) {
    const nextUser = await registerUser(details)
    setUser(nextUser)
    return nextUser
  }

  async function signIn(details) {
    const nextUser = await signInUser(details)
    setUser(nextUser)
    return nextUser
  }

  function signOut() {
    signOutUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
