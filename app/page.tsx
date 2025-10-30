"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wallet, TrendingUp, Shield, Coins } from "lucide-react"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === "admin") {
        router.push("/admin")
      } else {
        router.push("/dashboard")
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (user) {
    return null // Will redirect based on role
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-8">
            <Wallet className="h-16 w-16" />
          </div>
          <h1 className="text-5xl font-bold mb-6">Welcome to DeFiBank</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            The future of decentralized banking. Stake, lend, borrow, and manage your cryptocurrency assets with PKR
            values all in one place.
          </p>
          <div className="space-x-4">
            <Button
              size="lg"
              onClick={() => router.push("/login")}
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-600 hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose DeFiBank?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the power of decentralized finance with our comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>High Yield Staking</CardTitle>
                <CardDescription>
                  Earn up to 15.6% APY by staking your crypto assets in our secure pools with PKR valuations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Bank-Grade Security</CardTitle>
                <CardDescription>
                  Multi-signature wallets, 2FA, and smart contract audits keep your funds safe
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Coins className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Multi-Asset Support</CardTitle>
                <CardDescription>Support for Bitcoin, Ethereum, USDC, and 50+ other cryptocurrencies</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your DeFi Journey?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already earning passive income with DeFiBank
          </p>
          <Button size="lg" onClick={() => router.push("/login")}>
            Create Your Account
          </Button>
        </div>
      </section>
    </div>
  )
}
