"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  email: string
  walletAddress?: string
  name: string
  role: "user" | "admin"
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("defi-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    let mockUser: User | null = null

    // Check for user credentials
    if (email === "hamzakhaw12@gmail.com" && password === "0300hamza54") {
      mockUser = {
        id: "1",
        email,
        walletAddress: "0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
        name: "Hamza Ahmed",
        role: "user",
      }
    }
    // Check for admin credentials
    else if (email === "admin@defibank.com" && password === "admin123") {
      mockUser = {
        id: "2",
        email,
        name: "Hamza Ahmad",
        role: "admin",
      }
    }

    if (mockUser) {
      setUser(mockUser)
      localStorage.setItem("defi-user", JSON.stringify(mockUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("defi-user")
    // Redirect to login page after logout
    window.location.href = "/login"
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
