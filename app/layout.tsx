import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { ConditionalNavbar } from "@/components/layout/conditional-navbar"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DeFiBank - Decentralized Banking Platform",
  description: "A comprehensive DeFi platform for cryptocurrency banking, staking, lending, and more.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="min-h-screen bg-gray-50">
            <ConditionalNavbar />
            <main>{children}
              
               <Toaster />
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
