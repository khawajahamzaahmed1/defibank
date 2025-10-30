"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wallet, Loader2, User, Shield } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("user")
  const { login, isLoading } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Check credentials based on active tab
    let isValidCredentials = false

    if (activeTab === "admin") {
      // Only allow admin credentials when on admin tab
      if (email === "admin@defibank.com" && password === "admin123") {
        isValidCredentials = true
      } else {
        setError("Invalid admin credentials. Please check your email and password.")
        return
      }
    } else if (activeTab === "user") {
      // Only allow user credentials when on user tab
      if (email === "hamzakhaw12@gmail.com" && password === "0300hamza54") {
        isValidCredentials = true
      } else {
        setError("Invalid user credentials. Please check your email and password.")
        return
      }
    }

    if (isValidCredentials) {
      const success = await login(email, password)
      if (success) {
        router.push(activeTab === "admin" ? "/admin" : "/dashboard")
      } else {
        setError("Login failed. Please try again.")
      }
    }
  }

  const fillUserCredentials = () => {
    setEmail("hamzakhaw12@gmail.com")
    setPassword("0300hamza54")
    setActiveTab("user")
  }

  const fillAdminCredentials = () => {
    setEmail("admin@defibank.com")
    setPassword("admin123")
    setActiveTab("admin")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Wallet className="h-12 w-12 text-blue-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome to DeFiBank</CardTitle>
          <CardDescription>Choose your login type to access the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="user" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>User</span>
              </TabsTrigger>
              <TabsTrigger value="admin" className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Admin</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="user" className="space-y-4">
              <div className="text-center py-4">
                <h3 className="font-medium">Customer Login</h3>
                <p className="text-sm text-gray-600">Access your DeFi banking account</p>
              </div>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4">
              <div className="text-center py-4">
                <h3 className="font-medium">Administrator Login</h3>
                <p className="text-sm text-gray-600">Bank management and oversight</p>
              </div>
            </TabsContent>
          </Tabs>

          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 space-y-4">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-3">Demo Credentials:</p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Button variant="outline" size="sm" onClick={fillUserCredentials} className="text-xs">
                <User className="mr-2 h-3 w-3" />
                User: hamzakhaw12@gmail.com / 0300hamza54
              </Button>
              <Button variant="outline" size="sm" onClick={fillAdminCredentials} className="text-xs">
                <Shield className="mr-2 h-3 w-3" />
                Admin: admin@defibank.com / admin123
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
