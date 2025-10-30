"use client"

import type React from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Shield,
  BarChart3,
  FileText,
  Settings,
  Database,
  Server,
  Globe,
  Bell,
  AlertTriangle,
  DollarSign,
  Coins,
  TrendingUp,
  Activity,
  Lock,
  UserCheck,
  Zap,
  HardDrive,
  Wifi,
  LogOut,
  ChevronDown,
  Search,
  Plus,
} from "lucide-react"

const adminMenuItems = [
  {
    title: "Dashboard",
    items: [
      { title: "Overview", url: "/admin", icon: LayoutDashboard },
      { title: "System Status", url: "/admin/system", icon: Server },

    ],
  },
  {
    title: "User Management",
    items: [
      { title: "All Users", url: "/admin/users", icon: Users },
      { title: "KYC Verification", url: "/admin/kyc", icon: UserCheck },
      { title: "User Analytics", url: "/admin/user-analytics", icon: BarChart3 },
      { title: "Account Actions", url: "/admin/account-actions", icon: Lock },
    ],
  },
  {
    title: "Financial Operations",
    items: [
      { title: "Transactions", url: "/admin/transactions", icon: CreditCard },
      { title: "Wallet Management", url: "/admin/wallets", icon: Coins },
    
    ],
  },
  {
    title: "Security & Compliance",
    items: [
     
      { title: "AML/KYC", url: "/admin/compliance", icon: FileText },
   
    ],
  },
 

  
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen w-full bg-slate-50">
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <Sidebar className="border-r border-slate-200 bg-slate-900 text-slate-100">
            <SidebarHeader className="border-b border-slate-700 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-md text-blue-600">DeFiBank Admin</h2>
                  <p className="text-xs text-slate-400">Management Console</p>
                </div>
              </div>
            </SidebarHeader>

            <SidebarContent className="bg-slate-900">
              <ScrollArea className="flex-1 px-3">
                {adminMenuItems.map((group) => (
                  <SidebarGroup key={group.title} className="py-2">
                    <SidebarGroupLabel className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-2">
                      {group.title}
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        {group.items.map((item) => (
                          <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton asChild className="text-slate-300 hover:text-white hover:bg-slate-800">
                              <Link href={item.url} className="flex items-center space-x-3 px-3 py-2 rounded-md">
                                <item.icon className="h-4 w-4" />
                                <span className="text-sm">{item.title}</span>
                              </Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>
                ))}
              </ScrollArea>
            </SidebarContent>

            <SidebarFooter className="border-t border-slate-700 p-4 bg-slate-900">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
                  >
                    <Avatar className="h-8 w-8 mr-3">
                      <AvatarFallback className="text-xs bg-slate-700 text-slate-300">AD</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-slate-400">System Administrator</p>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Admin Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <UserCheck className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>

          <SidebarInset className="flex-1 bg-slate-50">
            <header className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-6 shadow-sm">
              <SidebarTrigger className="-ml-1" />
              <div className="flex-1 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search admin panel..."
                      className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Quick Action
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Badge variant="destructive" className="animate-pulse">
                    3 Alerts
                  </Badge>
                </div>
              </div>
            </header>
            <main className="flex-1 p-6 bg-slate-50">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}
