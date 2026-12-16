"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { api } from "@/lib/api"
import { normalizeRoleName } from "@/lib/role-utils"
import type { User, AuthResponse } from "@/lib/types"

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, passwordConfirmation: string, role?: string) => Promise<void>
  setSession: (token: string, user: User) => void
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  hasRole: (roles: string | string[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function normalizeUserRoles(roles: string[] | undefined): string[] {
  if (!roles) return []

  return Array.from(new Set(roles.map((role) => normalizeRoleName(role)).filter(Boolean)))
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null
    return localStorage.getItem("auth_token")
  })
  const isLoading = !!token && user === null

  const refreshUser = useCallback(async () => {
    try {
      const userData = await api.get<User>("/auth/user")
      const normalizedUser = userData ? { ...userData, roles: normalizeUserRoles(userData.roles) } : userData
      setUser(normalizedUser)
    } catch {
      setUser(null)
      setToken(null)
      api.setToken(null)
    }
  }, [])

  useEffect(() => {
    if (!token) return

    api.setToken(token)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refreshUser()
  }, [token, refreshUser])

  const login = async (email: string, password: string) => {
    const response = await api.post<AuthResponse>("/auth/login", { email, password })
    const normalizedUser = { ...response.user, roles: normalizeUserRoles(response.user.roles) }
    setToken(response.token)
    setUser(normalizedUser)
    api.setToken(response.token)
  }

  const register = async (name: string, email: string, password: string, passwordConfirmation: string, role: string = "author") => {
    const response = await api.post<AuthResponse>("/auth/register", {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
      passwordConfirmation: passwordConfirmation,
      role,
    })
    const normalizedUser = { ...response.user, roles: normalizeUserRoles(response.user.roles) }
    setToken(response.token)
    setUser(normalizedUser)
    api.setToken(response.token)
  }

  const setSession = (token: string, user: User) => {
    const normalizedUser = { ...user, roles: normalizeUserRoles(user.roles) }
    setToken(token)
    setUser(normalizedUser)
    api.setToken(token)
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token)
    }
  }

  const logout = async () => {
    try {
      await api.post("/auth/logout")
    } catch {
      // Ignore logout errors
    } finally {
      setUser(null)
      setToken(null)
      api.setToken(null)
    }
  }

  const hasRole = (roles: string | string[]): boolean => {
    if (!user) return false

    const userRoles = (user.roles || [])
      .map((role) => normalizeRoleName(role))
      .filter(Boolean)

    const requiredRoles = (Array.isArray(roles) ? roles : [roles])
      .map((role) => normalizeRoleName(role))
      .filter(Boolean)

    return userRoles.some((role) => requiredRoles.includes(role))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        setSession,
        logout,
        refreshUser,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
